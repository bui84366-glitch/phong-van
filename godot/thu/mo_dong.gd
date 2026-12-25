extends SceneTree
## Mở cảnh chính thật, để chạy qua 10 khung vật lý rồi gửi yêu cầu đóng cửa sổ đúng luồng.
## godot --headless --path godot -s res://thu/mo_dong.gd
## Thoát 0 khi đạt. Lỗi ghi bằng push_error để bộ lọc "ERROR:" của kiem-godot.ps1 bắt được.

const HAN_MS := 20000          ## hạn chung cho cả bài
const HAN_DONG_MS := 5000      ## hạn từ lúc gửi yêu cầu đóng đến lúc sân tự thoát
const KHUNG_TOI_THIEU := 10
const CHO_TOI_THIEU := 0.33    ## dây giờ của dong_san là 0.35 giây

var duong := ""
var san: Node
var am: Node
var dong: Node
var nhac_ref: Object
var nen_ref: Object
var buoc := 0
var khung0 := 0
var khung_dong := 0
var xac_xong := false
var gio0 := 0
var gio_dong := 0
var ra_cay := false
var da_thoat := false
var loi: Array[String] = []

func _initialize() -> void:
	gio0 = Time.get_ticks_msec()
	duong = str(ProjectSettings.get_setting("application/run/main_scene", ""))
	if duong.is_empty() or not ResourceLoader.exists(duong):
		_hong("Thiết lập application/run/main_scene trống hoặc không có tệp: '%s'" % duong)
		quit(1)
		return
	var kq := change_scene_to_file(duong)
	if kq != OK:
		_hong("Không nạp được cảnh chính %s (mã %d)" % [duong, kq])
		quit(1)

func _hong(msg: String) -> void:
	loi.append(msg)
	push_error("mo_dong: " + msg)

func _ck(dung: bool, msg: String) -> void:
	if not dung:
		_hong(msg)

func _process(_giay: float) -> bool:
	var qua := Time.get_ticks_msec() - gio0
	if qua > HAN_MS or (buoc >= 2 and Time.get_ticks_msec() - gio_dong > HAN_DONG_MS):
		_hong("Quá hạn ở bước %d, sân chưa tự thoát sau yêu cầu đóng" % buoc)
		quit(1)
		return true
	match buoc:
		0:
			_buoc_nap()
		1:
			_buoc_dong()
		2:
			_buoc_xac()
	if not loi.is_empty() and not da_thoat:
		quit(1)
		return true
	return false

func _buoc_nap() -> void:
	san = current_scene
	if san == null:
		return
	_ck(san.scene_file_path == duong, "Cảnh đang chạy %s khác main_scene %s" % [san.scene_file_path, duong])
	var tep = san.get_script()
	_ck(tep != null and tep.resource_path == "res://canh/san_thu.gd", "Cảnh chính không phải sân thử (san_thu.gd)")
	var a = san.get("am")
	_ck(a is Node and a.is_inside_tree(), "Sân không có nút âm nằm trong cây")
	for n in san.find_children("*", "", true, false):
		var s = n.get_script()
		if s != null and s.resource_path == "res://canh/dong_san.gd":
			dong = n
			break
	_ck(dong != null, "Chưa gắn Node dùng canh/dong_san.gd vào sân")
	if not loi.is_empty():
		return
	am = a
	nhac_ref = am.get("nhac")
	nen_ref = am.get("nen")
	am.tree_exiting.connect(func(): ra_cay = true)
	dong.connect("se_thoat", _khi_thoat)
	khung0 = Engine.get_physics_frames()
	buoc = 1

func _buoc_dong() -> void:
	if Engine.get_physics_frames() - khung0 < KHUNG_TOI_THIEU:
		return
	_ck(nhac_ref != null and nhac_ref.playing, "Sau %d khung vật lý nhạc chưa chạy" % KHUNG_TOI_THIEU)
	_ck(san.is_physics_processing(), "Sân không chạy vật lý trước khi đóng")
	if not loi.is_empty():
		return
	# Giống hệ điều hành: báo cho mọi nút rồi phát tín hiệu cửa sổ. Tự thoát đã tắt nên cây không tự dừng.
	gio_dong = Time.get_ticks_msec()
	buoc = 2
	khung_dong = Engine.get_process_frames()
	root.propagate_notification(Node.NOTIFICATION_WM_CLOSE_REQUEST)
	root.close_requested.emit()
	# Cây đang bận lúc truyền thông báo nên sân gỡ nút âm bằng call_deferred; việc kiểm gỡ để bước sau, sau khi qua khung.
	_ck(not san.is_physics_processing(), "Sân vẫn chạy vật lý sau yêu cầu đóng")
	_ck(not da_thoat, "Sân thoát ngay, không chờ máy âm thanh")

func _buoc_xac() -> void:
	if Engine.get_process_frames() - khung_dong < 2 or xac_xong:
		return
	xac_xong = true
	_ck(ra_cay and not am.is_inside_tree(), "Nút âm chưa rời cây sau yêu cầu đóng (đã qua 2 khung)")
	for p in [nhac_ref, nen_ref]:
		if is_instance_valid(p):
			_ck(not p.playing and p.stream == null, "Một kênh nhạc nền còn phát hoặc còn giữ luồng sau khi tháo nút âm")

func _khi_thoat(giay: float) -> void:
	da_thoat = true
	_ck(xac_xong, "Sân thoát trước khi bài xác nhận việc tháo nhạc")
	_ck(giay >= CHO_TOI_THIEU, "Chờ chỉ %.3f giây, ít hơn %.2f giây" % [giay, CHO_TOI_THIEU])
	_ck(not is_instance_valid(am), "Nút âm chưa được giải phóng trước khi thoát")
	for p in [nhac_ref, nen_ref]:
		if is_instance_valid(p):
			_ck(false, "Kênh nhạc nền vẫn còn sống sau %.2f giây chờ" % giay)
	if not loi.is_empty():
		dong.set("ma_thoat", 1)   # dong_san gọi quit(ma_thoat) ngay sau tín hiệu này

func _finalize() -> void:
	if buoc < 2 or not da_thoat:
		_hong("Bài dừng trước khi sân tự thoát (bước %d)" % buoc)
	if loi.is_empty():
		print("ĐẠT mo_dong: mở %s, ≥%d khung, nhạc chạy, đóng đúng luồng, chờ xong mới thoát" % [duong, KHUNG_TOI_THIEU])
	else:
		print("TRƯỢT mo_dong")
		for l in loi:
			print("        ", l)
