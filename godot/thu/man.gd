extends SceneTree
## Bấm thử màn sân tập bằng chạm và chuột thật, như người chơi.
## godot --path godot -s res://thu/man.gd [-- thư mục lưu ảnh]   (có --headless thì không chụp ảnh)
var san
var hud: Hud
var dat := 0
var loi := 0
var anh := ""

func _init() -> void:
	call_deferred("chay")

func kiem(ok: bool, ten: String) -> void:
	print("Đạt  " if ok else "TRƯỢT  ", ten)
	if ok: dat += 1
	else: loi += 1

func nhip(n: int) -> void:
	for i in n:
		await physics_frame

func cham(cho: Vector2, xuong := true, ngon := 0) -> void:
	var e := InputEventScreenTouch.new()
	e.index = ngon
	e.position = root.get_final_transform() * cho
	e.pressed = xuong
	Input.parse_input_event(e)

func tam(ten: String) -> Vector2:
	var n: Dictionary = hud.nut[ten]
	return n.c if n.has("c") else n.o.get_center()

func bam(ten: String, giu := 3) -> void:
	cham(tam(ten))
	await process_frame          # có cửa sổ thì chạm chỉ tới sau khung hình kế
	await nhip(giu)
	cham(tam(ten), false)
	await process_frame
	await nhip(2)

func phim(k: Key) -> void:
	for x in [true, false]:
		var e := InputEventKey.new()
		e.physical_keycode = k
		e.pressed = x
		Input.parse_input_event(e)
		await nhip(2)

func chup(ten: String) -> void:
	if anh:
		await process_frame
		await RenderingServer.frame_post_draw
		root.get_texture().get_image().save_png(anh.path_join(ten + ".png"))

func that() -> Array:
	return san.w.c.filter(func(m): return m.that)

func chay() -> void:
	var a := OS.get_cmdline_user_args()
	if a and DisplayServer.get_name() != "headless":
		anh = a[0]
	san = load("res://canh/san_thu.tscn").instantiate()
	root.add_child(san)
	current_scene = san
	await nhip(20)
	hud = san.hud
	kiem(san.w.q.size() == san.get_node("Quai").get_child_count(), "mọi quái trong cảnh vào được trận")
	await chup("1-vao-san")

	var x0: float = san.w.p.x
	cham(tam("can") + Vector2(60, 0))
	await nhip(20)
	kiem(san.w.p.x > x0 + 20, "kéo cần gạt thì chạy")
	cham(tam("can"), false)
	await nhip(20)
	kiem(absf(san.w.p.vx) < 5, "thả cần gạt thì dừng")

	await bam("nhay")
	kiem(not san.w.p.dat, "nút nhảy")
	await nhip(60)
	var dich: float = san.w.p.x - 150
	cham(Vector2(san.get_canvas_transform() * Vector2(dich, 575)))
	await nhip(2)
	cham(Vector2.ZERO, false)
	await nhip(70)
	kiem(absf(san.w.p.x - dich) < 16, "bấm xuống đất thì chạy tới")
	var q = san.w.q[0]
	cham(Vector2(san.get_canvas_transform() * Vector2(q.x, q.y - 50)))
	await nhip(2)
	cham(Vector2.ZERO, false)
	kiem(san.w.p.muc == q.id, "bấm vào quái thì chọn")

	var h0: float = q.hp
	await bam("danh", 90)
	kiem(q.hp < h0, "giữ nút đánh thì chạy tới đánh")
	await chup("2-danh")

	san.choi_lai()
	san.w.p.ck = 10.0
	var s := InputEventKey.new()
	s.physical_keycode = KEY_S
	s.pressed = true
	Input.parse_input_event(s)
	await nhip(60)
	kiem(san.w.p.nap and san.w.p.ck > 80, "giữ S thì ngồi nạp chakra (máy thấy phím đang giữ: %s, mất tiêu điểm thì Godot tự nhả phím)" % Input.is_physical_key_pressed(KEY_S))
	s = s.duplicate()
	s.pressed = false
	Input.parse_input_event(s)
	await nhip(3)
	kiem(not san.w.p.nap, "thả S thì thôi nạp")
	for e in san.w.q: e.hp = 0
	await bam("danh")
	kiem(san.nguoi.don_t > 0, "bấm Đánh khi không có địch vẫn vung tay")
	san.choi_lai()
	await nhip(5)

	await bam("o0")
	await nhip(70)
	kiem(san.w.c.size() == 2, "ô 1 gọi ảo ảnh")
	await bam("o1")
	await nhip(110)
	kiem(that().size() == 2, "ô 2 gọi hai bóng ở cấp 1")
	await chup("3-bong-cap-1")
	await bam("o1")
	kiem(hud.xong.has("chung"), "bấm lại ô 2 thì gọi đòn chung")
	await bam("danh")
	kiem(hud.xong.has("lao"), "bấm Đánh khi có đòn chung thì lao theo")
	await nhip(6)
	await chup("4-don-chung")

	await bam("lai")
	kiem(san.w.c.is_empty() and san.w.p.ck == san.w.p.ck_max, "nút chơi lại")
	for i in 6:
		await bam("cap")
	kiem(san.cap == 7, "nút đổi cấp lên 7")
	await bam("hoi")
	kiem(san.khong_cho, "nút tắt chờ hồi")
	await phim(KEY_2)
	await nhip(110)
	kiem(that().size() == 8, "phím 2 ở cấp 7 gọi tám bóng")
	await chup("5-bong-cap-7")
	await phim(KEY_2)
	await nhip(14)
	await chup("6-don-chung-cap-7")
	await nhip(120)

	# Đổi chỗ: đặt người trước trùm, gọi bóng rồi né khi trùm sắp đánh
	san.choi_lai()
	san.w.p.x = 2300
	san.nguoi.reset_physics_interpolation()
	san.may.position.x = 2300
	for i in 2400:
		await physics_frame
		if hud.xong.has("doi"): break
		san.w.p.hp = san.w.p.hp_max
		if that().is_empty() and san.w.p.ket == null: san.nhan.o = 1
		elif PhanThan._sap_toi(san.w).any(func(k): return Tran.cham(k, san.w.p)): cham(tam("ne"))
		if i % 4 == 0: cham(tam("ne"), false)
	kiem(hud.xong.has("doi"), "né khi trùm sắp đánh thì đổi chỗ với bóng")
	await chup("7-trum")

	san.choi_lai()
	await bam("giup")
	kiem(hud.giup, "mở cách chơi")
	await chup("8-cach-choi")
	cham(Vector2(600, 300))
	await nhip(2)
	cham(Vector2(600, 300), false)
	kiem(not hud.giup, "bấm để đóng cách chơi")

	# Đo hình mỗi giây với tám bóng và tám quái ở gần
	if DisplayServer.get_name() != "headless":
		DisplayServer.window_set_vsync_mode(DisplayServer.VSYNC_DISABLED)
		for i in 8:
			san.w.q[i].x = 700 + i * 70
			san.w.q[i].x0 = san.w.q[i].x
		await phim(KEY_2)
		await nhip(100)
		var ds := []
		var cu := Time.get_ticks_usec()
		var dau := cu
		while Time.get_ticks_usec() - dau < 5e6:
			if that().size() < 8 and san.w.p.ket == null:      # thiếu bóng thì gọi lại đủ tám
				san.w.c.clear()
				san.nhan.o = 1
			san.w.p.bat = 1.0
			for e in san.w.q: e.hp = e.max
			await process_frame
			var nay := Time.get_ticks_usec()
			if that().size() == 8: ds.append(nay - cu)
			cu = nay
		ds.sort()
		kiem(ds.size() > 200, "đủ khung hình để đo")
		if ds.is_empty(): ds = [1]
		var tong := 0.0
		for x in ds: tong += x
		print("Đo lúc đủ 8 bóng, %d quái có trùm: %d hình/giây trung bình, %d khung, 1%% chậm nhất %.1f ms" % [san.w.q.size(), ds.size() * 1e6 / tong, ds.size(), ds[int(ds.size() * .99)] / 1000.0])
	print("%d đạt, %d trượt" % [dat, loi])
	san.queue_free()
	await create_timer(.4).timeout
	quit(1 if loi else 0)
