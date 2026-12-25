class_name KhungHoc
extends Hud
## Khung của buổi học đầu: tạo nhân vật, lời thoại, bảng cộng điểm và nút chơi. Dùng chung nét vẽ với Hud.

const GHI := {
	"toi-san": "Nhảy qua bậc gỗ rồi vào sân", "gap-thay": "Tới nói chuyện với thầy", "lam-quen": "Làm quen các bạn cùng lớp",
	"bao-thay": "Quay lại gặp thầy", "danh-moc": "Đánh trúng mộc nhân", "tra-moc": "Quay lại gặp thầy", "cong-diem": "Cộng điểm tiềm năng đầu tiên", "xong": "Đã xong buổi học đầu",
}
const TEN_CHI_SO := {hp = ["Thể lực", "Thêm máu"], ck = ["Chakra", "Dùng thuật được nhiều hơn"], sd = ["Thể thuật", "Đánh tay chân đau hơn"]}
const NEN := Color("1c2743")

var man := "choi"            ## tao, choi, diem, hoi, chan
var thoai: Array = []        ## [người nói, câu], câu đầu là câu đang hiện
var o_ten := LineEdit.new()
var _toc: Texture2D = load("res://hinh/buoi-hoc/toc.png")
var _dang := {"nam": load("res://hinh/hoc-vien.png"), "nu": load("res://hinh/buoi-hoc/hoc-vien-nu.png")}

func _ready() -> void:
	o_ten.max_length = 12
	o_ten.placeholder_text = "Bấm để đặt tên"
	o_ten.alignment = HORIZONTAL_ALIGNMENT_CENTER
	o_ten.add_theme_font_override("font", CHU)
	o_ten.add_theme_font_size_override("font_size", 24)
	for t in ["normal", "focus"]:
		var s := StyleBoxFlat.new()
		s.bg_color = Color("fff3d2")
		s.set_corner_radius_all(10)
		s.set_border_width_all(3)
		s.border_color = VANG if t == "focus" else NAU
		o_ten.add_theme_stylebox_override(t, s)
	o_ten.add_theme_color_override("font_color", Color("2b1925"))
	o_ten.add_theme_color_override("caret_color", Color("2b1925"))
	o_ten.add_theme_color_override("font_placeholder_color", Color(.3, .2, .2, .55))
	o_ten.text_changed.connect(func(t): san.hs.ten = t)
	o_ten.focus_entered.connect(func(): DisplayServer.window_set_ime_active(true))
	o_ten.focus_exited.connect(func(): DisplayServer.window_set_ime_active(false))
	o_ten.text_submitted.connect(func(_t): o_ten.release_focus())
	add_child(o_ten)
	super()

func doi(m: String) -> void:
	man = m
	ngon.clear()
	can = Vector2.ZERO
	xep()

func _toc_cua(l: String) -> Array:
	return HoSo.bang.toc.keys().filter(func(k): return HoSo.bang.toc[k].lang == l)

func xep() -> void:
	super()
	var s := size
	o_ten.visible = man == "tao"
	if man == "tao":
		var x := s.x / 2 - 560
		nut = {}
		o_ten.position = Vector2(x + 24, 470)
		o_ten.size = Vector2(272, 50)
		nut["phai-nam"] = {o = Rect2(x + 24, 536, 130, 46)}
		nut["phai-nu"] = {o = Rect2(x + 166, 536, 130, 46)}
		for i in 5:
			nut["lang-" + HoSo.bang.lang.keys()[i]] = {o = Rect2(x + 330 + i * 156, 150, 146, 52)}
		var ds := _toc_cua(san.hs.lang) if san else []
		var rong := 770.0 / maxi(1, ds.size())
		for i in ds.size():
			nut["toc-" + ds[i]] = {o = Rect2(x + 330 + i * rong, 252, rong - 10, 104)}
		for i in HoSo.KIEU_TOC:
			nut["kieu-%d" % i] = {o = Rect2(x + 330 + i * 156, 452, 146, 130)}
		nut["vao"] = {o = Rect2(x + 820, 496, 270, 68)}
	elif man == "diem":
		nut = {"dong" = {o = Rect2(s.x / 2 + 232, 176, 52, 52)}}
		for i in 3:
			nut["cong-" + HoSo.CONG[i]] = {o = Rect2(s.x / 2 + 150, 300 + i * 84, 130, 60)}
	elif man == "hoi":
		nut = {"thoi" = {o = Rect2(s.x / 2 - 250, 400, 230, 62)}, "lai-that" = {o = Rect2(s.x / 2 + 20, 400, 230, 62)}}
	elif man == "chan":
		nut = {}
	else:
		for t in ["tiem", "giup", "cap", "hoi", "o0", "o1", "o2", "o3", "o4", "com"]:
			nut.erase(t)
		nut.noi = {c = Vector2(s.x - 190, s.y - 57), r = 39.0}
		nut.diem = {o = Rect2(s.x - 122, 126, 110, 34)}
		nut.tieng.c.x = s.x - 42
		nut.viec = {o = Rect2(-8, 135, 420, 62)}

func tim(cho: Vector2) -> String:
	return "thoai" if thoai else super(cho)

func noi_tiep() -> void:
	thoai.pop_front()
	if thoai.is_empty():
		san.het_thoai()

func _bam(t: String) -> void:
	if man == "tao":
		o_ten.release_focus()
	match t:
		"thoai": noi_tiep()
		"noi": san.nhan_noi = true
		"diem": doi("diem")
		"dong": doi("choi")
		"viec": san.toi_dich()
		"lai": doi("hoi")
		"thoi": doi("choi")
		"lai-that": san.tao_moi()
		"vao": san.vao_hoc()
		"danh", "nhay", "ne", "tieng": super(t)
		_:
			var ma := t.get_slice("-", 1)
			match t.get_slice("-", 0):
				"lang": san.hs.chon_lang(ma)
				"toc": san.hs.toc = ma
				"phai": san.hs.phai = ma
				"kieu": san.hs.kieu_toc = int(ma)
				"cong": san.cong_diem(ma)
			xep()

# ---- Vẽ
func _nut_chu(ten: String, loi: String, chon := false, mo := true, co := 19) -> void:
	var o: Rect2 = nut[ten].o
	hop(o, Color("f08a2c") if chon else Color("31508f") if mo else Color("3a3f52"), 10, 3, VANG if chon else Color("8fa6d8"))
	chu(loi, o.position + Vector2(0, o.size.y / 2 + co * .36), co, Color("fff6d7") if mo else Color("a8adbd"), o.size.x, true)

func _draw() -> void:
	if not san or not san.hs: return
	match man:
		"tao": _ve_tao()
		"chan":
			draw_rect(Rect2(Vector2.ZERO, size), Color("141c33"))
			chu("Bản lưu này thuộc bản game mới hơn", Vector2(0, 340), 30, Color("ffdc85"), size.x, true)
			chu("Hãy mở bằng bản mới. Bản lưu của bạn vẫn còn nguyên.", Vector2(0, 390), 20, Color("fff6d7"), size.x, true, VUA)
		_: _ve_choi()
	if tin_t and man != "chan":
		var rong := CHU.get_string_size(tin, HORIZONTAL_ALIGNMENT_LEFT, -1, 22).x + 44
		var y := 640.0 if man == "tao" else 92.0
		hop(Rect2(size.x / 2 - rong / 2, y, rong, 44), Color(.07, .09, .16, .92 * minf(1, tin_t * 3)), 15)
		draw_string(CHU, Vector2(size.x / 2 - rong / 2, y + 29), tin, HORIZONTAL_ALIGNMENT_CENTER, rong, 22, Color(1, .87, .52, minf(1, tin_t * 3)))

func _ve_tao() -> void:
	var h: HoSo = san.hs
	var x := size.x / 2 - 560
	draw_rect(Rect2(Vector2.ZERO, size), Color(.05, .08, .17, .78))
	hop(Rect2(x - 10, 24, 1140, 600), NEN, 22, 3, VANG)
	chu("Tạo nhân vật", Vector2(x, 72), 32, Color("ffdc85"), 1120, true)
	# Hình đang chọn
	hop(Rect2(x + 24, 110, 272, 344), Color("5d86b5"), 16, 3, VANG)
	draw_texture_rect_region(_dang[h.phai], Rect2(x + 0, 150, 320, 267), Rect2(0, 0, 384, 320))
	_nut_chu("phai-nam", "Nam", h.phai == "nam")
	_nut_chu("phai-nu", "Nữ", h.phai == "nu")
	chu("Làng", Vector2(x + 330, 136), 20, Color("ffdc85"))
	for l in HoSo.bang.lang:
		var o: Rect2 = nut["lang-" + l].o
		_nut_chu("lang-" + l, HoSo.bang.lang[l].ten, h.lang == l, true, 17)
		draw_rect(Rect2(o.position + Vector2(10, o.size.y - 8), Vector2(o.size.x - 20, 4)), Color(HoSo.bang.lang[l].mau))
	chu("Gia tộc", Vector2(x + 330, 238), 20, Color("ffdc85"))
	if h.lang == "":
		chu("Chọn làng trước để xem các gia tộc của làng đó", Vector2(x + 330, 310), 20, Color("c9d4f0"), 760, true, VUA)
	for k in _toc_cua(h.lang):
		var v: Dictionary = HoSo.bang.toc[k]
		var o: Rect2 = nut["toc-" + k].o
		hop(o, Color("f08a2c") if h.toc == k else Color("31508f"), 10, 3, VANG if h.toc == k else Color("8fa6d8"))
		chu(v.ten, o.position + Vector2(0, 30), 18, Color("fff6d7"), o.size.x, true)
		var hep: bool = o.size.x < 140
		draw_multiline_string(VUA, o.position + Vector2(7, 52), v.vai if hep else v.vai + ". " + v.loi, HORIZONTAL_ALIGNMENT_CENTER, o.size.x - 14, 15, 3, Color("2b1925") if h.toc == k else Color("fff6d7"))
	if h.toc:
		var v: Dictionary = HoSo.bang.toc[h.toc]
		chu("Lợi: %s. Bù lại: %s." % [v.loi, v.gia], Vector2(x + 330, 384), 16, Color("c9d4f0"), -1, false, VUA)
	chu("Kiểu tóc", Vector2(x + 330, 436), 20, Color("ffdc85"))
	for i in HoSo.KIEU_TOC:
		var o: Rect2 = nut["kieu-%d" % i].o
		hop(o, Color("f08a2c") if h.kieu_toc == i else Color("5d86b5"), 10, 3, VANG if h.kieu_toc == i else Color("8fa6d8"))
		draw_texture_rect_region(_toc, Rect2(o.position + Vector2(11, 3), Vector2(124, 124)), Rect2(i * 256, 256 if h.phai == "nu" else 0, 256, 256))
	_nut_chu("vao", "Vào học", h.loi_tao() == "", h.loi_tao() == "", 26)

func _ve_choi() -> void:
	var h: HoSo = san.hs
	var p: Tran.NguoiChoi = san.w.p
	thanh(Rect2(150, 13, 236, 27), float(p.hp) / p.hp_max, Color("e8313a"))
	thanh(Rect2(150, 47, 204, 24), p.ck / p.ck_max, Color("2f9cf0"))
	hop(Rect2(8, 8, 160, 68), VIEN, 14)
	hop(Rect2(10, 10, 156, 64), Color("4fbf6d"), 13, 3, VANG)
	hop(Rect2(15, 14, 146, 24), Color("a9ec94"), 9)
	draw_string(CHU, Vector2(10, 33), h.ten, HORIZONTAL_ALIGNMENT_CENTER, 156, 17, Color("102f2d"))
	draw_string(CHU, Vector2(10, 62), "Học viên", HORIZONTAL_ALIGNMENT_CENTER, 156, 18, Color("102f2d"))
	chu("%d / %d" % [p.hp, p.hp_max], Vector2(170, 34), 16, Color.WHITE, 205, true)
	chu("%d / %d" % [p.ck, p.ck_max], Vector2(170, 66), 15, Color.WHITE, 175, true)
	hop(Rect2(-8, 90, 300, 38), Color(.07, .08, .18, .62), 7)
	chu("Học viện · " + HoSo.bang.lang[h.lang].ten, Vector2(22, 117), 20)
	hop(nut.viec.o if nut.has("viec") else Rect2(-8, 135, 420, 62), Color(.07, .08, .18, .62), 7)
	chu("Buổi học đầu", Vector2(16, 159), 18, Color("ffdb69"))
	var dem := " %d/%d" % [h.quen.size(), HoSo.BAN_HOC.size()] if h.buoc == "lam-quen" else " %d/%d" % [h.danh, HoSo.SO_DON] if h.buoc == "danh-moc" else ""
	chu(GHI[h.buoc] + dem, Vector2(16, 185), 17, Color("fff6d7"), -1, false, VUA)
	hop(Rect2(size.x - 446, 24, 366, 38), Color(.07, .08, .18, .62), 9)
	chu("Sức mạnh %d · Tiềm năng %d" % [h.sm, h.tn], Vector2(size.x - 450, 50), 18, Color("fff6d7"), 370, true)
	if man == "choi":
		tron("tieng", "sound" if san.am.bat else "mute", Color("f39a3e"), 1.15)
		for v in [["lai", "Làm lại"], ["diem", "Cộng điểm"]]:
			hop(nut[v[0]].o, Color(.1, .13, .27, .82) if not giu(v[0]) else Color(.24, .3, .5, .9), 9, 2, VANG)
			chu(v[1], nut[v[0]].o.position + Vector2(0, 23), 16, Color("fff6d7"), nut[v[0]].o.size.x, true)
	if man == "choi" and not thoai:
		var c: Vector2 = nut.can.c
		draw_circle(c, 80, Color(.09, .09, .18, .5), true, -1, true)
		draw_arc(c, 79, 0, TAU, 64, Color(.97, .85, .66, .7), 5, true)
		for v in [[38.0, VIEN], [36.0, VANG], [33.0, Color("c54916")], [30.0, Color("fc8b28")]]:
			draw_circle(c + can * 42, v[0], v[1], true, -1, true)
		tron("noi", "chat", Color("4fbf6d") if san.gan_ai() else Color("6b7a72"), 1.15, 0.0, san.gan_ai() == "")
		tron("nhay", "up", Color("3aa0ee"), 1.15)
		tron("ne", "dash", Color("3aa0ee"), 1.15, p.ne_cd if p.ne_cd > .3 else 0.0)
		tron("danh", "sword", Color("e23b34"), 1.3)
	if thoai:
		var o := Rect2(size.x / 2 - 480, size.y - 190, 960, 166)
		hop(o, Color(.09, .12, .25, .95), 18, 3, VANG)
		hop(Rect2(o.position + Vector2(24, -22), Vector2(230, 42)), Color("4fbf6d"), 12, 3, VANG)
		draw_string(CHU, o.position + Vector2(24, 6), thoai[0][0], HORIZONTAL_ALIGNMENT_CENTER, 230, 20, Color("102f2d"))
		draw_multiline_string(VUA, o.position + Vector2(34, 58), thoai[0][1], HORIZONTAL_ALIGNMENT_LEFT, 890, 23, 3, Color("fff6d7"))
		chu("Bấm để tiếp", o.position + Vector2(830, 146), 16, Color("ffdc85"), -1, false, VUA)
	if man == "diem":
		draw_rect(Rect2(Vector2.ZERO, size), Color(.04, .07, .17, .55))
		hop(Rect2(size.x / 2 - 310, 160, 620, 420), NEN, 22, 3, VANG)
		chu("Cộng điểm tiềm năng", Vector2(size.x / 2 - 310, 212), 28, Color("ffdc85"), 620, true)
		chu("Còn %d điểm" % h.tn, Vector2(size.x / 2 - 310, 256), 21, Color("fff6d7"), 620, true)
		_nut_chu("dong", "X")
		for i in 3:
			var k: String = HoSo.CONG[i]
			var y := 300 + i * 84
			chu("%s  %d" % [TEN_CHI_SO[k][0], h.chi_so()[k]], Vector2(size.x / 2 - 270, y + 26), 22)
			chu("%s: +%d" % [TEN_CHI_SO[k][1], Bang.du.chi_so[k].them], Vector2(size.x / 2 - 270, y + 52), 16, Color("c9d4f0"), -1, false, VUA)
			var du: bool = h.tn >= h.gia(k) and h.buoc in ["cong-diem", "xong"]
			_nut_chu("cong-" + k, "+  %d điểm" % h.gia(k), false, du, 18)
	if man == "hoi":
		draw_rect(Rect2(Vector2.ZERO, size), Color(.04, .07, .17, .6))
		hop(Rect2(size.x / 2 - 310, 250, 620, 250), NEN, 22, 3, VANG)
		chu("Tạo nhân vật mới?", Vector2(size.x / 2 - 310, 305), 28, Color("ffdc85"), 620, true)
		chu("Nhân vật %s sẽ bị thay khi bạn bấm Vào học." % h.ten, Vector2(size.x / 2 - 310, 350), 19, Color("fff6d7"), 620, true, VUA)
		_nut_chu("thoi", "Chơi tiếp")
		_nut_chu("lai-that", "Tạo mới", true)
