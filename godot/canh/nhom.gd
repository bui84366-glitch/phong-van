class_name Nhom
extends RefCounted
## Năm người hộ tống vẽ chung một ảnh: bốn bạn (0..3) và Hạ Phong (4).
## O: vùng nguyên pixel của từng người, có lề trong suốt. TAM: x chân tính từ mép trái ô.
## Chân sát đáy ô. Ảnh do cong-cu/ve_dang_rieng.py vẽ.

const HINH := preload("res://mau/nam-nguoi.png")
const HA_PHONG := 4
const HA_PHONG_CHOI := 5   ## khăn ngắn, khớp các dáng chạy và đánh
const O := [
	Rect2(0, 0, 380, 300),
	Rect2(380, 0, 380, 300),
	Rect2(760, 0, 380, 300),
	Rect2(1140, 0, 380, 300),
	Rect2(1520, 0, 380, 300),
	Rect2(1900, 0, 380, 300),
]
const TAM := [190.0, 190.0, 190.0, 190.0, 190.0, 190.0]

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
