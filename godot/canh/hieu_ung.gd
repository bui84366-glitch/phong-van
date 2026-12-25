class_name HieuUng
extends Node2D
## Khói, tia đánh trúng, số sát thương và mọi vật đang bay. Chỉ vẽ, không ảnh hưởng luật.

const COT := 4
const HINH := 12
const O := 128.0
## Tên: [giây, lặp, neo]. Theo tai-nguyen/hieu-ung/manifest.js.
const LOAI := {
	"ket-an": [.4, false, Vector2(64, 64)], "phan-than": [.45, false, Vector2(64, 64)], "khoi-guc": [.64, false, Vector2(64, 64)], "dam": [.2, false, Vector2(64, 64)],
	"da": [.27, false, Vector2(64, 64)], "va-dap": [.32, false, Vector2(64, 64)], "vet-lao": [.26, false, Vector2(111, 64)], "bui": [.35, false, Vector2(64, 97)],
	"the-than": [.54, false, Vector2(64, 64)], "hoa-cau": [.48, true, Vector2(82, 64)], "hoa-vung": [.62, false, Vector2(64, 99)], "bao-lao": [.75, false, Vector2(10, 64)],
	"bao-nhay": [.85, false, Vector2(64, 64)], "bao-chem": [.6, false, Vector2(25, 66)], "bao-nem": [.6, false, Vector2(10, 64)], "go-vo": [.46, false, Vector2(64, 64)],
	"hoi": [.72, false, Vector2(64, 64)], "phong-vung": [.5, false, Vector2(64, 99)], "tt-chay": [.84, true, Vector2(64, 64)], "tt-choang": [1.08, true, Vector2(64, 64)], "tt-hat": [.36, true, Vector2(64, 64)],
}
const CHU := preload("res://chu/Bold.ttf")
const PHI_TIEU := preload("res://hinh/phi-tieu.png")

static var _bang := {}
var w: Tran
var _ds := []
var _so := []
var _t := 0.0

static func bang(ten: String) -> Texture2D:
	if not _bang.has(ten):
		_bang[ten] = load("res://hinh/hieu-ung/%s.png" % ten)
	return _bang[ten]

## them: to, lat, quay, theo (Node2D để bám), giay, mau.
func phat(ten: String, cho: Vector2, them := {}) -> void:
	_ds.append({ten = ten, cho = cho, t = 0.0, T = them.get("giay", LOAI[ten][0]), to = them.get("to", 1.0), lat = them.get("lat", false), quay = them.get("quay", 0.0), theo = them.get("theo"), mau = them.get("mau", Color.WHITE)})

func so(chu: String, cho: Vector2, mau := Color(1, .87, .32), co := 22) -> void:
	_so.append({chu = chu, cho = cho + Vector2(randf_range(-12, 12), 0), t = 0.0, mau = mau, co = co})

func xoa() -> void:
	_ds.clear()
	_so.clear()

func _process(giay: float) -> void:
	_t += giay
	for d in _ds:
		d.t += giay
	for s in _so:
		s.t += giay
	_ds = _ds.filter(func(d): return d.t < d.T and (d.theo == null or is_instance_valid(d.theo)))
	_so = _so.filter(func(s): return s.t < .9)
	queue_redraw()

func _hinh(ten: String, cho: Vector2, k: int, to := 1.0, lat := false, quay := 0.0, mau := Color.WHITE) -> void:
	draw_set_transform(cho, quay, Vector2(-to if lat else to, to))
	draw_texture_rect_region(bang(ten), Rect2(-LOAI[ten][2], Vector2(O, O)), Rect2(k % COT * O, k / COT * O, O, O), mau)

func _lap(ten: String) -> int:
	return int(_t / LOAI[ten][0] * HINH) % HINH

func _draw() -> void:
	if w:
		var toi := (Engine.get_physics_interpolation_fraction() - 1) * So.DT
		for k in w.d:
			var cho := Vector2(k.x + k.vx * toi, k.y + k.vy * toi)
			if k.get("id") == "cau-lua":
				_hinh("hoa-cau", cho, _lap("hoa-cau"), 1.0, k.vx < 0)
			else:
				draw_set_transform(cho, _t * 22 * signf(k.vx), Vector2.ONE * .42)
				draw_texture(PHI_TIEU, Vector2(-40, -40), Color.WHITE if k.ta else Color(1, .45, .4))
		for e in w.q:
			for h in e.hieu:
				if LOAI.has("tt-" + h) and e.hp > 0:
					_hinh("tt-" + h, Vector2(e.x, e.y - (270 if e.boss else 160)), _lap("tt-" + h), .55)
	for d in _ds:
		var goc: Vector2 = d.theo.position if d.theo else Vector2.ZERO
		_hinh(d.ten, goc + d.cho, mini(HINH - 1, int(d.t / d.T * HINH)), d.to, d.lat, d.quay, d.mau)
	draw_set_transform(Vector2.ZERO)
	for s in _so:
		var bat: float = 1 + .5 * maxf(0, 1 - s.t / .12)
		var co := int(s.co * bat)
		var rong := CHU.get_string_size(s.chu, HORIZONTAL_ALIGNMENT_LEFT, -1, co).x
		var cho: Vector2 = s.cho + Vector2(-rong / 2, -46 * (1 - pow(1 - s.t / .9, 3)))
		var mo := clampf((.9 - s.t) / .25, 0, 1)
		draw_string_outline(CHU, cho, s.chu, HORIZONTAL_ALIGNMENT_LEFT, -1, co, 7, Color(.25, .06, .04, mo))
		draw_string(CHU, cho, s.chu, HORIZONTAL_ALIGNMENT_LEFT, -1, co, Color(s.mau, mo))
