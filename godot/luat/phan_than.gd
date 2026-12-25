class_name PhanThan
## Phân Thân là ảo ảnh học ở học viện. Phân Thân Bóng là bản sao thật. Luật ở ../PHAN-THAN.md mục 2.
## Mọi con số của hai thuật nằm ở đây. Tệp này không đọc bàn phím và không vẽ hình.

const AO := "phan-than"
const BONG := "phan-than-bong"
const TOI_DA := 8                    ## một người có nhiều nhất bấy nhiêu bản
const SONG := {AO: 6.0, BONG: 8.0}   ## tồn tại mấy giây
const KHOI := .15                    ## bản thứ i nằm trong khói KHOI + KHOI_THEM × i giây
const KHOI_THEM := .04
const CACH_NGUOI := 44.0             ## chỗ hiện ra: bản đầu cách người bấy nhiêu, mỗi cặp sau xa thêm CACH_NHAU
const CACH_NHAU := 40.0

const THEO := 900.0                  ## theo mục tiêu người chơi chọn trong tầm này
const TIM := 700.0                   ## không chọn ai thì tìm con gần nhất trong tầm này
const TAM := 160.0
const TAM_BAY := 465.0
const NHIP := .9                     ## giây giữa hai cú của một bản
const SUC_NHIP := 2.0 / 3.0          ## cả bọn mỗi nhịp, tính bằng số đòn đánh thường

const SUC_CHUNG := 5.0               ## đòn chung của cả bọn, tính bằng số đòn đánh thường
const CHO_CHUNG := .6                ## gọi xong bao lâu mới bấm lần hai được
const CACH_CHUNG := .05              ## hai bản lao vào cách nhau
const BAY_CHUNG := .16               ## một bản bay mất bao lâu
const CHOANG := .8
const LAO := 1.0                     ## sau khi gọi đòn chung, bấm Đánh trong chừng này giây thì người thật lao theo
const LAO_NHANH := 3.0

const NHIN_TRUOC := 24               ## đòn sẽ trúng trong 24 nhịp (0,4 giây) thì nút né thành đổi chỗ
const MIEN := .35                    ## đổi chỗ xong bao lâu không trúng đòn
const DUNG_YEN := .4                 ## bản thế chỗ đứng yên chịu đòn
const NHAM := 480.0                  ## quái trong tầm này có thể nhìn nhầm
const NHAM_TRUM := 620.0
const NO := 155.0

class BanSao extends DiChuyen.Nguoi:
	var id := 0
	var that := false      ## bóng thật chặn được đòn, ảo ảnh thì không
	var so := 0            ## thứ tự, quyết định đứng bên nào
	var khoi := 0.0        ## còn trong khói: chưa đánh, chưa trúng đòn
	var song := 0.0
	var sat := 0.0         ## sát thương một cú
	var chung := 0.0       ## phần của bản này trong đòn chung
	var cho := 0.0
	var yen := 0.0
	var bay = null         ## đang lao vào đòn chung: {id, cho, t, x, y}
	var tan := false

# ---- Gọi ra, tan đi
static func goi(w: Tran, id: String, cap: Dictionary) -> void:
	if not SONG.has(id):
		return
	var p := w.p
	var that := id == BONG
	var bong := _bong(w)
	var n: int = mini(p.thuat[id] + 1, TOI_DA - (0 if that else bong.size()))
	# Quá tám thì bản cũ nhường chỗ, ảo ảnh nhường trước bóng.
	var thua := w.c.size() + n - TOI_DA
	for m in w.c.filter(func(k): return not k.that) + bong:
		if thua <= 0:
			break
		_tan(w, m, "nhuong")
		thua -= 1
	var bo := DiChuyen.mep(p, w.san, 22)
	for i in n:
		var m := BanSao.new()
		w.dem += 1
		m.id = w.dem
		m.that = that
		m.so = i
		m.x = So.kep(p.x + p.h * _ben(i) * (CACH_NGUOI + CACH_NHAU * (i >> 1)), bo[0], bo[1])
		m.y = p.y
		m.h = p.h
		m.dat = p.dat
		m.khoi = KHOI + KHOI_THEM * i
		m.song = SONG[id]
		m.sat = p.sd * cap.suc * SUC_NHIP / n
		m.chung = p.sd * cap.suc * SUC_CHUNG / n
		w.c.append(m)
		w.bao("hien-bong" if that else "hien-ao", m, {id = id, that = that})

static func _ben(i: int) -> int:
	return 1 if i % 2 == 0 else -1

static func _bong(w: Tran) -> Array:
	return w.c.filter(func(m): return m.that)

static func _tan(w: Tran, m: BanSao, vi: String) -> void:
	if m.tan:
		return
	m.tan = true
	w.c.erase(m)
	w.bao("tan-bong" if m.that else "tan-ao", m, {vi = vi})

static func tan_het(w: Tran) -> void:
	for m in w.c.duplicate():
		_tan(w, m, "guc")

# ---- Quái đánh vào bản sao
static func danh_duoc(w: Tran) -> Array:
	return w.c.filter(func(m): return not m.khoi)

## Trúng một đòn là tan. Trả về true khi bản sao chặn được đòn đó.
static func trung_don(w: Tran, m: BanSao) -> bool:
	if m.tan or m.khoi:
		return false
	_tan(w, m, "trung")
	return m.that

static func quet(w: Tran, loc: Callable) -> void:
	for m in danh_duoc(w):
		if loc.call(m):
			_tan(w, m, "trung")

static func _tam_nham(e: Tran.QuaiTran) -> float:
	return NHAM_TRUM if e.boss else NHAM

## Quái chọn lại mục tiêu, không phân biệt được ai thật ai giả.
static func nhin_nham(w: Tran, e: Tran.QuaiTran) -> void:
	var tam := _tam_nham(e)
	var ds := danh_duoc(w).filter(func(m): return So.xa(m, e) <= tam)
	if ds.size() and not w.p.an and So.xa(w.p, e) <= tam:
		ds.append(w.p)
	e.giu = ds[int(w.r.lay() * ds.size())].id if ds.size() else w.p.id

## Bản thứ k hiện ra thì mỗi con quái đang đuổi quay sang nó với phần 1/k, nên rốt cuộc ai cũng có phần bằng nhau.
static func _hien(w: Tran, m: BanSao) -> void:
	var k := danh_duoc(w).size() + 1
	w.bao("ra-khoi", m)
	for e in w.q:
		if e.tt == "duoi" and Tran.con(e) and So.xa(e, w.p) <= _tam_nham(e) and w.r.lay() * k < 1:
			e.giu = m.id

# ---- Mỗi nhịp
static func buoc(w: Tran) -> void:
	if w.c.is_empty():
		return
	var e := _dich(w)
	for m: BanSao in w.c.duplicate():
		if m.tan:
			continue
		m.song = So.giam(m.song)
		if m.khoi:
			m.khoi = So.giam(m.khoi)
			if not m.khoi:
				_hien(w, m)
		if m.bay != null:
			_lao_vao(w, m)
		elif not m.song:
			_tan(w, m, "het")
		else:
			_di(w, m, e)

static func _dich(w: Tran) -> Tran.QuaiTran:
	var e := w.muc_tieu(w.p.muc)
	return e if e and So.xa(w.p, e) <= THEO else w.gan(w.p, Tran.thay, TIM + 1e-6)

## Đứng xen kẽ hai bên mục tiêu, mỗi bản một chỗ. Không có địch thì về đứng quanh người chơi.
static func _di(w: Tran, m: BanSao, e: Tran.QuaiTran) -> void:
	m.cho = So.giam(m.cho)
	m.yen = So.giam(m.yen)
	var bay := e != null and e.kieu == "bay"
	var i := {}
	if m.khoi or m.yen:
		m.den = null
	else:
		var tam = e if e else w.p
		var bo := DiChuyen.mep(tam, w.san, 22)
		var x := So.kep(tam.x + _ben(m.so) * ((130.0 if bay else 62.0) + 26 * (m.so >> 1)), bo[0], bo[1])
		var y: float = e.y0 if bay else tam.y
		if absf(m.x - x) <= (14 if e else 40) and absf(m.y - y) < 45:
			m.den = null
			m.h = So.dau(tam.x - m.x) if e and tam.x != m.x else m.h if e else w.p.h
		else:
			if m.den == null:
				m.den = {}
			m.den.x = x
			m.den.y = y
			i = DiChuyen.tu_di(m, w.san)
	_chay(w, m, i)
	if e and Tran.thay(e) and not m.khoi and not m.yen and not m.cho and So.xa(m, e) <= (TAM_BAY if bay else TAM):
		_danh(w, m, e, bay)

## Dùng đúng luật chạy nhảy của người chơi nhưng không tốn chakra của ai.
static func _chay(w: Tran, m: BanSao, i: Dictionary) -> void:
	m.ck = 1.0
	for k in DiChuyen.buoc_nguoi(m, i, w.san, w.biet):
		k.ai = m.id
		w.ev.append(k)

static func _danh(w: Tran, m: BanSao, e: Tran.QuaiTran, bay: bool) -> void:
	m.cho = NHIP
	if e.x != m.x:
		m.h = So.dau(e.x - m.x)
	w.bao("ban-danh", m, {muc = e.id, that = m.that, nem = bay})
	if not m.that:
		return
	if bay:
		w.nem(e, {id = "phi-tieu", nguon = "ban-sao", sat = m.sat, tu = m}, m)
	else:
		w.danh_trung(e, m.sat, {id = BONG, nguon = "ban-sao", tu = m})

# ---- Bấm lần hai: cả bọn cùng lao vào một đòn lớn
## Trả về true khi đã xử lý xong lần bấm này.
static func bam_lan_hai(w: Tran, id: String) -> bool:
	var p := w.p
	var bong := _bong(w)
	if id == AO:
		if p.hoi.get(AO, 0) or bong.size() < TOI_DA:
			return false
		w.bao("du-ban", p, {id = id})
		return true
	if id != BONG or bong.is_empty():
		return false
	if bong[0].song > SONG[BONG] - CHO_CHUNG + 1e-6 or bong.any(func(m): return m.bay != null):
		return true
	var e := w.muc_tieu(p.muc)
	if e == null or So.xa(p, e) > TIM:
		e = w.gan(p, Tran.thay, TIM + 1e-6)
	if e == null:
		w.bao("hut", p, {id = id})
		return true
	p.muc = e.id
	p.lao = LAO
	for k in bong.size():
		bong[k].bay = {id = e.id, cho = CACH_CHUNG * k, t = 0.0, x = bong[k].x, y = bong[k].y}
	w.bao("lao", p, {id = id, muc = e.id, so = bong.size()})
	return true

static func _lao_vao(w: Tran, m: BanSao) -> void:
	var b: Dictionary = m.bay
	var e := w.muc_tieu(b.id)
	if e == null:      # đích đã gục: mọi bóng chưa tới nơi tan trong khói, không đuổi con khác
		for k: BanSao in _bong(w).filter(func(k): return k.bay != null):
			_tan(w, k, "mat-dich")
		return
	if b.cho:
		b.cho = So.giam(b.cho)
		_chay(w, m, {})
		b.x = m.x
		b.y = m.y
		return
	b.t += So.DT
	var s := minf(1, b.t / BAY_CHUNG)
	m.x = lerpf(b.x, e.x, s)
	m.y = lerpf(b.y, e.y, s) - 260 * s * (1 - s)
	m.vx = 0
	m.vy = 0
	m.dat = false
	m.den = null
	if e.x != b.x:
		m.h = So.dau(e.x - b.x)
	if s < 1:
		return
	var cuoi := not w.c.any(func(k): return k != m and k.bay != null)
	w.danh_trung(e, m.chung, {id = BONG, nguon = "hop-kich", tu = m, dot = true})
	cuoi = cuoi or e.hp <= 0      # hạ được đích thì các bóng sau tan, nên đây là đòn cuối
	if cuoi:
		w.gay(e, "choang", m.chung, CHOANG / Tran.TRANG_THAI.choang.t)
	w.bao("cham-cuoi" if cuoi else "cham-bong", e)
	_tan(w, m, "hop-kich")

# ---- Bấm né lúc sắp trúng đòn: đổi chỗ với một bóng, bóng chịu đòn thay
static func doi_cho(w: Tran) -> bool:
	var p := w.p
	var bong := _bong(w).filter(func(m): return not m.khoi and m.bay == null)
	if bong.is_empty() or p.ne_cd or p.ne or p.bat or p.ket != null:
		return false
	var nguy := _sap_toi(w)
	var trung := func(m): return nguy.any(func(k): return Tran.cham(k, m))
	if not trung.call(p):
		return false
	bong = bong.filter(func(m): return not trung.call(m))
	if bong.is_empty():
		return false
	var e := w.muc_tieu(p.muc)
	var moc = {x = e.x, y = e.y} if e else {x = p.x, y = p.y}
	var m: BanSao = bong.reduce(func(a, b): return b if So.xa(b, moc) < So.xa(a, moc) else a)
	var cu := {x = p.x, y = p.y, dat = p.dat}
	w.doi_cho(m.x, m.y)
	p.dat = m.dat
	p.leo = ""
	p.bat = MIEN
	p.ne_cd = DiChuyen.NE_CHO
	if moc.x != p.x:
		p.h = So.dau(moc.x - p.x)
	m.x = cu.x
	m.y = cu.y
	m.dat = cu.dat
	m.vx = 0
	m.vy = 0
	m.den = null
	m.yen = DUNG_YEN
	for k in w.q:
		if k.giu == p.id:
			k.giu = m.id
	w.bao("doi-cho", p, {id = BONG, ban = m.id, cu_x = cu.x, cu_y = cu.y})
	return true

## Mọi vùng sẽ có đòn rơi vào trong 24 nhịp tới nếu ai cũng đứng yên. Chạy trước chính luật của quái trên bản nháp.
static func _sap_toi(w: Tran) -> Array:
	var ra := []
	var dan := []
	for k in w.d:
		if not k.ta:
			dan.append([k.x, k.y, k.vx, k.vy, 0])
	for k in w.v:
		ra.append({x = k.x, y = k.y - 55, r = k.r})
	var ds := danh_duoc(w)
	ds.append(w.p)
	var r := Hat.new("")
	r._h = w.r._h
	for e in w.q:
		if e.no and e.no <= NHIN_TRUOC * So.DT + 1e-6:
			ra.append({x = e.x, y = e.y - 55, r = NO})
		# Báo đòn ngắn nhất cũng 0,45 giây, nên chỉ con đang báo hoặc đang đánh mới kịp trúng.
		if not Tran.con(e) and not e.chui or e.hieu.has("ao") or not ["bao", "danh"].has(e.tt):
			continue
		var g := Tran.QuaiTran.new(e.goc, e.id)
		for k in e.get_property_list():
			if k.usage & PROPERTY_USAGE_SCRIPT_VARIABLE:
				g.set(k.name, e.get(k.name))
		if g.bay != null:
			g.bay = g.bay.duplicate()
		for n in NHIN_TRUOC:
			for don in DiChuyen.buoc_quai(g, w.san, r, w.q, ds):
				match don.k:
					"vung":
						ra.append(don)
					"ban":
						dan.append([don.x, don.y, don.vx, don.vy, n])
					"vung-doc":
						ra.append({x = don.x, y = don.y - 55, r = don.r})
	for k in dan:
		for n in NHIN_TRUOC - k[4]:
			var x: float = k[0] + k[2] * So.DT * (n + 1)
			var y: float = k[1] + k[3] * So.DT * (n + 1)
			ra.append({x0 = x - 14, x1 = x + 14, y0 = y - 4, y1 = y + 2})
	return ra
