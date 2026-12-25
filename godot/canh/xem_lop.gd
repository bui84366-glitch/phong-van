extends Node2D
## Cảnh xem độc lập: 4 bạn + Hạ Phong để duyệt hình. Không đụng sân chính.
## Chạy: godot --path godot res://canh/xem_lop.tscn
## Mở thẳng chế độ: thêm "-- --che-do=2" (0 Trong sân, 1 Nhìn gần, 2 Ảnh hộ tống).
## Biến kiểm thử: che_do (0..2), k_gan (0..1), a_anh (0..1), nut_hover (-1..2).
## Hàm: dat_che_do(i, ngay := false), vi_tri_chan(i) -> Vector2, vung_nut(i) -> Rect2.

const MAN := Vector2(1366, 768)
const Y_SAN := 585.0
const CAO_BAN := 112.0
const ZOOM := 2.2
const TUONG_BAN := 77.0
const CAO_ANH_BAN := 652.0
const CHAN_X := [285.0, 731.0, 1200.0, 1712.0]
const CAT_X := [0.0, 480.0, 960.0, 1390.0, 1920.0]
const HP_O := Rect2(0, 0, 384, 320)
const HP_CHAN := Vector2(192, 304)
const HP_TL := 0.4
const SO_LECH := [0.0, -12.0, 8.0, -10.0, 5.0]
const Y_GAN := 580.0
const BANG_Y := 684.0
const NUT_W := 200.0
const NUT_H := 44.0
const NUT_Y := 704.0
const NHAN := ["1 · Trong sân", "2 · Nhìn gần", "3 · Ảnh hộ tống"]
const CHU_THICH := [
	"Bốn bạn cùng Hạ Phong đứng trong sân học viện.",
	"Cận cảnh cả nhóm, bố cục theo ảnh bìa.",
	"Tranh tham khảo · Năm người hộ tống trong rừng trúc.",
]

var che_do: int = 0
var k_gan: float = 0.0
var a_anh: float = 0.0
var nut_hover: int = -1

var _nen: Texture2D
var _ban: Texture2D
var _hv: Texture2D
var _anh: Texture2D
var _dam: Font
var _vua: Font


func _ready() -> void:
	_nen = _tai("res://hinh/nen-hoc-vien.png")
	_ban = _tai("res://mau/bon-ban.png")
	_hv = _tai("res://hinh/hoc-vien.png")
	_anh = _tai("res://mau/ho-tong.png")
	_dam = _tai("res://chu/Bold.ttf")
	_vua = _tai("res://chu/Medium.ttf")
	for a in OS.get_cmdline_user_args():
		if a.begins_with("--che-do="):
			dat_che_do(int(a.get_slice("=", 1)), true)
	queue_redraw()


func _tai(duong: String) -> Resource:
	if ResourceLoader.exists(duong):
		return load(duong)
	return null


func dat_che_do(i: int, ngay: bool = false) -> void:
	che_do = clampi(i, 0, 2)
	if ngay:
		k_gan = 1.0 if che_do == 1 else 0.0
		a_anh = 1.0 if che_do == 2 else 0.0
	queue_redraw()


func vung_nut(i: int) -> Rect2:
	var tong := NUT_W * 3.0 + 16.0 * 2.0
	return Rect2((MAN.x - tong) * 0.5 + i * (NUT_W + 16.0), NUT_Y, NUT_W, NUT_H)


## Vị trí chân học viên i (0..3 là bốn bạn, 4 là Hạ Phong) ở trạng thái k_gan hiện tại.
func vi_tri_chan(i: int) -> Vector2:
	var xs := MAN.x * 0.5 + (i - 2) * 135.0
	var xg := MAN.x * 0.5 + (i - 2) * 240.0
	return Vector2(lerpf(xs, xg, k_gan), lerpf(Y_SAN, Y_GAN + SO_LECH[i], k_gan))


func _process(dt: float) -> void:
	var dich_k := 1.0 if che_do == 1 else 0.0
	var dich_a := 1.0 if che_do == 2 else 0.0
	if not is_equal_approx(k_gan, dich_k) or not is_equal_approx(a_anh, dich_a):
		k_gan = move_toward(k_gan, dich_k, dt * 4.0)
		a_anh = move_toward(a_anh, dich_a, dt * 5.0)
		queue_redraw()


func _unhandled_input(e: InputEvent) -> void:
	if e is InputEventKey and e.pressed and not e.echo:
		match e.keycode:
			KEY_1, KEY_KP_1: dat_che_do(0)
			KEY_2, KEY_KP_2: dat_che_do(1)
			KEY_3, KEY_KP_3: dat_che_do(2)
			KEY_LEFT: dat_che_do((che_do + 2) % 3)
			KEY_RIGHT: dat_che_do((che_do + 1) % 3)
	elif e is InputEventMouseMotion:
		var h := _nut_tai(e.position)
		if h != nut_hover:
			nut_hover = h
			queue_redraw()
	elif e is InputEventMouseButton and e.pressed and e.button_index == MOUSE_BUTTON_LEFT:
		var h := _nut_tai(e.position)
		if h >= 0:
			dat_che_do(h)


func _nut_tai(p: Vector2) -> int:
	for i in 3:
		if vung_nut(i).has_point(p):
			return i
	return -1


func _draw() -> void:
	draw_rect(Rect2(Vector2.ZERO, MAN), Color(0.05, 0.07, 0.11))
	if a_anh < 1.0:
		_ve_san()
	if a_anh > 0.0:
		_ve_anh(a_anh)
	_ve_bang()
	_ve_tieu_de()


func _ve_san() -> void:
	if _nen:
		draw_texture_rect(_nen, Rect2(Vector2.ZERO, MAN), false)
	var z := lerpf(1.0, ZOOM, k_gan)
	var thu_tu := [0, 1, 2, 3, 4]
	thu_tu.sort_custom(func(a, b): return vi_tri_chan(a).y < vi_tri_chan(b).y)
	var mo := 1.0 - a_anh
	for i in thu_tu:
		_ve_nguoi(i, z, mo)


func _ve_nguoi(i: int, z: float, mo: float) -> void:
	var chan := vi_tri_chan(i)
	var tl: float
	var rong_bong: float
	if i < 4:
		tl = CAO_BAN / CAO_ANH_BAN * z
		rong_bong = 36.0 * z
	else:
		tl = HP_TL * z
		rong_bong = 34.0 * z
	# bóng bầu dục dưới chân
	var pts := PackedVector2Array()
	for j in 24:
		var g := TAU * j / 24.0
		pts.append(chan + Vector2(cos(g) * rong_bong, sin(g) * rong_bong * 0.22))
	draw_colored_polygon(pts, Color(0, 0, 0, 0.30 * mo))
	var mau := Color(1, 1, 1, mo)
	if i < 4:
		if _ban == null:
			return
		var x0: float = CAT_X[i]
		var rong: float = CAT_X[i + 1] - x0
		var nguon := Rect2(x0, TUONG_BAN, rong, CAO_ANH_BAN)
		var neo := Vector2(CHAN_X[i] - x0, CAO_ANH_BAN)
		draw_texture_rect_region(_ban, Rect2(chan - neo * tl, nguon.size * tl), nguon, mau)
	else:
		if _hv == null:
			return
		draw_texture_rect_region(_hv, Rect2(chan - HP_CHAN * tl, HP_O.size * tl), HP_O, mau)


func _ve_anh(a: float) -> void:
	draw_rect(Rect2(0, 0, MAN.x, BANG_Y), Color(0.04, 0.05, 0.08, a))
	if _anh == null:
		return
	var kt := _anh.get_size()
	var s := minf(MAN.x / kt.x, BANG_Y / kt.y)
	var rc := Rect2((MAN - kt * s) * 0.5, kt * s)
	rc.position.y = (BANG_Y - kt.y * s) * 0.5
	draw_texture_rect(_anh, rc, false, Color(1, 1, 1, a))


func _ve_bang() -> void:
	draw_rect(Rect2(0, BANG_Y, MAN.x, MAN.y - BANG_Y), Color(0.07, 0.08, 0.11, 0.94))
	draw_rect(Rect2(0, BANG_Y, MAN.x, 2), Color(0.30, 0.36, 0.48, 0.8))
	for i in 3:
		var r := vung_nut(i)
		var chon := i == che_do
		var sb := StyleBoxFlat.new()
		sb.set_corner_radius_all(10)
		sb.set_border_width_all(2)
		if chon:
			sb.bg_color = Color(0.97, 0.77, 0.33)
			sb.border_color = Color(0.40, 0.25, 0.08)
		else:
			sb.bg_color = Color(0.13, 0.19, 0.32) if i != nut_hover else Color(0.19, 0.27, 0.44)
			sb.border_color = Color(0.38, 0.48, 0.66)
		draw_style_box(sb, r)
		var mau := Color(0.17, 0.10, 0.03) if chon else Color.WHITE
		if _dam:
			var cao := _dam.get_height(18)
			var dong := Vector2(r.position.x, r.position.y + (r.size.y + cao) * 0.5 - _dam.get_descent(18))
			draw_string(_dam, dong, NHAN[i], HORIZONTAL_ALIGNMENT_CENTER, r.size.x, 18, mau)


func _ve_tieu_de() -> void:
	var sb := StyleBoxFlat.new()
	sb.bg_color = Color(0.06, 0.09, 0.16, 0.78)
	sb.set_corner_radius_all(10)
	sb.set_border_width_all(1)
	sb.border_color = Color(0.38, 0.48, 0.66, 0.7)
	draw_style_box(sb, Rect2(16, 14, 560, 62))
	if _dam:
		draw_string(_dam, Vector2(30, 40), "Phong Vân · Nhóm học viên", HORIZONTAL_ALIGNMENT_LEFT, -1, 17, Color(1, 0.93, 0.74))
	if _vua:
		draw_string(_vua, Vector2(30, 64), CHU_THICH[che_do], HORIZONTAL_ALIGNMENT_LEFT, 530, 14, Color(0.86, 0.9, 0.97))
