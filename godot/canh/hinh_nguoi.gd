class_name HinhNguoi
extends Sprite2D
## Vẽ người chơi và bản sao theo trạng thái của luật. Không quyết định gì về trận đấu.

enum Dang {DUNG, CHAY_A, CHAY_QUA, CHAY_B, NHAY, DAM, DA, NE, NEM, KET_AN, THIEN, DAU, VIET, CHAO, MUNG, GUC}
const CHAY := [Dang.CHAY_A, Dang.CHAY_QUA, Dang.CHAY_B, Dang.CHAY_QUA]
const CO := .4
const CAO_MOI := 129.0  ## cao hiển thị của tư thế sẵn sàng mới (px, ở tỉ lệ CO)

var co_bong := true     ## ảo ảnh không có bóng dưới chân
var dau := false        ## dấu nhỏ trên đầu người thật, chỉ người điều khiển thấy
var don := Dang.DAM
var don_t := 0.0        ## còn giữ dáng ra đòn bao lâu
var dau_t := 0.0
var bep := 0.0          ## dương là bẹp khi tiếp đất, âm là vươn khi bật nhảy
var quang := 0.0
var tho := 0.0
var san := {}
var _nen := Node2D.new()
var _tren := Node2D.new()
var _dat := 0.0
var _sp: Sprite2D       ## tư thế sẵn sàng mới của Hạ Phong, chỉ dùng trong sân phân thân

static func tao(hinh: Texture2D) -> HinhNguoi:
	var h := HinhNguoi.new()
	h.texture = hinh
	h.centered = false
	h.offset = Vector2(-192, -304)
	h.hframes = 4
	h.vframes = 4
	return h

func _ready() -> void:
	_nen.show_behind_parent = true
	_tren.z_index = 20
	_nen.draw.connect(_ve_bong)
	_tren.draw.connect(_ve_dau)
	_sp = Sprite2D.new()
	_sp.centered = false
	_sp.texture = Nhom.lay(Nhom.HA_PHONG_CHOI)
	_sp.scale = Vector2.ONE * (CAO_MOI / Nhom.O[Nhom.HA_PHONG_CHOI].size.y / CO)
	_sp.visible = false
	add_child(_nen)
	add_child(_sp)
	add_child(_tren)

func ra_don(dang: int, giay := .2) -> void:
	don = dang
	don_t = giay

func ve(n: DiChuyen.Nguoi, giay: float, ket_an := false, nap := false) -> void:
	position = Vector2(n.x, n.y)
	flip_h = n.h < 0
	don_t = maxf(0, don_t - giay)
	dau_t = maxf(0, dau_t - giay)
	bep = move_toward(bep, 0, giay * 7)
	quang += absf(n.vx) * giay
	tho += giay
	if dau_t:
		frame = Dang.DAU
	elif n.ne:
		frame = Dang.NE
	elif ket_an:
		frame = Dang.KET_AN
	elif don_t:
		frame = don
	elif not n.dat:
		frame = Dang.NHAY
	elif nap:
		frame = Dang.THIEN
	elif absf(n.vx) > 24:
		frame = CHAY[int(quang / 34) % 4]
	else:
		frame = Dang.DUNG
	_dung_moi()
	var nhun := bep + (sin(tho * 3.4) * .09 if frame == Dang.DUNG else 0.0)
	scale = Vector2(CO * (1 + .14 * nhun), CO * (1 - .14 * nhun))
	var b = DiChuyen.cham_bac(san, n.x, n.y - 1, n.y + 900) if san else null
	_dat = (b.y - n.y) / scale.y if b else 9999.0
	_nen.queue_redraw()
	_tren.queue_redraw()

## Dáng mới chỉ khi có san (sân phân thân, bóng và buổi học) và là thân nam.
## Thân nữ và các kiểu trong res://hinh/buoi-hoc/ giữ nguyên dáng riêng.
func _la_nam() -> bool:
	var d := texture.resource_path if texture else ""
	return not d.begins_with("res://hinh/buoi-hoc/")

func _dung_moi() -> void:
	if _sp == null:
		return
	var moi := not san.is_empty() and frame == Dang.DUNG and _la_nam()
	self_modulate.a = 0.0 if moi else 1.0
	_sp.visible = moi
	if not moi:
		return
	var c := Nhom.chan(Nhom.HA_PHONG_CHOI)
	var r: Rect2 = Nhom.O[Nhom.HA_PHONG_CHOI]
	_sp.flip_h = flip_h
	_sp.offset = Vector2(-(r.size.x - c.x) if flip_h else -c.x, -c.y)

func _ve_bong() -> void:
	if not co_bong or _dat > 2000:
		return
	var xa := clampf(1 - _dat / 900, .35, 1)
	_nen.draw_set_transform(Vector2(0, _dat + 2), 0, Vector2(xa, .2 * xa))
	_nen.draw_circle(Vector2.ZERO, 100, Color(.06, .04, .1, .3 * xa))

func _ve_dau() -> void:
	if not dau:
		return
	var y := -322 + sin(tho * 6) * 8
	for v in [[46.0, Color(.05, .1, .2)], [33.0, Color(.35, 1, .95)]]:
		var r: float = v[0]
		_tren.draw_colored_polygon([Vector2(-r, y - r * .9), Vector2(0, y - r * .35), Vector2(r, y - r * .9), Vector2(0, y + r * .55)], v[1])
