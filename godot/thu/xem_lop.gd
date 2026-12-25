extends SceneTree
## Kiểm đầu vào Godot cho cảnh duyệt, không đổi sân chính.
var loi := 0

func _init() -> void:
	call_deferred("chay")

func kiem(ok: bool, ten: String) -> void:
	print("Đạt " if ok else "TRƯỢT ", ten)
	if not ok:
		loi += 1

func chay() -> void:
	var san = load("res://canh/xem_lop.tscn").instantiate()
	root.add_child(san)
	current_scene = san
	await process_frame
	kiem(san.che_do == 0 and san._nen and Nhom.HINH and san._anh and san._dam and san._vua, "đủ tài nguyên")
	kiem(Nhom.HINH.get_size() == Vector2(2280, 300) and san._anh.get_size() == Vector2(1672, 941), "đúng tờ mẫu và ảnh đối chiếu")
	for i in 5:
		kiem(Nhom.lay(i).get_size() == Nhom.O[i].size and Nhom.chan(i).y == Nhom.O[i].size.y, "đúng ô hình và chân nhân vật %d" % i)
	var anh := OS.get_cmdline_user_args()
	for i in [0, 1, 2, 1, 0, 2]:
		if i == 1:
			var e := InputEventMouseButton.new()
			e.button_index = MOUSE_BUTTON_LEFT
			e.position = root.get_final_transform() * san.vung_nut(i).get_center()
			e.pressed = true
			Input.parse_input_event(e)
			await process_frame
			var nha = e.duplicate()
			nha.pressed = false
			Input.parse_input_event(nha)
		else:
			var phim := InputEventKey.new()
			phim.keycode = KEY_1 if i == 0 else KEY_3
			phim.pressed = true
			Input.parse_input_event(phim)
			await process_frame
			var tha = phim.duplicate()
			tha.pressed = false
			Input.parse_input_event(tha)
		await create_timer(.55).timeout
		kiem(san.che_do == i and san.a_anh == float(i == 2) and san.k_gan == float(i == 1), "đến " + str(i + 1))
		if anh and DisplayServer.get_name() != "headless":
			await RenderingServer.frame_post_draw
			var f: String = anh[0].path_join("lop-%d.png" % [i + 1])
			kiem(root.get_texture().get_image().save_png(f) == OK, "lưu ảnh")
	san.queue_free()
	await process_frame
	quit(1 if loi else 0)
