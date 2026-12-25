extends Node2D
## Sân thử phân thân. Đọc phím và chuột đưa vào Tran, rồi vẽ lại theo Tran. Luật nằm hết trong thư mục luat.

const DAT := 585.0
const BacGo := preload("res://canh/bac_go.gd")
const SAN := {rong = 2732.0, cao = 768.0, vach = [], cay = [], nuoc = [], bac = [{a = 0.0, b = 2732.0, y = DAT, day = true}, BacGo.BAC[0], BacGo.BAC[1]]}
const SUC := 110e3
const O := ["phan-than", "phan-than-bong", "the-than", "cau-lua", "loc-la"]
const PHIM := {
	trai = [KEY_LEFT, KEY_A], phai = [KEY_RIGHT, KEY_D], len = [KEY_UP, KEY_W], xuong = [KEY_DOWN, KEY_S],
	nhay = [KEY_SPACE], danh = [KEY_J, KEY_ENTER], ne = [KEY_K, KEY_SHIFT], com = [KEY_H], doi = [KEY_TAB],
}
const NHO := {
	"cho-hoi": "Thuật chưa hồi", "thieu-ck": "Thiếu chakra", "hong-an": "Trúng đòn, hỏng ấn", "hut": "Không có địch trong tầm",
	"du-ban": "Đã đủ tám bóng", "guc": "Đã gục. Bấm R để thử lại",
}

signal nhac_nho(loi: String)

var cap := 1             ## cấp của mọi thuật trong sân thử
var khong_cho := false   ## bỏ giờ hồi và giá chakra, chỉ để thử cho nhanh
var w: Tran
var nhan := {}           ## nút vừa bấm, chờ nhịp luật kế tiếp
var hinh := {}           ## mã quái -> HinhQuai
var bong := {}           ## mã bản sao -> HinhNguoi
var rung := 0.0
var am := preload("res://am/tran_am.gd").new()
var dich_x = null        ## chỗ người chơi bấm xuống đất, null là không có
@onready var nguoi: HinhNguoi = $NhanVat
@onready var may: Camera2D = $May
@onready var hu: HieuUng = $HieuUng
@onready var hud: Hud = $Man/Hud

func _ready() -> void:
	DisplayServer.window_set_ime_active(false)
	nguoi.san = SAN
	nguoi.dau = true
	hud.san = self
	nhac_nho.connect(hud.bao)
	add_child(am)
	am.doi_nhac("san-nang")
	am.dat_nen(true)
	choi_lai()

func doi_cap() -> void:
	cap = cap % 7 + 1
	choi_lai()
	nhac_nho.emit("Cấp %d, gọi %d bóng" % [cap, cap + 1])

func gia(id: String) -> float:
	return 0.0 if khong_cho else w.ton(id)

## Bấm vào quái thì chọn, bấm chỗ khác thì chạy tới.
func cham(man: Vector2) -> void:
	var cho := get_canvas_transform().affine_inverse() * man
	var gan: Tran.QuaiTran = null
	for e in w.q:
		if e.hp > 0 and hinh.has(e.id):
			var c: float = hinh[e.id].cao()
			if Rect2(e.x - c * .5 - 14, e.y - c - 34, c + 28, c + 50).has_point(cho) and (gan == null or absf(e.x - cho.x) < absf(gan.x - cho.x)):
				gan = e
	if gan:
		w.p.muc = gan.id
		dich_x = null
	else:
		dich_x = clampf(cho.x, 30, SAN.rong - 30)

func choi_lai() -> void:
	dich_x = null
	var hoc := {}
	for id in O:
		hoc[id] = cap
	w = Tran.new({san = SAN, x = 640.0, y = DAT, sm = SUC, hat = 7, thuat = hoc, o = O})
	hu.w = w
	hu.xoa()
	for m in bong.values():
		m.queue_free()
	bong.clear()
	hinh.clear()
	for h: HinhQuai in $Quai.get_children():
		if not h.has_meta("goc"):
			h.set_meta("goc", h.position)
		var g: Vector2 = h.get_meta("goc")
		var l: Dictionary = HinhQuai.LOAI[h.loai]
		var o := l.merged({ma = l.get("ma", h.loai), sm = SUC, x = g.x, y = g.y, mocLai = true}, true)
		o.erase("hp")
		var e := w.them(o)
		e.max = l.hp
		e.hp = e.max
		hinh[e.id] = h

func _unhandled_key_input(ev: InputEvent) -> void:
	if not ev.pressed or ev.echo:
		return
	var k: int = ev.physical_keycode
	if k >= KEY_1 and k <= KEY_5:
		nhan.o = k - KEY_1
	elif k == KEY_R:
		choi_lai()
	elif k == KEY_C:
		doi_cap()
	else:
		for ten in ["nhay", "danh", "ne", "com", "doi"]:
			if k in PHIM[ten]:
				nhan[ten] = true

func giu(ten: String) -> bool:
	return PHIM[ten].any(func(k): return Input.is_physical_key_pressed(k))

func _physics_process(giay: float) -> void:
	var i := nhan
	nhan = {}
	var keo := hud.can
	i.x = int(giu("phai") or keo.x > .3) - int(giu("trai") or keo.x < -.3)
	i.giuNhay = giu("nhay") or hud.giu("nhay")
	i.len = giu("len") or keo.y < -.6
	i.xuong = giu("xuong") or keo.y > .6
	i.nap = i.xuong and not i.x
	i.giu = giu("danh") or hud.giu("danh")
	if i.x or i.get("ne"):
		dich_x = null
	elif dich_x != null:
		if absf(dich_x - w.p.x) < 12:
			dich_x = null
		else:
			i.x = signi(int(dich_x - w.p.x))
	if w.p.lao > 0 and i.get("danh"):
		hud.lam("lao")
	if khong_cho:
		w.p.hoi.clear()
		w.p.ck = w.p.ck_max
	var ds := w.buoc(i)
	if i.get("danh") and w.p.lenh == null and w.p.hp > 0 and not nguoi.don_t:      # không có địch vẫn vung tay cho biết đã nhận nút
		nguoi.ra_don(HinhNguoi.Dang.DAM)
	am.nhan(w, ds)
	am.doi_nhac("tran-bao" if w.q.any(func(e): return e.boss and e.hp > 0 and absf(e.x - w.p.x) < (700 if am.bai == "tran-bao" else 480)) else "san-nang")
	_dong_bo_bong()
	for ev in ds:
		_su_kien(ev)
	nguoi.ve(w.p, giay, w.p.ket != null, w.p.nap)
	nguoi.visible = w.p.hp > 0
	for m: PhanThan.BanSao in w.c:
		var h: HinhNguoi = bong[m.id]
		h.visible = m.khoi <= 0
		if m.bay != null and not m.bay.cho:
			h.ra_don(HinhNguoi.Dang.DA)
		h.ve(m, giay)
	for e in w.q:
		if hinh.has(e.id):
			hinh[e.id].ve(e, giay, e.id == w.p.muc)
	may.position.x = lerpf(may.position.x, w.p.x + w.p.h * 60, 1 - exp(-6 * giay))
	rung = move_toward(rung, 0, giay * 40)
	may.offset = Vector2(randf_range(-rung, rung), randf_range(-rung, rung))

## Mỗi bản sao trong luật có một hình, bản nào tan thì bỏ hình.
func _dong_bo_bong() -> void:
	var con := {}
	for m: PhanThan.BanSao in w.c:
		con[m.id] = true
		if not bong.has(m.id):
			var h := HinhNguoi.tao(nguoi.texture)
			h.san = SAN
			h.co_bong = m.that
			h.position = Vector2(m.x, m.y)
			$Bong.add_child(h)
			h.reset_physics_interpolation()
			bong[m.id] = h
	for id in bong.keys():
		if not con.has(id):
			bong[id].queue_free()
			bong.erase(id)

func _don(cua: int) -> HinhNguoi:
	return nguoi if cua == w.p.id else bong.get(cua)

func _su_kien(ev: Dictionary) -> void:
	var cho := Vector2(ev.get("x", w.p.x), ev.get("y", w.p.y))
	if NHO.has(ev.k):
		nhac_nho.emit(NHO[ev.k])
	match ev.k:
		"trung":
			var chung: bool = ev.nguon == "hop-kich"
			var h: HinhQuai = hinh.get(ev.ai)
			if h:
				h.trung_don(ev.x > w.p.x, chung)
				cho.y -= h.cao() * .5
			hu.phat("va-dap" if chung else "dam", cho, {to = 1.5 if chung else 1.0})
			hu.so("-%d" % ev.sat, cho - Vector2(0, 40), Color(1, .55, .25) if chung else Color(1, .87, .32), 30 if chung else 22)
			if chung:
				rung = 7
			if ev.tu == w.p.id and ev.nguon == "tay":
				nguoi.ra_don(HinhNguoi.Dang.DA if w.p.lien % 3 == 0 else HinhNguoi.Dang.DAM)
		"ban-danh":
			var b := _don(ev.ai)
			if b:
				b.ra_don(HinhNguoi.Dang.NEM if ev.nem else HinhNguoi.Dang.DA if ev.ai % 2 else HinhNguoi.Dang.DAM)
			if not ev.that:
				hu.phat("dam", cho + Vector2(60 * (1 if w.c.any(func(m): return m.id == ev.ai and m.h > 0) else -1), -60), {mau = Color(1, 1, 1, .5)})
		"nem":
			var b := _don(ev.ai)
			if b:
				b.ra_don(HinhNguoi.Dang.NEM)
		"hien-bong", "hien-ao":
			hud.lam("bong" if ev.that else "ao")
			hu.phat("phan-than", cho - Vector2(0, 60), {to = 1.15})
		"tan-bong", "tan-ao":
			hu.phat("khoi-guc", cho - Vector2(0, 60))
		"lao":
			hud.lam("chung")
			nhac_nho.emit("Đòn chung! Bấm Đánh để lao theo")
		"doi-cho":
			hud.lam("doi")
			for c in [cho, Vector2(ev.cu_x, ev.cu_y)]:
				hu.phat("the-than", c - Vector2(0, 60))
			nguoi.position = cho
			nguoi.reset_physics_interpolation()
			nhac_nho.emit("Đổi chỗ!")
		"an":
			hu.phat("ket-an", Vector2(0, -62), {theo = nguoi})
		"the":
			hu.phat("the-than", cho - Vector2(0, 60))
		"nhay":
			var b := _don(ev.ai)
			if b:
				b.bep = -1
		"cham-dat":
			var b := _don(ev.ai)
			if b:
				b.bep = 1
			if ev.ai == w.p.id:
				hu.phat("bui", cho)
		"bi-danh":
			nguoi.dau_t = .28
			hu.phat("va-dap", cho - Vector2(0, 60))
			hu.so("-%d" % ev.sat, cho - Vector2(0, 110), Color(1, .4, .38), 26)
			rung = 5
		"ha":
			if hinh.has(ev.ai) and hinh[ev.ai].loai == "quy":
				hud.lam("trum")
			hu.phat("khoi-guc", cho - Vector2(0, 60), {to = 1.4})
		"hoi":
			hu.phat("hoi", Vector2(0, -60), {theo = nguoi})
		"guc":
			hu.phat("khoi-guc", cho - Vector2(0, 60), {to = 1.4})
