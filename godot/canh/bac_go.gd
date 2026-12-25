extends Node2D
## Hai sàn gỗ tập bên phải sân thử, giữa mộc nhân và trùm. Vẽ bằng mã, không dùng ảnh.
## Đặt ở (0, 0) của sân. BAC dùng chung với san_thu.gd làm chỗ đứng; mặt sàn nằm đúng ở y của bậc.
## Là bậc một chiều: nhảy từ dưới lên được, giữ Xuống thì rơi xuyên, người đi dưới nền không bị cản.

const DAT := 585.0
const BAC := [{a = 1360.0, b = 1620.0, y = 430.0}, {a = 1660.0, b = 1900.0, y = 290.0}]
const DAY := 18.0       ## bề dày mặt sàn nhìn từ trước
const LOT := 5.0        ## mặt trên nhìn hơi chếch, nằm phía trên y
const TAM := 26.0       ## bề rộng một tấm ván

const VIEN := Color("3b2415")
const GO := Color("b07a43")
const GO_SANG := Color("dba765")
const GO_MEP := Color("f6dba3")
const GO_TOI := Color("734a28")
const SAT := Color("505762")
const SAT_SANG := Color("959eac")
const DA := Color("8d8f94")
const DA_SANG := Color("b9bbc0")

static func _r(i: int, j: int) -> float:
	return fposmod(sin(i * 12.9898 + j * 78.233) * 43758.5453, 1.0)

func _draw() -> void:
	for b in BAC:
		_bong(b)
	for b in BAC:
		_khung(b)
		_san(b)

## Bóng đổ xuống nền dưới sàn.
func _bong(b: Dictionary) -> void:
	var tam := Vector2((b.a + b.b) * .5 + 12, DAT + 4)
	for lop in [[.58, 9.0, .15], [.4, 6.0, .16]]:
		var pts := PackedVector2Array()
		for k in 28:
			var g := TAU * k / 28
			pts.append(tam + Vector2(cos(g) * (b.b - b.a) * lop[0], sin(g) * lop[1]))
		draw_colored_polygon(pts, Color(.06, .03, .12, lop[2]))

## Chân chống: hai trụ, thanh ngang và hai thanh chéo đỡ dầm.
func _khung(b: Dictionary) -> void:
	var y0: float = b.y + DAY + 6
	var cao := DAT - y0
	var xs := [b.a + 22, b.b - 22]
	var cx: float = (b.a + b.b) * .5
	var ymid := DAT - cao * .6
	for k in 2:
		var dau := Vector2(xs[k], ymid)
		var cuoi := Vector2(cx + (-14.0 if k == 0 else 14.0), y0 + 2)
		draw_line(dau, cuoi, VIEN, 10.0)
		draw_line(dau, cuoi, GO_TOI, 6.0)
		draw_line(dau + Vector2(-1.5, 0), cuoi + Vector2(-1.5, 0), GO, 1.6)
	var ngang := Rect2(xs[0], ymid - 4, xs[1] - xs[0], 8)
	draw_rect(ngang, GO_TOI)
	draw_rect(Rect2(ngang.position, Vector2(ngang.size.x, 2.5)), GO)
	draw_rect(ngang, VIEN, false, 2.0)
	for x in xs:
		_tru(x, y0, DAT)
	# mảnh sắt nối thanh chéo ở giữa
	var nut := Rect2(cx - 11, y0 - 1, 22, 11)
	draw_rect(nut, SAT)
	draw_rect(Rect2(nut.position + Vector2(1, 1), Vector2(nut.size.x - 2, 2)), SAT_SANG)
	draw_rect(nut, VIEN, false, 1.6)
	for dx in [-6.0, 6.0]:
		draw_circle(Vector2(cx + dx, y0 + 6), 1.7, SAT_SANG)

func _tru(x: float, y0: float, y1: float) -> void:
	var r := Rect2(x - 8, y0, 16, y1 - y0)
	draw_rect(r, GO)
	draw_rect(Rect2(r.position.x, y0, 4, r.size.y), GO_SANG)
	draw_rect(Rect2(x + 3, y0, 5, r.size.y), GO_TOI)
	for k in int(r.size.y / 38):
		var yy := y0 + 16 + k * 38 + _r(int(x), k) * 12
		draw_line(Vector2(x - 2, yy), Vector2(x - 2, yy + 10), GO_TOI, 1.3)
	draw_rect(r, VIEN, false, 2.0)
	_dai(Rect2(x - 10, y0 + 8, 20, 8))
	_dai(Rect2(x - 10, y1 - 38, 20, 8))
	var da := Rect2(x - 14, y1 - 8, 28, 10)
	draw_rect(da, DA)
	draw_rect(Rect2(da.position, Vector2(da.size.x, 3)), DA_SANG)
	draw_rect(da, VIEN, false, 2.0)

## Đai sắt có hai đinh tán.
func _dai(r: Rect2) -> void:
	draw_rect(r, SAT)
	draw_rect(Rect2(r.position + Vector2(1, 1), Vector2(r.size.x - 2, 2)), SAT_SANG)
	draw_rect(r, VIEN, false, 1.6)
	var cy := r.position.y + r.size.y * .55
	draw_circle(Vector2(r.position.x + 4, cy), 1.6, SAT_SANG)
	draw_circle(Vector2(r.end.x - 4, cy), 1.6, SAT_SANG)

## Mặt sàn: ván ghép, mép sáng, đinh, dầm dưới và hai đai sắt hai đầu.
func _san(b: Dictionary) -> void:
	var x0: float = b.a - 6
	var rong: float = b.b - b.a + 12
	var y: float = b.y
	var seed_ := int(y)
	var n := roundi(rong / TAM)
	var pw := rong / n
	# dầm dưới
	var dam := Rect2(b.a + 4, y + DAY, b.b - b.a - 8, 7)
	draw_rect(dam, GO_TOI)
	draw_rect(dam, VIEN, false, 2.0)
	# mặt trên nhìn chếch
	draw_rect(Rect2(x0, y - LOT, rong, LOT), GO_SANG)
	draw_line(Vector2(x0 + 1, y - LOT + .8), Vector2(x0 + rong - 1, y - LOT + .8), GO_MEP, 1.6)
	# mặt trước từng tấm ván
	for k in n:
		var px := x0 + pw * k
		var s := _r(seed_, k)
		var mau := GO.lerp(GO_SANG if s > .5 else GO_TOI, .12 + s * .1)
		draw_rect(Rect2(px, y, pw, DAY), mau)
		draw_line(Vector2(px + 2, y + 1.5), Vector2(px + pw - 2, y + 1.5), GO_SANG, 1.6)
		draw_rect(Rect2(px, y + DAY - 4, pw, 4), GO_TOI)
		var vx := px + 4 + _r(seed_, k + 40) * (pw - 14)
		draw_line(Vector2(vx, y + 5), Vector2(vx + 6, y + 5), GO_TOI, 1.2)
		draw_line(Vector2(vx + 3, y + 10), Vector2(vx + 9, y + 10), GO_TOI, 1.0)
		draw_line(Vector2(px, y - LOT), Vector2(px, y + DAY), VIEN, 1.3)
		for ny in [y + 4.0, y + DAY - 6.0]:
			draw_circle(Vector2(px + 4, ny), 1.1, VIEN)
			draw_circle(Vector2(px + pw - 4, ny), 1.1, VIEN)
	draw_rect(Rect2(x0, y - LOT, rong, DAY + LOT), VIEN, false, 2.2)
	# hai đai sắt ôm đầu sàn
	for dx in [10.0, rong - 22.0]:
		var d := Rect2(x0 + dx, y - LOT - 1, 12, DAY + LOT + 5)
		draw_rect(d, SAT)
		draw_rect(Rect2(d.position + Vector2(1, 1), Vector2(2, d.size.y - 2)), SAT_SANG)
		draw_rect(d, VIEN, false, 1.8)
		for ry in [y + 1.0, y + DAY - 3.0]:
			draw_circle(Vector2(d.position.x + 6, ry), 1.7, SAT_SANG)
	# bóng đổ dưới dầm lên chân
	draw_rect(Rect2(b.a + 8, y + DAY + 7, b.b - b.a - 16, 12), Color(.1, .05, .12, .2))
