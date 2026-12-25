class_name Hud
extends Control
## Khung, nút và cần gạt trên màn hình. Nhận chạm và chuột, chép ý người chơi vào san.nhan. Không quyết định luật.

const CHU := preload("res://chu/Bold.ttf")
const VUA := preload("res://chu/Medium.ttf")
const VIEN := Color("2b1925")
const NAU := Color("7a3b22")
const VANG := Color("ffda86")
const VIEC := [["ao", "Bấm ô 1: gọi Phân Thân"], ["bong", "Bấm ô 2: gọi Phân Thân Bóng"], ["chung", "Bóng còn sống, bấm ô 2 lần nữa"],
	["lao", "Gọi đòn chung rồi bấm Đánh để lao theo"], ["doi", "Quái sắp đánh trúng thì bấm Né"], ["trum", "Hạ Tướng Giáp Đỏ ở cuối sân"]]
const CACH := ["A D hoặc cần gạt: chạy.  Phím cách: nhảy", "J hoặc nút kiếm: đánh, giữ để đánh liên tục", "K: né. Có bóng thì né thành đổi chỗ", "1 đến 5: thuật.  H: ăn cơm nắm.  S: ngồi nạp chakra khi đứng yên",
	"Bấm vào quái để chọn. Bấm xuống đất để chạy tới", "Tab: đổi mục tiêu.  C: đổi cấp.  R: chơi lại"]

var san: Node2D
var nut := {}          ## tên -> {c, r} hoặc {o: Rect2}
var ngon := {}         ## ngón đang chạm -> tên nút
var can := Vector2.ZERO
var xong := {}         ## việc đã thử
var tin := ""
var tin_t := 0.0
var giup := false
var _hinh := {}
var _hop := StyleBoxFlat.new()

func _ready() -> void:
	for t in ["clone", "portrait", "wood", "fire", "wind", "star", "sword", "up", "dash", "auto", "onigiri", "sound", "mute", "shop", "coin", "gem", "chat", "close"]:
		_hinh[t] = load("res://hinh/nut/%s.png" % t)
	resized.connect(xep)
	xep()

## Bám mép màn hình, để máy dài hay vuông đều bấm được.
func xep() -> void:
	var s := size
	nut = {can = {c = Vector2(125, s.y - 109), r = 80.0}, danh = {c = Vector2(s.x - 75, s.y - 88), r = 63.0}, nhay = {c = Vector2(s.x - 142, s.y - 165), r = 37.0},
		ne = {c = Vector2(s.x - 62, s.y - 200), r = 37.0}, com = {c = Vector2(s.x - 190, s.y - 57), r = 39.0},
		giup = {c = Vector2(s.x - 42, 42), r = 28.0}, tieng = {c = Vector2(s.x - 110, 42), r = 28.0}, tiem = {c = Vector2(s.x - 178, 42), r = 28.0},
		lai = {o = Rect2(s.x - 122, 84, 110, 34)}, cap = {o = Rect2(s.x - 268, 84, 138, 34)}, hoi = {o = Rect2(s.x - 440, 84, 164, 34)}}
	for i in 5:
		nut["o%d" % i] = {o = Rect2(s.x / 2 - 191 + i * 80, s.y - 92, 63, 63)}

func bao(chu: String) -> void:
	tin = chu
	tin_t = 2.6

func lam(ten: String) -> void:
	if not xong.has(ten):
		xong[ten] = true
		bao("Xong %d trong %d việc" % [xong.size(), VIEC.size()])

func tim(cho: Vector2) -> String:
	for t in nut:
		var n: Dictionary = nut[t]
		if n.has("o") and n.o.grow(6).has_point(cho) or n.has("c") and cho.distance_to(n.c) <= n.r + (26 if t == "can" else 6):
			return t
	return ""

func giu(ten: String) -> bool:
	return ten in ngon.values()

func _unhandled_input(ev: InputEvent) -> void:
	if ev is InputEventScreenTouch:
		var cho := make_input_local(ev).position as Vector2
		if not ev.pressed:
			if ngon.get(ev.index) == "can":
				can = Vector2.ZERO
			ngon.erase(ev.index)
			return
		if giup:
			giup = false
			return
		var t := tim(cho)
		ngon[ev.index] = t
		if t == "":
			san.cham(ev.position)
		elif t == "can":
			_keo(cho)
		else:
			_bam(t)
	elif ev is InputEventScreenDrag and ngon.get(ev.index) == "can":
		_keo(make_input_local(ev).position)

func _keo(cho: Vector2) -> void:
	can = ((cho - nut.can.c) / 62.0).limit_length(1)

func _bam(t: String) -> void:
	match t:
		"danh", "nhay", "ne", "com": san.nhan[t] = true
		"giup": giup = true
		"tieng": san.tieng.bat = not san.tieng.bat
		"tiem": bao("Cửa hàng chưa mở ở bản chơi thử")
		"lai": san.choi_lai()
		"cap": san.doi_cap()
		"hoi":
			san.khong_cho = not san.khong_cho
			bao("Thuật dùng liên tục, để thử cho nhanh" if san.khong_cho else "Thuật phải chờ hồi như thật")
		_: san.nhan.o = int(t[1])

func _process(giay: float) -> void:
	tin_t = maxf(0, tin_t - giay)
	queue_redraw()

# ---- Vẽ
func hop(o: Rect2, nen: Color, goc := 8, vien := 0, mau_vien := VIEN) -> void:
	_hop.bg_color = nen
	_hop.set_corner_radius_all(goc)
	_hop.set_border_width_all(vien)
	_hop.border_color = mau_vien
	draw_style_box(_hop, o)

func chu(t: String, cho: Vector2, co := 18, mau := Color("fff6d7"), rong := -1.0, giua := false, kieu: Font = CHU) -> void:
	var g := HORIZONTAL_ALIGNMENT_CENTER if giua else HORIZONTAL_ALIGNMENT_LEFT
	draw_string_outline(kieu, cho, t, g, rong, co, 6, Color("17101f"))
	draw_string(kieu, cho, t, g, rong, co, mau)

func thanh(o: Rect2, ti: float, mau: Color) -> void:
	hop(o.grow(3), VIEN, 20)
	hop(o, Color("3b1421"), 18, 3, VANG)
	var trong := o.grow(-4)
	if ti > 0:
		trong.size.x = maxf(trong.size.y, trong.size.x * ti)
		hop(trong, mau, 14)
		hop(Rect2(trong.position + Vector2(6, 2), Vector2(maxf(2, trong.size.x - 12), 4)), mau.lightened(.55), 3)

func tron(ten: String, hinh: String, mau: Color, ti_hinh := 1.1, cho := 0.0, tat := false) -> void:
	var n: Dictionary = nut[ten]
	var c: Vector2 = n.c + Vector2(0, 3 if giu(ten) else 0)
	draw_circle(n.c + Vector2(0, 5), n.r + 2, Color(.1, .06, .12, .55), true, -1, true)
	for v in [[2.0, VIEN], [-1.0, NAU], [-3.5, VANG], [-6.0, mau.darkened(.35)]]:
		draw_circle(c, n.r + v[0], v[1], true, -1, true)
	draw_circle(c - Vector2(0, n.r * .07), n.r * .84 - 2, mau.lightened(.18 if giu(ten) else 0.0), true, -1, true)
	draw_circle(c - Vector2(0, n.r * .22), n.r * .62, Color(1, 1, 1, .13), true, -1, true)
	var s: float = n.r * ti_hinh
	draw_texture_rect(_hinh[hinh], Rect2(c - Vector2(s, s) / 2, Vector2(s, s)), false, Color(1, 1, 1, .45) if tat else Color.WHITE)
	if cho > 0:
		draw_circle(c, n.r - 4, Color(.04, .07, .17, .72), true, -1, true)
		chu("%d" % ceili(cho), c + Vector2(-30, 9), 26, Color.WHITE, 60, true)

func _draw() -> void:
	if not san or not san.w: return
	var p: Tran.NguoiChoi = san.w.p
	var bong: Array = san.w.c.filter(func(m): return m.that)
	# Máu, chakra và bảng tên
	thanh(Rect2(150, 13, 236, 27), float(p.hp) / p.hp_max, Color("e8313a"))
	thanh(Rect2(150, 47, 204, 24), p.ck / p.ck_max, Color("2f9cf0"))
	hop(Rect2(8, 8, 160, 68), VIEN, 14)
	hop(Rect2(10, 10, 156, 64), Color("4fbf6d"), 13, 3, VANG)
	hop(Rect2(15, 14, 146, 24), Color("a9ec94"), 9)
	draw_string(CHU, Vector2(10, 37), "Hạ Phong", HORIZONTAL_ALIGNMENT_CENTER, 156, 20, Color("102f2d"))
	draw_string(CHU, Vector2(10, 62), "Cấp %d" % san.cap, HORIZONTAL_ALIGNMENT_CENTER, 156, 18, Color("102f2d"))
	chu("%d" % maxi(0, p.hp), Vector2(170, 34), 16, Color.WHITE, 205, true)
	chu("%d" % p.ck, Vector2(170, 66), 15, Color.WHITE, 175, true)
	# Nơi đang đứng và việc cần thử
	hop(Rect2(-8, 90, 222, 38), Color(.07, .08, .18, .62), 7)
	chu("Sân học viện", Vector2(22, 117), 20)
	hop(Rect2(-8, 135, 378, 62), Color(.07, .08, .18, .62), 7)
	var con := VIEC.filter(func(v): return not xong.has(v[0]))
	chu("Thử phân thân · %d/%d" % [xong.size(), VIEC.size()], Vector2(16, 159), 18, Color("ffdb69"))
	chu(con[0][1] if con else "Đã thử đủ. Bấm Chơi lại để đánh tiếp", Vector2(16, 185), 17, Color("fff6d7"), -1, false, VUA)
	# Góc phải trên
	draw_texture_rect(_hinh.coin, Rect2(size.x - 412, 25, 34, 34), false)
	chu("0", Vector2(size.x - 374, 50), 20)
	draw_texture_rect(_hinh.gem, Rect2(size.x - 326, 25, 34, 34), false)
	chu("0", Vector2(size.x - 288, 50), 20)
	tron("tiem", "shop", Color("f39a3e"), 1.25)
	tron("tieng", "sound" if san.tieng.bat else "mute", Color("f39a3e"), 1.15)
	tron("giup", "chat", Color("f39a3e"), 1.15)
	for v in [["lai", "Chơi lại"], ["cap", "Cấp %d: %d bóng" % [san.cap, san.cap + 1]], ["hoi", "Chờ hồi: %s" % ("Tắt" if san.khong_cho else "Bật")]]:
		hop(nut[v[0]].o, Color(.1, .13, .27, .82) if not giu(v[0]) else Color(.24, .3, .5, .9), 9, 2, VANG)
		chu(v[1], nut[v[0]].o.position + Vector2(0, 23), 16, Color("fff6d7"), nut[v[0]].o.size.x, true)
	# Cần gạt
	var c: Vector2 = nut.can.c
	draw_circle(c, 80, Color(.09, .09, .18, .5), true, -1, true)
	draw_arc(c, 79, 0, TAU, 64, Color(.97, .85, .66, .7), 5, true)
	var g := c + can * 42
	for v in [[38.0, VIEN], [36.0, VANG], [33.0, Color("c54916")], [30.0, Color("fc8b28")]]:
		draw_circle(g, v[0], v[1], true, -1, true)
	draw_circle(g - Vector2(0, 7), 21, Color(1, .88, .63, .5), true, -1, true)
	# Năm ô thuật
	var hinh := {"phan-than": "clone", "phan-than-bong": "portrait", "the-than": "wood", "cau-lua": "fire", "loc-la": "wind"}
	for i in 5:
		var id: String = p.o[i]
		var o: Rect2 = nut["o%d" % i].o
		var goi_lai := id == "phan-than-bong" and not bong.is_empty()
		if giu("o%d" % i): o.position.y += 3
		hop(Rect2(o.position + Vector2(-2, 2), o.size + Vector2(4, 4)), VIEN, 12)
		hop(o, NAU, 11)
		hop(o.grow(-2), Color("ff9d3c") if goi_lai else Color("2f7fd6"), 9, 3, VANG)
		hop(Rect2(o.position + Vector2(6, 6), Vector2(o.size.x - 12, 22)), Color(1, 1, 1, .2), 7)
		var thieu: bool = not goi_lai and p.ck < san.gia(id)
		draw_texture_rect(_hinh["star" if goi_lai else hinh[id]], o.grow(-8), false, Color(1, 1, 1, .4) if thieu else Color.WHITE)
		var cho: float = p.hoi.get(id, 0.0)
		if cho > 0 and not goi_lai:
			hop(o.grow(-3), Color(.04, .07, .17, .74), 8)
			chu("%d" % ceili(cho), o.position + Vector2(0, 41), 26, Color.WHITE, 63, true)
		chu(str(i + 1), o.position + Vector2(5, 60), 13, Color("ffe9b8"))
		if goi_lai:      # còn bao nhiêu bóng, còn bao lâu
			chu("%d bóng · %d" % [bong.size(), ceili(bong[0].song)], o.position + Vector2(-20, -9), 16, Color("ffe36b"), 103, true)
	tron("com", "onigiri", Color("f39a3e"), 1.05, p.com_cd, p.com < 1)
	chu(str(p.com), nut.com.c + Vector2(-20, 33), 17, Color.WHITE, 40, true)
	tron("nhay", "up", Color("3aa0ee"), 1.15)
	tron("ne", "auto" if bong else "dash", Color("ff9d3c") if bong else Color("3aa0ee"), 1.15, p.ne_cd if p.ne_cd > .3 else 0.0)
	tron("danh", "sword", Color("e23b34"), 1.3)
	if tin_t:
		var rong := CHU.get_string_size(tin, HORIZONTAL_ALIGNMENT_LEFT, -1, 22).x + 44
		hop(Rect2(size.x / 2 - rong / 2, 142, rong, 44), Color(.07, .09, .16, .86 * minf(1, tin_t * 3)), 15)
		draw_string(CHU, Vector2(size.x / 2 - rong / 2, 171), tin, HORIZONTAL_ALIGNMENT_CENTER, rong, 22, Color(1, .87, .52, minf(1, tin_t * 3)))
	if giup:
		draw_rect(Rect2(Vector2.ZERO, size), Color(.04, .07, .17, .72))
		var k := Rect2(size.x / 2 - 340, 170, 680, 380)
		hop(k, Color("1c2743"), 22, 3, VANG)
		chu("Cách chơi", k.position + Vector2(0, 56), 32, Color("ffdc85"), 680, true)
		for i in CACH.size():
			chu(CACH[i], k.position + Vector2(36, 108 + i * 40), 19, Color("fff6d7"), -1, false, VUA)
		chu("Bấm vào đâu cũng được để đóng", k.position + Vector2(0, 358), 17, Color("ffdc85"), 680, true, VUA)
