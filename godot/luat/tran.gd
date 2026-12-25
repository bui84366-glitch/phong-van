class_name Tran
extends RefCounted
## Một bước trận đúng 1/60 giây. Chỉ tính luật, không đọc bàn phím, đồng hồ hay vẽ hình.
## Chuyển từ game/luat/tran.js. Riêng phân thân theo luật mới ở phan_than.gd.

const DT := So.DT
const O_THUAT := 5
const TRANG_THAI := {
	"chay": {t = 3.0, dot = .12}, "doc": {t = 5.0, dot = .08}, "cham": {t = 3.0, toc = .5}, "te": {t = 1.4, toc = .25}, "lun": {t = 2.0, toc = .18},
	"choang": {t = 1.2, ngat = true}, "troi": {t = 1.8, ngat = true}, "hat": {t = .45, ngat = true}, "mu": {t = 3.0}, "ao": {t = 3.0}, "hut": {t = 0.0},
}

class NguoiChoi extends DiChuyen.Nguoi:
	var id := 0
	var sm := 0.0
	var hp := 0
	var hp_max := 0
	var ck_max := 0.0
	var sd := 0.0
	var thuat := {}         ## mã thuật -> cấp
	var o := []             ## năm ô thuật
	var com := 3
	var com_cd := 0.0
	var diem := 0
	var muc := -1           ## mã quái đang chọn
	var lenh = null         ## lệnh đánh đang chờ chạy tới: {id, giu}
	var ket = null          ## đang kết ấn: {id, t, T, ai}
	var hoi := {}           ## mã thuật -> còn bao lâu
	var hieu := {}
	var the := 0.0          ## thế thân đang chờ
	var cuong := 0.0
	var tang := ""
	var bat := 0.0          ## còn bao lâu không trúng đòn
	var danh := 0.0
	var cho := 0.0
	var lien := 0
	var nhip := 0.0
	var nap := false
	var ngat := 0.0
	var lao := 0.0          ## còn bao lâu bấm Đánh thì lao theo đòn chung
	var dang_lao := false

class QuaiTran extends DiChuyen.Quai:
	var ma := ""
	var ten := ""
	var he = null
	var sm := 0.0
	var boss := false
	var chang = null
	var sat := 0
	var hieu := {}
	var khang := 0.0
	var vao_san := .2
	var gian := false
	var tach := false
	var no := 0.0
	var lai := 0.0
	var goc := {}

	func _init(o: Dictionary, ma_so: int) -> void:
		goc = o
		id = ma_so
		kieu = o.kieu
		boss = o.get("boss", false)
		x = o.x
		x0 = o.x
		y0 = o.y
		y = o.y - DiChuyen.DI[kieu].get("cao", 0)
		h = o.get("h", -1)
		du = o.get("du", false)
		ma = o.get("ma", "")
		ten = o.get("ten", kieu)
		he = o.get("he")
		sm = o.sm
		chang = o.get("chang")
		var s := SucManh.boss(ma, o.get("nguoi", 8)) if boss else SucManh.quai(sm, o.get("bac", "thuong"))
		max = s.hp
		hp = s.hp
		sat = s.sat

var p := NguoiChoi.new()
var san: Dictionary
var t := 0.0
var r: Hat
var dem := 0
var ev: Array[Dictionary] = []
var q: Array[QuaiTran] = []
var d: Array[Dictionary] = []     ## đạn đang bay
var c: Array = []                 ## bản sao, xem phan_than.gd
var b: Array[Dictionary] = []     ## tường đang dựng
var v: Array[Dictionary] = []     ## vũng độc
var biet: Dictionary

func _init(o: Dictionary) -> void:
	san = o.san
	r = Hat.new(str(int(o.get("hat", 1))))
	p.x = o.x
	p.y = o.y
	p.dat = DiChuyen.bac_tai(san, p.x, p.y) != null
	p.sm = o.get("sm", SucManh.DAU)
	var s := SucManh.chuan(p.sm)
	p.hp = s.hp
	p.hp_max = s.hp
	p.ck = s.ck
	p.ck_max = s.ck
	p.sd = s.sd
	p.thuat = o.get("thuat", {}).duplicate()
	p.o = o.get("o", []).slice(0, O_THUAT)
	p.com = o.get("com", 3)
	biet = {cay = p.thuat.has("chay-cay"), nuoc = p.thuat.has("chay-nuoc")}

static func con(e: QuaiTran) -> bool:
	return e.hp > 0 and not e.chui

static func thay(e: QuaiTran) -> bool:
	return con(e) and not e.mo

func bao(k: String, ai, them := {}) -> void:
	ev.append({k = k, ai = ai.id, x = ai.x, y = ai.y}.merged(them, true))

func gan(tu, loc: Callable = thay, xa_nhat := INF) -> QuaiTran:
	var g: QuaiTran = null
	var gx := xa_nhat
	for e in q:
		if loc.call(e) and So.xa(tu, e) < gx:
			g = e
			gx = So.xa(tu, e)
	return g

func muc_tieu(id: int) -> QuaiTran:
	for e in q:
		if e.id == id and thay(e):
			return e
	return null

# ---- Đưa quái vào sân
func them(o: Dictionary) -> QuaiTran:
	dem += 1
	var e := QuaiTran.new(o.duplicate(), dem)
	q.append(e)
	return e

func them_quai(ma: String, x: float, y: float) -> QuaiTran:
	var m: Dictionary = Bang.quai[ma]
	return them(m.merged({ma = ma, x = x, y = y, sm = Bang.chang[Bang.thu_tu(m.chang)].sm, mocLai = true}))

func them_boss(ma: String, x: float, y: float, nguoi := 8) -> QuaiTran:
	var m: Dictionary = Bang.boss[ma]
	return them({ma = ma, ten = m.ten, chang = m.chang, kieu = "boss", sm = m.sm, bac = "trum", boss = true, x = x, y = y, nguoi = nguoi})

# ---- Trạng thái
func gay(e: QuaiTran, h: String, sat: float, luc := 1.0) -> void:
	if not TRANG_THAI.has(h) or not con(e):
		return
	var luat: Dictionary = TRANG_THAI[h]
	var ngat: bool = luat.get("ngat", false)
	var kien: bool = e.boss and (ngat or luat.has("toc") or h == "ao")
	if kien and e.khang > 0:
		return
	var lau: float = luat.t * luc * (.25 if kien else 1.0)
	if kien:
		e.khang = 6 + lau
	if h == "hut":
		p.ck = minf(p.ck_max, p.ck + .12 * p.ck_max)
	else:
		e.hieu[h] = {t = lau, sat = So.tron(sat * luat.get("dot", 0.0)), cho = 1.0}
	if ngat:
		e.tt = "choang"
		e.ts = lau
		e.bay = null
		e.mo = false
		e.vx = 0
		if h == "hat":
			var ben := So.dau(e.x - p.x)
			e.vx = (ben if ben else p.h) * 780.0
			e.vy = -350
	bao("dinh", e, {hieu = h, t = lau})

func dinh(h: String, lau: float, sat := 0.0) -> void:
	if TRANG_THAI.has(h):
		p.hieu[h] = {t = lau, sat = sat, cho = 1.0}
		bao("dinh", p, {hieu = h, t = lau})

## Trừ giờ các trạng thái, trả về hệ số tốc độ.
func _trang_thai(ai) -> float:
	var toc := 1.0
	for h in ai.hieu.keys():
		var z: Dictionary = ai.hieu[h]
		z.t = So.giam(z.t)
		toc = minf(toc, TRANG_THAI[h].get("toc", 1.0))
		if z.sat:
			z.cho = So.giam(z.cho)
			if not z.cho:
				z.cho = 1.0
				if ai == p:
					bi_danh(null, z.sat)
				else:
					danh_trung(ai, z.sat, {nguon = h, dot = true})
		if not z.t:
			ai.hieu.erase(h)
	return toc

# ---- Trúng đòn
func _ha(e: QuaiTran) -> void:
	e.song = false
	e.tt = "guc"
	if e.kieu == "no":
		e.no = .7
		bao("sap-no", e, {r = 155.0, t = e.no})
	if e.goc.get("mocLai", false):
		e.lai = 5 + 3 * r.lay()
	var diem := 0
	if e.chang and not (e.boss and SucManh.qua_manh(p.sm, e.ma)):
		var thuong := SucManh.diem(e.chang)
		diem = So.tron((thuong.trum if e.boss else thuong.quai) * SucManh.he_so_diem(p.sm, e.sm))
		p.diem += diem
	bao("ha", e, {diem = diem})
	if p.muc == e.id:
		p.muc = -1

## don: id, nguon, he, hieu, dot (không tính khiên), tu (ai đánh).
func danh_trung(e: QuaiTran, luc: float, don := {}) -> void:
	if not con(e):
		return
	var tu = don.get("tu", p)
	var id: String = don.get("id", "tay")
	DiChuyen.choc(e, tu.id)
	if not don.get("dot", false) and e.kieu == "khien" and not ["nghi", "choang", "dau"].has(e.tt) and (tu.x - e.x) * e.h > 0:
		bao("do", e, {id = id})
		return
	var khac := Thuat.khac(don.get("he"), e.he)
	# Người vượt quá năm lần sức trùm chỉ được đánh nhẹ và không nhận thưởng.
	var giam_luc := 5 * e.sm / p.sm if e.boss and SucManh.qua_manh(p.sm, e.ma) else 1.0
	var sat := maxi(1, So.tron(luc * khac * giam_luc))
	e.hp = maxi(0, e.hp - sat)
	e.ti = float(e.hp) / e.max
	bao("trung", e, {id = id, sat = sat, khac = khac, nguon = don.get("nguon", "tay"), tu = tu.id})
	if not e.hp:
		_ha(e)
		return
	if e.boss and e.ti <= .5 and not e.gian:
		e.gian = true
		bao("noi-gian", e)
	if e.kieu == "tach" and not e.tach and e.ti <= .5:
		var em := them(e.goc.merged({x = So.kep(e.x + e.h * 76, 26, san.rong - 26), y = e.y, chang = null, mocLai = false}, true))
		e.tach = true
		em.tach = true
		em.max = ceili(e.hp / 2.0)
		em.hp = em.max
		e.hp -= e.hp / 2
		e.ti = float(e.hp) / e.max
		DiChuyen.choc(em, p.id)
		bao("tach", e, {con = em.id})
	if don.get("hieu"):
		gay(e, don.hieu, sat)

func doi_cho(x: float, y: float) -> void:
	p.x = So.kep(x, 22, san.rong - 22)
	p.y = y
	p.vx = 0
	p.vy = 0
	p.den = null
	p.lenh = null

## Người chơi trúng đòn của quái e, hoặc của trạng thái khi e là null.
func bi_danh(e: QuaiTran, luc: float, don := {}) -> bool:
	if not p.hp or p.bat or p.ne:
		return false
	if e and e.hieu.has("mu") and r.lay() < .65:
		bao("truot", e)
		return true
	if e and p.the:
		bao("the", p, {id = "the-than"})
		doi_cho(e.x - e.h * 82, e.y)
		p.the = 0
		p.h = e.h
		p.bat = .7
		return true
	# Hệ số thử cho chênh lệch trên năm lần sức, tối đa gấp đôi sát thương.
	var chenh := So.kep(sqrt(e.sm / (5 * p.sm)), 1, 2) if e else 1.0
	var sat := maxi(1, So.tron(luc * chenh * (.5 if p.cuong and p.tang == "vo-da" else 1.0)))
	p.hp = maxi(0, p.hp - sat)
	p.bat = .7
	p.nap = false
	p.ngat = .5
	if p.ket != null:
		var id: String = p.ket.id
		bao("hong-an", p, {id = id})
		p.hoi[id] = 1.5
		p.ket = null
	if don.get("keo", false):
		p.vx = So.dau(e.x - p.x) * 1350.0
	if don.get("tung", false):
		p.vy = -750
	bao("bi-danh", p, {sat = sat, tu = e.id if e else -1})
	if not p.hp:
		bao("guc", p)
		PhanThan.tan_het(self)
	return true

func dung_day() -> void:
	if p.hp > 0:
		return
	p.hp = p.hp_max
	p.ck = p.ck_max
	p.bat = 2
	p.hieu = {}
	p.vx = 0
	p.vy = 0
	p.ne = 0
	p.ngat = 0
	p.cho = 0
	p.lenh = null
	p.den = null
	p.ket = null

func an_com() -> bool:
	if not p.hp or p.hp >= p.hp_max or p.com <= 0 or p.com_cd:
		return false
	p.com -= 1
	p.com_cd = 8
	p.hp = mini(p.hp_max, p.hp + ceili(p.hp_max * .35))
	bao("hoi", p)
	return true

# ---- Lệnh của người chơi. Lệnh đánh một lần tồn tại trong lúc chạy tới. Giữ nút chỉ lặp khi vẫn đang giữ.
static func _tan_cong(id: String) -> bool:
	return id == "" or Thuat.nhan(id) > 0

static func tam(id: String, e: QuaiTran) -> float:
	if id == "":
		return 465.0 if e.kieu == "bay" else 110.0
	return 140.0 if Bang.thuat[id].kieu == "danh" else 550.0

func ton(id: String) -> int:
	return ceili(p.ck_max * Bang.thuat[id].ck / 100)

func _lua_chon(i: Dictionary) -> void:
	var doi: bool = i.get("doi", false)
	var chon = i.get("chon")
	var x: float = i.get("x", 0)
	if doi:
		var ds := q.filter(thay)
		var n := -1
		for k in ds.size():
			if ds[k].id == p.muc:
				n = k
		p.muc = ds[(n + 1) % ds.size()].id if ds.size() else -1
	if chon != null and muc_tieu(chon):
		p.muc = chon
	if doi or chon != null or x or i.get("nhay") or i.get("ne") or i.get("xuong") or i.get("len") or i.get("nap") or (p.lenh != null and p.lenh.giu and not i.get("giu")):
		p.lenh = null
		p.den = null
	if p.ket != null or p.ne or i.get("ne"):
		return
	if i.get("o") != null:
		var id = p.o[i.o] if i.o < p.o.size() else null
		if not id or not p.thuat.has(id) or Thuat.cap(id, p.thuat[id]).is_empty() or Bang.thuat[id].kieu == "bi-dong" or id == "don-chakra":
			return
		if PhanThan.bam_lan_hai(self, id):
			return
		if p.hoi.get(id, 0):
			bao("cho-hoi", p, {id = id})
			return
		if p.ck < ton(id):
			bao("thieu-ck", p, {id = id})
			return
		p.lenh = {id = id, giu = false}
		p.den = null
	elif i.get("danh") or (i.get("giu") and p.lenh == null and not x):
		p.lenh = {id = "", giu = not i.get("danh", false)}
		p.den = null
	if p.lenh == null:
		return
	var e := muc_tieu(p.muc)
	if e == null:
		e = gan(p)
	if e:
		p.muc = e.id
	if not _tan_cong(p.lenh.id):
		return
	if e == null:
		p.lenh = null
		p.den = null
		return
	var toi := tam(p.lenh.id, e)
	if So.xa(p, e) <= toi:
		p.den = null
		return
	if p.den == null:
		p.den = {}
	p.den.x = e.x
	p.den.y = e.y0 if e.kieu == "bay" else e.y
	p.den.dung = toi * .75

func suc_danh() -> float:
	var luc := p.sd * (1.3 if p.cuong else 1.0) * (1.5 if p.an else 1.0)
	p.an = 0
	return luc

## Ném từ chỗ của tu (người chơi hoặc bản sao) tới con e.
func nem(e: QuaiTran, don: Dictionary, tu = p) -> void:
	var dx: float = e.x - tu.x
	var dy: float = e.y - tu.y
	var xa := So.dai(dx, dy)
	var toc := 730 / (xa if xa else 1.0)
	d.append(don.merged({x = tu.x, y = tu.y - 55, vx = dx * toc, vy = dy * toc, ta = true, t = 1.1}, true))
	bao("nem", tu, {id = don.id})

func _danh_tay(e: QuaiTran) -> void:
	var bay := e.kieu == "bay"
	p.lien = p.lien + 1 if p.nhip else 1
	p.nhip = 1.1
	p.cho = .55 if bay else .42
	p.danh = .23
	var sat := suc_danh() * (1.5 if p.lien % 3 == 0 else 1.0)
	if bay:
		nem(e, {id = "phi-tieu", nguon = "nem", sat = sat})
	else:
		danh_trung(e, sat, {hieu = Bang.thuat[p.tang].hieu if p.cuong else ""})

func _ra_thuat(id: String, e: QuaiTran) -> void:
	var th: Dictionary = Bang.thuat[id]
	var cap := Thuat.cap(id, p.thuat[id])
	p.ket = null
	if p.ck < ton(id):
		bao("thieu-ck", p, {id = id})
		return
	p.ck -= ton(id)
	p.hoi[id] = cap.hoi
	p.danh = .23
	bao("ra", p, {id = id})
	if _tan_cong(id):
		var sat: float = suc_danh() * Thuat.suc(id) * cap.suc
		var don := {id = id, nguon = "thuat", he = th.he, hieu = th.hieu, sat = sat}
		if e == null or So.xa(p, e) > tam(id, e) + 20:
			bao("hut", p, {id = id})
			return
		match th.kieu:
			"cau":
				nem(e, don)
			"duong":
				nem(e, don.merged({xuyen = {}}))
			"vung":
				var tx := e.x
				var ty := e.y
				for k in q.duplicate():
					if So.dai(tx - k.x, ty - k.y) <= 185:
						danh_trung(k, sat, don)
			_:
				danh_trung(e, sat, don)
		return
	match th.kieu:
		"an":
			p.an = 6
			if th.hieu:
				for k in q:
					if So.xa(k, p) < 350:
						gay(k, th.hieu, 0)
		"goi":
			PhanThan.goi(self, id, cap)
		"doi":
			if id == "the-than":
				p.the = .75
			else:
				doi_cho(p.x + p.h * (340 if id == "buoc-coi" else 190), p.y)
				p.bat = .45
				if id == "da-nhe":
					p.nhe_nhang = 5
		"tuong":
			b.append({id = id, x = p.x + p.h * 85, y = p.y, t = 4.0})
		"go":
			if id == "rut-doc":
				p.hieu.erase("doc")
			else:
				p.hieu = {}
		"hoi":
			if id == "truyen-chakra":
				p.ck = minf(p.ck_max, p.ck + p.ck_max * .4 * cap.suc)
			else:
				p.hp = mini(p.hp_max, p.hp + ceili(p.hp_max * .3 * cap.suc))
			bao("hoi", p, {id = id})
		"cuong":
			p.cuong = 7
			p.tang = id

func _buoc_nguoi(i: Dictionary) -> void:
	for k in ["bat", "an", "the", "cuong", "danh", "nhip", "cho", "ngat", "com_cd", "nhe_nhang", "lao"]:
		p.set(k, So.giam(p.get(k)))
	for id in p.hoi:
		p.hoi[id] = So.giam(p.hoi[id])
	p.nhanh = _trang_thai(p)
	if not p.hp:
		return
	if i.get("com"):
		an_com()
	if i.get("ne") and PhanThan.doi_cho(self):
		i = i.merged({ne = false}, true)
		p.lenh = null
	_lua_chon(i)
	var lao: bool = p.lao > 0 and p.den != null and p.lenh != null and p.lenh.id == "" and absf(p.y - p.den.y) < 60
	if lao:
		p.nhanh *= PhanThan.LAO_NHANH
		p.vx = So.dau(p.den.x - p.x) * DiChuyen.CHAY * p.nhanh
	elif p.dang_lao:
		p.vx = 0
	p.dang_lao = lao
	var di := DiChuyen.tu_di(p, san) if p.den != null else i
	if p.lenh != null and p.dg != null and p.dg.t > 2:
		p.lenh = null
		p.dg = null
	for e in DiChuyen.buoc_nguoi(p, {} if p.ket != null else di, san, biet):
		e.ai = p.id
		ev.append(e)
	var giu_o = i.get("giuO")
	var nap: bool = i.get("nap", false) or (giu_o != null and giu_o < p.o.size() and p.o[giu_o] == "don-chakra" and p.thuat.has("don-chakra"))
	var dung: bool = nap and not p.ngat and p.den == null and p.lenh == null and p.ket == null and not p.ne and not p.vx and p.dat
	if dung and not p.nap:
		bao("nap", p, {id = "don-chakra"})
	p.nap = dung
	if not p.leo and not p.nuoc:
		p.ck = minf(p.ck_max, p.ck + p.ck_max * DT * (.25 if p.nap else .025))
	if p.ket != null:
		p.ket.t = So.giam(p.ket.t)
		if not p.ket.t:
			_ra_thuat(p.ket.id, muc_tieu(p.ket.ai))
		return
	if p.lenh == null or p.ne or p.den != null:
		return
	var id: String = p.lenh.id
	var e := muc_tieu(p.muc)
	if e:
		var h := So.dau(e.x - p.x)
		p.h = h if h else p.h
	if id == "":
		if p.cho or p.danh or e == null or So.xa(p, e) > tam("", e):
			return
		_danh_tay(e)
	else:
		# Thế thân là phản xạ tức thời. Các thuật khác chốt mục tiêu khi bắt đầu kết ấn.
		var an: Array = Bang.thuat[id].an
		var giay := minf(.55, .16 + (an.size() - 1) * .065) if an.size() else 0.0
		bao("an", p, {id = id})
		if giay and id != "the-than":
			p.ket = {id = id, t = giay, T = giay, ai = p.muc}
		else:
			_ra_thuat(id, e)
	p.lenh = null

# ---- Đòn của quái. Vị trí nhân vật tính tại chân, đạn tính tại tâm.
static func cham(e: Dictionary, m) -> bool:
	if e.has("r"):
		return So.dai(e.x - m.x, e.y - m.y + 55) <= e.r
	return m.x + 16 >= e.x0 and m.x - 16 <= e.x1 and m.y >= e.y0 and m.y - 110 <= e.y1

func _nhan_don(e: QuaiTran, m, sat: float, don: Dictionary) -> bool:
	if m == p:
		return bi_danh(e, sat, don)
	if m is QuaiTran:
		danh_trung(m, sat, {tu = e, nguon = "ao"})
		return true
	return PhanThan.trung_don(self, m)

## Những ai con quái này có thể đánh: bản sao rồi tới người chơi, hoặc đồng bọn khi trúng ảo thuật.
func _dich_cua(e: QuaiTran) -> Array:
	if e.hieu.has("ao"):
		var ban := gan(e, func(k): return k != e and con(k))
		if ban:
			e.giu = ban.id
			DiChuyen.choc(e, ban.id)
			return [ban]
	var ds: Array = PhanThan.danh_duoc(self)
	ds.append(p)
	if e.tt == "duoi" and e.giu != -1 and not ds.any(func(m): return m.id == e.giu):
		PhanThan.nhin_nham(self, e)
	return ds

func _dich_danh(e: QuaiTran, don: Dictionary, ds: Array) -> void:
	var sat: float = e.sat * don.get("luc", 1.0)
	match don.k:
		"vung":
			for m in ds:
				if cham(don, m) and _nhan_don(e, m, sat, don):
					e.trung = true
		"ban":
			d.append(don.merged({ta = false, tu = e, sat = sat, t = 3.0}, true))
		"vung-doc":
			v.append(don.merged({tu = e, sat = sat, t = 4.0}, true))
		"hoi":
			for m in q:
				if m.id == don.ai and m.hp > 0:
					m.hp = mini(m.max, m.hp + ceili(m.max * .3))
					m.ti = float(m.hp) / m.max
	ev.append({ai = e.id}.merged(don, true))

func _da_ha(e: QuaiTran) -> void:
	if e.no:
		e.no = So.giam(e.no)
		if not e.no:
			bao("no", e, {r = 155.0})
			PhanThan.quet(self, func(m): return So.xa(m, e) <= 155)
			if So.xa(p, e) <= 155:
				bi_danh(e, e.sat * 2)
	if e.lai:
		e.lai = So.giam(e.lai)
		if not e.lai:
			# Giữ nguyên con quái cho giao diện nhưng bỏ mọi trạng thái dở dang, kể cả giữa cú nhảy.
			var moi := QuaiTran.new(e.goc, e.id)
			for k in moi.get_property_list():
				if k.usage & PROPERTY_USAGE_SCRIPT_VARIABLE:
					e.set(k.name, moi.get(k.name))
			bao("hien", e)

func _buoc_quai(e: QuaiTran) -> void:
	if not e.hp:
		_da_ha(e)
		return
	# Cho cả hai bên một nhịp chuẩn bị lúc hiện ra. Đánh trước thì quái phản ứng ngay.
	e.vao_san = So.giam(e.vao_san)
	e.khang = So.giam(e.khang)
	e.nhip = _trang_thai(e)
	if not e.hp or (e.vao_san and e.tt == "tuan"):
		return
	# Mộc nhân tập đánh: chịu đòn, không đánh lại, không bị hất đi.
	if e.goc.get("lanh", false):
		e.vx = 0
		e.vy = 0
		e.ts = So.giam(maxf(0, e.ts))
		if not e.ts or not ["choang", "dau"].has(e.tt):
			e.tt = "tuan"
		return
	var muc := _dich_cua(e)
	# Khi mất dấu giữa lúc sắp sà xuống vẫn giữ điểm đáp đã báo.
	if e.don == "bay" and not e.co_dich:
		e.dich_x = e.x
		e.dich_y = e.y0 - 45
		e.co_dich = true
	var cu := e.tt
	for don in DiChuyen.buoc_quai(e, san, r, q, muc):
		_dich_danh(e, don, muc)
	if cu == "nghi" and e.tt == "duoi":
		PhanThan.nhin_nham(self, e)

static func trung_dan(k: Dictionary, m) -> bool:
	return absf(m.x - k.x) < 30 and k.y > m.y - 112 and k.y < m.y + 4

func _dan_bay(k: Dictionary) -> bool:
	k.x += k.vx * DT
	k.y += k.vy * DT
	k.t = So.giam(k.t)
	if not k.t or k.x < 0 or k.x > san.rong:
		return false
	if k.ta:
		for e in q:
			if con(e) and not (k.has("xuyen") and k.xuyen.has(e.id)) and trung_dan(k, e):
				danh_trung(e, k.sat, k)
				if not k.has("xuyen"):
					return false
				k.xuyen[e.id] = true
		return true
	for w in b:
		if absf(k.x - w.x) < 20 and k.y >= w.y - 180 and k.y <= w.y:
			ev.append({k = "chan", ai = -1, x = w.x, y = w.y, id = w.id})
			return false
	for m in _dich_cua(k.tu):
		if trung_dan(k, m):
			if m is PhanThan.BanSao and not m.that:
				PhanThan.trung_don(self, m)
				continue
			_nhan_don(k.tu, m, k.sat, k)
			return false
	return true

func buoc(i := {}) -> Array[Dictionary]:
	if p.hp > 0:
		t += DT
		_buoc_nguoi(i)
		PhanThan.buoc(self)
		for e in q:
			_buoc_quai(e)
		d = d.filter(_dan_bay)
		for ds in [b, v]:
			for x in ds:
				x.t = So.giam(x.t)
		b = b.filter(func(x): return x.t > 0)
		v = v.filter(func(x): return x.t > 0)
		for x in v:
			PhanThan.quet(self, func(m): return So.xa(x, m) <= x.r)
			if So.xa(x, p) <= x.r and bi_danh(x.tu, x.sat):
				dinh("doc", 3, x.sat)
	var ra := ev
	ev = []
	return ra
