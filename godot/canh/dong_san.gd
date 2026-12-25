extends Node
## Đóng sân êm khi người chơi bấm nút X. Gắn làm con của nút gốc sân (san_thu), không cần thuộc tính nào.
## Luồng: tắt tự thoát, ngừng xử lý sân, tháo nút âm khỏi cây (am tự dừng trong _exit_tree),
## chờ CHO giây bằng bộ hẹn (không chặn máy âm thanh), giải phóng nút âm rồi mới thoát.
signal se_thoat(giay_cho: float)   ## phát ngay trước khi gọi quit, bài kiểm dùng để đo

const CHO := 0.35

@export var san: Node            ## bỏ trống thì lấy nút cha
var dang_dong := false
var ma_thoat := 0                ## bài kiểm đặt 1 khi thấy lỗi, quit dùng mã này
var _gio_dong := 0

func _ready() -> void:
	if san == null:
		san = get_parent()
	get_tree().auto_accept_quit = false

func _exit_tree() -> void:
	# Chỉ trả lại mặc định khi bị gỡ ngoài luồng đóng, để bài kiểm khác mở sân không bị ảnh hưởng.
	if not dang_dong and get_tree() != null:
		get_tree().auto_accept_quit = true

func _notification(what: int) -> void:
	if what == NOTIFICATION_WM_CLOSE_REQUEST:
		dong()

func dong() -> void:
	if dang_dong:
		return
	dang_dong = true
	_gio_dong = Time.get_ticks_msec()
	var am = null
	if san != null:
		san.set_process(false)
		san.set_physics_process(false)
		san.set_process_input(false)
		san.set_process_unhandled_input(false)
		san.set_process_unhandled_key_input(false)
		am = san.get("am")
	get_viewport().set_disable_input(true)
	if am is Node:
		if am.has_method("dat_bat"):
			am.dat_bat(false)
		_go.call_deferred(am)   # đang truyền thông báo thì cây bận, gỡ nút phải để cuối khung
	get_tree().create_timer(CHO, true).timeout.connect(_thoat.bind(am))

func _go(am) -> void:
	if am is Node and is_instance_valid(am) and am.is_inside_tree():
		am.get_parent().remove_child(am)   # _exit_tree của am dừng mọi kênh và bỏ luồng

func _thoat(am) -> void:
	if am is Node and is_instance_valid(am):
		if am.is_inside_tree():
			am.get_parent().remove_child(am)
		am.free()
	se_thoat.emit((Time.get_ticks_msec() - _gio_dong) / 1000.0)
	get_tree().quit(ma_thoat)
