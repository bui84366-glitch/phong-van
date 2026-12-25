@tool
class_name HinhQuai
extends Node2D
## Vẽ một con quái theo trạng thái của luật. Đặt sẵn trong cảnh, kéo tới đâu thì quái đứng ở đó.

const LOAI := {
	"moc": {ten = "Mộc nhân", kieu = "dung", co = .41, hp = 6000, ma = "moc-nhan", lanh = true},
	"cao": {ten = "Cáo Lửa", kieu = "vo", co = .38, hp = 1400},
	"bong": {ten = "Kẻ Áo Choàng", kieu = "lao", co = .46, hp = 1800},
	"quy": {ten = "Tướng Giáp Đỏ", kieu = "boss", co = .76, hp = 24000, ma = "hac-van", boss = true},
	"ma": {ten = "Ma Trơi", kieu = "bay", co = .38, hp = 1200},
}
const CAO_HINH := {"moc": 276.0, "cao": 232.0, "bong": 233.0, "quy": 257.0, "ma": 249.0}
@export_enum("moc", "cao", "bong", "quy", "ma") var loai := "moc":
	set(v):
		loai = v
		if is_node_ready(): _dung()

var than: Sprite2D
var ti := 1.0
var cao_dat := 0.0     ## chân cách mặt đất bao nhiêu, để vẽ bóng
var chon := false
var dau_t := 0.0
var lac := 0.0
var bao_t := 0.0
var t := 0.0

func _ready() -> void:
	_dung()

func _dung() -> void:
	if not than:
		than = Sprite2D.new()
		than.centered = false
		than.offset = Vector2(-192, -304)
		add_child(than)
	var l: Dictionary = LOAI[loai]
	than.texture = load("res://hinh/quai/%s.png" % loai)
	than.scale = Vector2.ONE * l.co

func cao() -> float:
	return CAO_HINH[loai] * LOAI[loai].co

func trung_don(tu_trai: bool, manh := false) -> void:
	dau_t = .22
	lac = (1.0 if tu_trai else -1.0) * (1.6 if manh else 1.0)

func ve(e: Tran.QuaiTran, giay: float, dang_chon: bool) -> void:
	t += giay
	position = Vector2(e.x, e.y)
	cao_dat = maxf(0, e.y0 - e.y)
	visible = e.hp > 0
	ti = e.ti
	chon = dang_chon
	dau_t = maxf(0, dau_t - giay)
	lac = move_toward(lac, 0, giay * 6)
	bao_t = .001 if e.tt == "bao" else 0.0
	var l: Dictionary = LOAI[loai]
	# Mỗi quái mới có một hình, nên cử động bằng nghiêng, nhún và chồm người
	var huong := 1.0 if e.h > 0 else -1.0
	var nghieng := lac * .13
	var nhun := sin(t * 3.0) * .02 if loai != "moc" else 0.0
	than.position = Vector2(sin(t * 60) * 2 if bao_t else 0.0, 0)
	if loai != "moc":
		than.flip_h = e.h > 0
		if e.tt == "bao":
			nghieng -= huong * .14
			nhun = -.09
		elif e.tt == "danh":
			nghieng += huong * .2
			nhun = .07
		elif e.tt == "choang":
			nghieng += sin(t * 9) * .08
		elif loai == "ma":
			than.position.y = sin(t * 4) * 6
		elif absf(e.vx) > 8:
			nghieng += sin(t * 13) * .05
			than.position.y = -absf(sin(t * 13)) * 7
	than.rotation = nghieng
	than.scale = Vector2(l.co * (1 - nhun), l.co * (1 + nhun))
	than.modulate = Color(1.7, 1.7, 1.7) if dau_t > .16 else Color(1.35, .8, .75) if bao_t else Color(1, 1, 1, .0 if e.chui else .35 if e.mo else 1.0)
	queue_redraw()

func _draw() -> void:
	draw_set_transform(Vector2(0, cao_dat), 0, Vector2(1, .2))
	draw_circle(Vector2.ZERO, 44, Color(0, 0, 0, .28))
	draw_set_transform(Vector2.ZERO)
	if Engine.is_editor_hint() or loai == "quy": return
	if ti < 1 or chon:
		var y := -cao() - 8
		draw_rect(Rect2(-43, y, 86, 11), Color(.13, .07, .1))
		draw_rect(Rect2(-41, y + 2, 82 * ti, 7), Color(.9, .2, .18))
		if chon:
			var m := y - 8 + sin(t * 6) * 3
			draw_colored_polygon([Vector2(-11, m - 12), Vector2(11, m - 12), Vector2(0, m)], Color(1, .87, .3))
