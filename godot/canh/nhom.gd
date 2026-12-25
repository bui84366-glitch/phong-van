class_name Nhom
extends RefCounted
## Năm người hộ tống vẽ chung một ảnh: bốn bạn (0..3) và Hạ Phong (4).
## O: vùng nguyên pixel của từng người, có lề trong suốt. TAM: x chân tính từ mép trái ô.
## Chân sát đáy ô. Ảnh do cong-cu/tach_nam_nguoi.py xếp lại từ nam-nguoi-03.png trong tai-nguyen/ve-lai/ban-cung-lop.

const HINH := preload("res://mau/nam-nguoi.png")
const HA_PHONG := 4
const O := [
	Rect2(0, 0, 280, 256),
	Rect2(280, 0, 280, 256),
	Rect2(560, 0, 280, 256),
	Rect2(840, 0, 280, 256),
	Rect2(1120, 0, 280, 256),
]
const TAM := [140.0, 140.0, 140.0, 140.0, 140.0]

static var _kq := {}


## Trích người i thành texture trong suốt. Dùng lại kết quả, không cấp phát lại.
static func lay(i: int) -> AtlasTexture:
	i = clampi(i, 0, O.size() - 1)
	if _kq.has(i):
		return _kq[i]
	var t := AtlasTexture.new()
	t.atlas = HINH
	t.region = O[i]
	t.filter_clip = true
	_kq[i] = t
	return t


## Điểm giữa hai chân trong texture của lay(i): (TAM[i], đáy ô).
static func chan(i: int) -> Vector2:
	i = clampi(i, 0, O.size() - 1)
	var r: Rect2 = O[i]
	return Vector2(TAM[i], r.size.y)
