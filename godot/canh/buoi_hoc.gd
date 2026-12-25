extends Node2D
## Buổi học đầu ở học viện: tạo nhân vật, gặp thầy, làm quen bạn, đánh mộc nhân, cộng điểm.
## Bước học, thưởng và bản lưu nằm trong luat/ho_so.gd. Đòn đánh nằm trong Tran.

const DAT := 585.0
const BAC := [{a = 300.0, b = 530.0, y = 515.0}, {a = 530.0, b = 770.0, y = 450.0}]
const SAN := {rong = 2732.0, cao = 768.0, vach = [], cay = [], nuoc = [], bac = [{a = 0.0, b = 2732.0, y = DAT, day = true}, BAC[0], BAC[1]]}
const THAY := 960.0
const BAN := {"la": [1160.0, "Lá"], "dau": [1310.0, "Đấu"], "kinh": [1460.0, "Kính"], "bim": [1610.0, "Bím"]}
## Người trong tranh hộ tống rừng trúc, nói chuyện thêm cho vui, không tính vào bài. Số cuối là ô trong tờ hình.
const KHACH := {"tin": [225.0, "Chú Tín", 2], "mai": [1755.0, "Tiểu Mai", 0], "truc": [2290.0, "Thanh Trúc", 3], "tim": [2500.0, "Bóng Tím", 4]}
const CO_TRANH := .365       ## người trong tranh cao gần bằng Hạ Phong trong sân
const MOC := [1900.0, 2120.0]
const TAM_NOI := 95.0
const PHIM := {trai = [KEY_LEFT, KEY_A], phai = [KEY_RIGHT, KEY_D], len = [KEY_UP, KEY_W], xuong = [KEY_DOWN, KEY_S], nhay = [KEY_SPACE], danh = [KEY_J, KEY_ENTER], ne = [KEY_K, KEY_SHIFT], noi = [KEY_E]}
const LOI_BAN := {
	"la": ["Chào %s! Mình là Lá. Mình thuộc hết tên cây trong rừng sau trường.", "Lạc đường thì cứ hỏi mình nhé."],
	"dau": ["Tớ là Đấu. Sáng nào tớ cũng tập trước khi mặt trời mọc.", "Hôm nào đấu tập với tớ một trận, %s!"],
	"kinh": ["Mình là Kính. Mình ghi lại mọi điều thầy dặn, quên thì hỏi mình.", "Mộc nhân ở cuối sân nặng lắm, đứng sát vào mới đánh tới."],
	"bim": ["Tớ là Bím! Tớ ném phi tiêu trúng đích từ năm bảy tuổi đấy.", "Nhưng thầy bảo tớ hay hấp tấp, hì."],
	"tin": ["Ôi, cháu làm chú giật cả mình! Chú là Tín, đưa thư của làng.", "Lá thư này gửi tận tay thầy cháu. Sân tập ở phía trước, qua hai bậc gỗ là tới."],
	"mai": ["Tớ là Tiểu Mai, học trên cậu một lớp. Phi tiêu phải cầm lỏng tay thì mới bay thẳng.", "Đánh mộc nhân thì cứ đứng sát vào, đừng sợ nó, %s!"],
	"truc": ["Suỵt... tớ là Thanh Trúc, đang tập kết ấn. Sai một ngón là phải làm lại từ đầu.", "Học hết bài chiếc lá rồi cậu cũng sẽ được học kết ấn."],
	"tim": ["Hề hề, sợ chưa? Ta là Bóng Tím, trợ giảng đóng vai kẻ địch cho các trò tập né.", "Hôm nay cứ đánh mộc nhân đã. Tới buổi đấu tập, ta sẽ không nương tay đâu."],
}

var noi_luu := HoSo.NOI
var hs: HoSo
var w: Tran
var nhan := {}
var nhan_noi := false
var hinh := {}
var am := preload("res://am/tran_am.gd").new()
var dich_x = null
var toi_noi := ""            ## chạy tới nơi thì nói chuyện với ai
var dang_noi := ""
var qua_bac := false
var nhap := 0.0
var nguoi: HinhNguoi
var bong_tim: Sprite2D
var may := Camera2D.new()
var hu: HieuUng = HieuUng.new()
var chi := Node2D.new()      ## mũi tên chỉ việc, tên người, vạch đứng
@onready var hud: KhungHoc = $Man/Hud

func _ready() -> void:
	DisplayServer.window_set_ime_active(false)
	for i in 2:
		var n := Sprite2D.new()
		n.texture = load("res://hinh/nen-hoc-vien.png")
		n.centered = false
		n.scale = Vector2.ONE * .8135
		n.position.x = 1366 * i
		n.flip_h = i == 1
		add_child(n)
	var go := Node2D.new()
	go.draw.connect(_ve_bac.bind(go))
	add_child(go)
	_dat_nguoi(_trong_tranh(1), THAY, Vector2(-170, -350), CO_TRANH)
	for k in KHACH:
		_dat_nguoi(_trong_tranh(KHACH[k][2]), KHACH[k][0], Vector2(-170, -350), CO_TRANH)
	bong_tim = get_child(-1)
	var i := 0
	for b in BAN:  # thứ tự la, dau, kinh, bim = Nhom 0..3
		_dat_nguoi(Nhom.lay(i), BAN[b][0], -Nhom.chan(i), 129.0 / Nhom.O[i].size.y)
		i += 1
	for x in MOC:
		var h := HinhQuai.new()
		h.loai = "moc"
		h.position = Vector2(x, DAT)
		h.name = "Moc%d" % x
		add_child(h)
	nguoi = HinhNguoi.tao(load("res://hinh/hoc-vien.png"))
	nguoi.san = SAN
	nguoi.dau = true
	add_child(nguoi)
	add_child(hu)
	chi.z_index = 30
	chi.draw.connect(_ve_chi)
	add_child(chi)
	may.process_callback = Camera2D.CAMERA2D_PROCESS_PHYSICS
	may.position = Vector2(683, 384)
	may.limit_left = 0
	may.limit_top = 0
	may.limit_right = 2732
	may.limit_bottom = 768
	add_child(may)
	hud.san = self
	add_child(am)
	am.doi_nhac("san-nang")
	am.dat_nen(true)
	mo()

func _trong_tranh(o: int) -> AtlasTexture:
	var t := AtlasTexture.new()
	t.atlas = load("res://hinh/buoi-hoc/nguoi-trong-tranh.png")
	t.region = Rect2(o * 340, 0, 340, 350)
	t.filter_clip = true
	return t

func _dat_nguoi(h: Texture2D, x: float, neo: Vector2, co: float, lech := 0.0) -> void:
	var s := Sprite2D.new()
	s.texture = h
	s.centered = false
	s.offset = neo
	s.scale = Vector2.ONE * co
	s.position = Vector2(x, DAT + lech)
	add_child(s)

## Mở bản lưu. Chưa có thì sang màn tạo nhân vật.
func mo() -> void:
	var d := HoSo.doc(noi_luu)
	hs = d.hs if d.hs else HoSo.new()
	_dung_tran()
	hud.doi("chan" if d.nguon == "moi-hon" else "choi" if d.hs else "tao")
	if d.nguon in ["cu", "tam"]:
		hud.bao("Bản lưu cuối bị hỏng, đã mở bản liền trước" if d.nguon == "cu" else "Đã khôi phục bản lưu")
	elif d.nguon == "hong":
		hud.bao("Bản lưu bị hỏng. Tệp cũ vẫn được giữ lại")

func tao_moi() -> void:
	hs = HoSo.new()
	hud.o_ten.text = ""
	_dung_tran()
	hud.doi("tao")

func vao_hoc() -> void:
	var l := hs.loi_tao()
	if l:
		hud.bao(l)
		return
	hs.ten = hs.ten.strip_edges()
	if not _luu():
		return
	_dung_tran()
	hud.doi("choi")
	hud.bao("Chào mừng %s tới học viện" % hs.ten)

func _luu() -> bool:
	var ok := HoSo.luu(hs, noi_luu)
	if not ok:
		hud.bao("Không lưu được. Kiểm tra ổ đĩa còn chỗ không")
	return ok

func _dung_tran() -> void:
	w = Tran.new({san = SAN, x = 120.0 if hs.buoc == "toi-san" else THAY - 130, y = DAT, sm = SucManh.DAU, hat = 7})
	_dat_chi_so()
	w.p.hp = w.p.hp_max
	w.p.ck = w.p.ck_max
	hu.w = w
	hu.xoa()
	hinh.clear()
	for x in MOC:
		var e := w.them({kieu = "dung", ma = "moc-nhan", ten = "Mộc nhân", lanh = true, sm = SucManh.DAU, x = x, y = DAT, mocLai = true})
		e.max = 6000
		e.hp = e.max
		hinh[e.id] = get_node("Moc%d" % x)
	dich_x = null
	toi_noi = ""
	dang_noi = ""
	qua_bac = false
	hud.thoai.clear()
	nguoi.texture = load("res://hinh/buoi-hoc/hoc-vien-nu.png" if hs.phai == "nu" else "res://hinh/hoc-vien.png")
	nguoi.position = Vector2(w.p.x, w.p.y)
	nguoi.reset_physics_interpolation()

func _dat_chi_so() -> void:
	var c := hs.chi_so()
	w.p.hp_max = c.hp
	w.p.ck_max = c.ck
	w.p.sd = c.sd

func cong_diem(k: String) -> void:
	var cu := hs.buoc
	if not hs.cong_diem(k):
		hud.bao("Nghe thầy dạy xong rồi mới cộng được" if not cu in ["cong-diem", "xong"] else "Chưa đủ điểm tiềm năng")
		return
	_dat_chi_so()
	_luu()
	am.giao_dien("chon")
	if cu != "xong":
		hud.doi("choi")
		hud.thoai = [[_ten_thay(), "Tốt lắm, %s. Điểm tiềm năng cộng vào đâu thì con mạnh lên ở đó." % hs.ten], [_ten_thay(), "Buổi đầu tới đây thôi. Lần tới ta học giữ chiếc lá."]]

# ---- Nói chuyện
func _ten_thay() -> String:
	return HoSo.bang.lang[hs.lang].thay

func _cho(ai: String) -> float:
	return THAY if ai == "thay" else (KHACH[ai] if ai in KHACH else BAN[ai])[0]

func _ten(ai: String) -> String:
	return _ten_thay() if ai == "thay" else (KHACH[ai] if ai in KHACH else BAN[ai])[1]

func gan_ai() -> String:
	var ra := ""
	for a in ["thay"] + BAN.keys() + KHACH.keys():
		if absf(_cho(a) - w.p.x) < TAM_NOI and (ra == "" or absf(_cho(a) - w.p.x) < absf(_cho(ra) - w.p.x)):
			ra = a
	return ra

func noi(ai: String) -> void:
	if ai == "" or hud.thoai:
		return
	dang_noi = ai
	dich_x = null
	w.p.h = 1 if _cho(ai) > w.p.x else -1
	var t: String = _ten(ai)
	var cau: Array = LOI_BAN[ai] if ai != "thay" else {
		"gap-thay": ["Con là %s phải không? Chào mừng tới học viện." % hs.ten, "Bốn bạn đứng bên kia học cùng lớp con. Tới chào các bạn rồi quay lại đây."],
		"lam-quen": ["Còn bạn con chưa chào đấy. Cứ tới gần rồi bấm nút nói chuyện."],
		"bao-thay": ["Quen hết rồi à? Tốt. Sau này các con sẽ đi làm nhiệm vụ cùng nhau.", "Giờ tới cuối sân, chọn mộc nhân và đánh trúng mười đòn cho ta xem."],
		"danh-moc": ["Mộc nhân ở cuối sân. Lại gần rồi bấm nút Đánh, giữ nút thì đánh liền tay."],
		"tra-moc": ["Mười đòn đều trúng. Tay con còn nhẹ, nhưng thế đứng vững.", "Con vừa có thêm tiềm năng. Hãy chọn một chỉ số để cộng điểm đầu tiên."],
		"cong-diem": ["Bấm nút Cộng điểm rồi chọn một chỉ số nhé."],
	}.get(hs.buoc, ["Tập thêm với mộc nhân nếu con muốn. Lần tới ta học giữ chiếc lá."])
	hud.thoai = cau.map(func(c): return [t, c % hs.ten if c.contains("%s") else c])

func het_thoai() -> void:
	var ai := dang_noi
	dang_noi = ""
	if ai == "" or ai in KHACH:
		return
	var tn := hs.tn
	var so_quen := hs.quen.size()
	var moi := hs.su("noi-thay") if ai == "thay" else hs.su("noi-ban", ai)
	if moi or hs.quen.size() != so_quen:
		_luu()
	if hs.tn > tn:
		hud.bao("Xong bài! Thêm %d sức mạnh và tiềm năng" % (hs.tn - tn))
		nguoi.ra_don(HinhNguoi.Dang.MUNG, 1.2)
	if moi and hs.buoc == "cong-diem":
		hud.doi("diem")

# ---- Chỉ đường và chạm
func _dich() -> float:
	match hs.buoc:
		"toi-san": return 650.0 if not qua_bac else 840.0
		"lam-quen":
			for b in BAN:
				if not b in hs.quen: return BAN[b][0]
		"danh-moc": return MOC[0]
	return THAY

func toi_dich() -> void:
	if hs.buoc in ["cong-diem", "xong"]:
		hud.doi("diem")
		return
	var x := _dich()
	if hs.buoc in ["gap-thay", "bao-thay", "tra-moc"]:
		toi_noi = "thay"
	elif hs.buoc == "lam-quen":
		toi_noi = BAN.keys().filter(func(b): return not b in hs.quen)[0]
	dich_x = x - 62 * signf(x - w.p.x) if hs.buoc != "toi-san" else x

func cham(man: Vector2) -> void:
	if hud.man != "choi":
		return
	var cho := get_canvas_transform().affine_inverse() * man
	toi_noi = ""
	for a in ["thay"] + BAN.keys() + KHACH.keys():
		if Rect2(_cho(a) - 48, DAT - 165, 96, 175).has_point(cho):
			toi_noi = a
			dich_x = _cho(a) - 62 * signf(_cho(a) - w.p.x)
			if absf(_cho(a) - w.p.x) < TAM_NOI:
				dich_x = null
			return
	for e in w.q:
		if e.hp > 0 and Rect2(e.x - 60, e.y - 150, 120, 165).has_point(cho):
			w.p.muc = e.id
			dich_x = null
			return
	dich_x = clampf(cho.x, 30, SAN.rong - 30)

func _unhandled_key_input(ev: InputEvent) -> void:
	if not ev.pressed or ev.echo:
		return
	var k: int = ev.physical_keycode
	if hud.thoai:
		if k in [KEY_ENTER, KEY_SPACE, KEY_E, KEY_J]:
			hud.noi_tiep()
	elif hud.man in ["diem", "hoi"]:
		if k == KEY_ESCAPE:
			hud.doi("choi")
	elif hud.man == "choi":
		for t in ["nhay", "danh", "ne"]:
			if k in PHIM[t]:
				nhan[t] = true
		if k in PHIM.noi:
			nhan_noi = true

func giu(ten: String) -> bool:
	return PHIM[ten].any(func(k): return Input.is_physical_key_pressed(k))

func _physics_process(giay: float) -> void:
	nhap += giay
	bong_tim.position.y = DAT - 46 * absf(sin(nhap * 2.2))      # nhún nhảy tại chỗ
	var i := nhan
	nhan = {}
	i.x = 0
	if hud.man == "choi" and not hud.thoai:
		var keo := hud.can
		i.x = int(giu("phai") or keo.x > .3) - int(giu("trai") or keo.x < -.3)
		i.giuNhay = giu("nhay") or hud.giu("nhay")
		i.len = giu("len") or keo.y < -.6
		i.xuong = giu("xuong") or keo.y > .6
		i.giu = giu("danh") or hud.giu("danh")
		if i.x or i.get("ne") or i.get("danh"):
			dich_x = null
			toi_noi = ""
		elif dich_x != null:
			if absf(dich_x - w.p.x) < 12:
				dich_x = null
			else:
				i.x = signi(int(dich_x - w.p.x))
		if w.p.dat and (nhan_noi or toi_noi and dich_x == null):
			var ai := toi_noi if toi_noi and not nhan_noi else gan_ai()
			if ai == "":
				hud.bao("Lại gần một người rồi bấm nói chuyện")
			toi_noi = ""
			noi(ai)
	else:
		i = {x = 0}
	nhan_noi = false
	var ds := w.buoc(i)
	if i.get("danh") and w.p.lenh == null and not nguoi.don_t:
		nguoi.ra_don(HinhNguoi.Dang.DAM)
	am.nhan(w, ds)
	for ev in ds:
		_su_kien(ev)
	for e in w.q:
		if e.hp < e.max * .3:       # mộc nhân tập không bao giờ gục
			e.hp = e.max
		hinh[e.id].ve(e, giay, e.id == w.p.muc)
	if hud.man != "tao" and hs.buoc == "toi-san":
		qua_bac = qua_bac or w.p.dat and w.p.y < DAT - 20
		if qua_bac and w.p.x > 790 and hs.su("toi-san"):
			_luu()
			hud.bao("Tới sân rồi. Thầy đang đợi phía trước")
	nguoi.ve(w.p, giay)
	may.position.x = lerpf(may.position.x, w.p.x + w.p.h * 60, 1 - exp(-6 * giay))
	chi.queue_redraw()

func _su_kien(ev: Dictionary) -> void:
	var cho := Vector2(ev.get("x", w.p.x), ev.get("y", w.p.y))
	match ev.k:
		"trung":
			var h: HinhQuai = hinh.get(ev.ai)
			if h:
				h.trung_don(ev.x > w.p.x)
				cho.y -= h.cao() * .5
			hu.phat("dam", cho)
			hu.so("-%d" % ev.sat, cho - Vector2(0, 40), Color(1, .87, .32), 22)
			nguoi.ra_don(HinhNguoi.Dang.DA if w.p.lien % 3 == 0 else HinhNguoi.Dang.DAM)
			if hs.buoc == "danh-moc":
				if hs.su("trung-moc"):
					hud.bao("Đủ mười đòn! Quay lại gặp thầy")
				_luu()
		"nhay":
			nguoi.bep = -1
		"cham-dat":
			nguoi.bep = 1
			hu.phat("bui", cho)

# ---- Vẽ thêm trong sân
func _ve_bac(n: Node2D) -> void:
	for b in BAC:
		for x in [b.a + 12, b.b - 26]:
			n.draw_rect(Rect2(x, b.y + 14, 14, DAT - b.y - 10), Color("3b2415"))
			n.draw_rect(Rect2(x + 3, b.y + 14, 8, DAT - b.y - 12), Color("8a5a30"))
		n.draw_rect(Rect2(b.a, b.y - 5, b.b - b.a, 24), Color("3b2415"))
		n.draw_rect(Rect2(b.a + 3, b.y - 2, b.b - b.a - 6, 7), Color("e6bb7c"))
		n.draw_rect(Rect2(b.a + 3, b.y + 5, b.b - b.a - 6, 11), Color("b07a43"))
		for x in range(int(b.a) + 28, int(b.b) - 6, 28):
			n.draw_rect(Rect2(x, b.y - 2, 2, 18), Color("734a28"))

func _ve_chi() -> void:
	if hud.man == "tao" or hud.man == "chan":
		return
	for a in ["thay"] + BAN.keys() + KHACH.keys():
		var t: String = _ten(a)
		var cho := Vector2(_cho(a) - 90, DAT - 144)
		chi.draw_string_outline(Hud.CHU, cho, t, HORIZONTAL_ALIGNMENT_CENTER, 180, 17, 6, Color("17101f"))
		chi.draw_string(Hud.CHU, cho, t, HORIZONTAL_ALIGNMENT_CENTER, 180, 17, Color("a9ec94") if a in hs.quen else Color("ffe9b8"))
	if hs.buoc in ["cong-diem", "xong"]:
		return
	var x := _dich()
	var y := (BAC[1].y - 60 if hs.buoc == "toi-san" and not qua_bac else DAT - 186) + sin(nhap * 5) * 7
	for v in [[24.0, Color("2b1925")], [17.0, Color("ffd23e")]]:
		var r: float = v[0]
		chi.draw_colored_polygon([Vector2(x - r, y - r * .8), Vector2(x + r, y - r * .8), Vector2(x, y + r * .9)], v[1])
	if hs.buoc == "danh-moc":
		var e := w.muc_tieu(w.p.muc)
		var mx: float = e.x if e else MOC[0]
		if absf(mx - w.p.x) > 95:          # ngoài tầm: chỉ chỗ đứng
			var cx := mx - 70 * signf(mx - w.p.x)
			for k in 5:
				chi.draw_rect(Rect2(cx - 40 + k * 17, DAT - 3, 11, 6), Color(1, .86, .3, .55 + .35 * sin(nhap * 6)))
