extends "res://thu/man.gd"
## Chơi trọn buổi học đầu bằng chạm thật, tắt giữa chừng rồi mở lại. Dùng bản lưu riêng, không đụng bản của người chơi.
## godot --path godot -s res://thu/buoi.gd [-- thư mục lưu ảnh]
var LUU := "user://thu-buoi-%d.json" % OS.get_process_id()

func mo_san() -> void:
	if san:
		san.free()
	san = load("res://canh/buoi_hoc.tscn").instantiate()
	san.noi_luu = LUU
	root.add_child(san)
	hud = san.hud
	await nhip(3)

## Nút có thể biến mất ngay khi bấm, nên nhớ chỗ trước.
func bam(ten: String, giu := 3) -> void:
	if not hud.nut.has(ten):
		kiem(false, "phải có nút " + ten)
		return
	var cho := tam(ten)
	cham(cho)
	await process_frame          # có cửa sổ thì chạm chỉ tới sau khung hình kế
	await nhip(giu)
	cham(cho, false)
	await process_frame
	await nhip(2)

func xoa() -> void:
	for d in ["", ".tam", ".cu", ".hong"]:
		if FileAccess.file_exists(LUU + d): DirAccess.remove_absolute(LUU + d)

func cho_toi(dk: Callable, toi_da := 900) -> bool:
	for i in toi_da:
		if dk.call(): return true
		await physics_frame
	return dk.call()

func het_loi() -> void:
	for i in 8:
		if not hud.thoai: return
		await nhip(2)
		cham(Vector2(680, 660))
		await nhip(2)
		cham(Vector2(680, 660), false)
		await nhip(2)

## Bấm dòng việc để chạy tới chỗ cần tới.
func di_noi() -> bool:
	await bam("viec")
	return await cho_toi(func(): return not hud.thoai.is_empty())

func chay() -> void:
	var a := OS.get_cmdline_user_args()
	if a and DisplayServer.get_name() != "headless":
		anh = a[0]
	xoa()
	await mo_san()
	kiem(hud.man == "tao", "lần đầu mở thì vào màn tạo nhân vật")
	await bam("vao")
	kiem(hud.man == "tao" and not FileAccess.file_exists(LUU), "chưa đủ thông tin thì chưa vào được")
	hud.o_ten.text = "Tiểu Mai"
	hud.o_ten.text_changed.emit("Tiểu Mai")
	await bam("lang-la")
	await bam("toc-nara")
	await bam("lang-cat")
	kiem(san.hs.toc == "", "đổi làng thì bỏ gia tộc cũ")
	await chup("1-chon-lang")
	await bam("lang-la")
	await bam("toc-nara")
	await bam("phai-nu")
	await bam("kieu-2")
	await chup("2-tao-nhan-vat")
	await bam("vao")
	kiem(hud.man == "choi" and san.hs.phai == "nu" and san.hs.kieu_toc == 2, "vào học với đúng lựa chọn")
	await nhip(20)
	await chup("3-vao-cong")

	cham(tam("can") + Vector2(60, 0))
	await nhip(3)
	kiem(await cho_toi(func(): return san.w.p.x > 260), "kéo cần gạt thì chạy")
	for i in 14:
		cham(tam("nhay"), true, 1)
		await nhip(22)
		cham(tam("nhay"), false, 1)
		await nhip(18)
		if san.hs.buoc != "toi-san": break
	kiem(await cho_toi(func(): return san.hs.buoc == "gap-thay"), "nhảy qua bậc gỗ thì tới sân")
	cham(tam("can"), false)
	await nhip(3)

	kiem(await di_noi(), "bấm dòng việc thì chạy tới thầy")
	await chup("4-gap-thay")
	kiem(san.hs.buoc == "gap-thay", "chưa nghe hết lời thì chưa qua bước")
	await het_loi()
	kiem(san.hs.buoc == "lam-quen", "nghe xong thì qua bước")
	for i in 2:
		await di_noi()
		await het_loi()
	kiem(san.hs.quen.size() == 2, "làm quen hai bạn")
	await chup("5-ban-cung-lop")
	await mo_san()
	kiem(hud.man == "choi" and san.hs.quen.size() == 2 and san.hs.ten == "Tiểu Mai", "tắt giữa chừng, mở lại vẫn nhớ hai bạn")
	for i in 2:
		await di_noi()
		await het_loi()
	kiem(san.hs.buoc == "bao-thay", "đủ bốn bạn")
	await di_noi()
	await het_loi()
	var tn: int = san.hs.tn
	kiem(san.hs.buoc == "danh-moc" and tn > 0, "trả bài một, có thưởng")
	await mo_san()
	kiem(san.hs.tn == tn and san.hs.buoc == "danh-moc", "mở lại không mất, không thêm thưởng")

	await bam("viec")
	await cho_toi(func(): return san.dich_x == null)
	cham(tam("danh"))
	kiem(await cho_toi(func(): return san.hs.danh >= 4), "giữ Đánh thì trúng mộc nhân liên tục")
	await chup("6-danh-moc")
	cham(tam("danh"), false)
	var danh: int = san.hs.danh
	await mo_san()
	kiem(san.hs.danh >= danh and san.hs.danh < 10, "mở lại vẫn nhớ số đòn")
	await bam("viec")
	await cho_toi(func(): return san.dich_x == null)
	cham(tam("danh"))
	kiem(await cho_toi(func(): return san.hs.buoc == "tra-moc"), "đủ mười đòn")
	cham(tam("danh"), false)
	await di_noi()
	await het_loi()
	kiem(hud.man == "diem", "trả bài hai thì mở bảng cộng điểm")
	await chup("7-cong-diem")
	await mo_san()
	kiem(san.hs.buoc == "cong-diem" and hud.man == "choi", "tắt trước khi cộng, mở lại vẫn chờ cộng")
	await bam("diem")
	tn = san.hs.tn
	await bam("cong-hp")
	kiem(san.hs.buoc == "xong" and san.hs.tn == tn - 20 and san.w.p.hp_max == 110, "cộng Thể lực thì máu lên 110")
	await het_loi()
	await mo_san()
	kiem(san.hs.buoc == "xong" and san.hs.cong.hp == 1 and san.w.p.hp_max == 110, "mở lại vẫn giữ điểm đã cộng")
	await chup("8-xong")

	# Năm người trong tranh rừng trúc: tới nói chuyện được, không làm đổi bài hay thưởng
	var truoc: Dictionary = san.hs.ra()
	for k in ["mai", "truc", "tim", "tin"]:
		san.w.p.x = maxf(60, san.KHACH[k][0] - 260)
		san.nguoi.position.x = san.w.p.x
		san.may.position.x = san.KHACH[k][0]
		await nhip(30)
		var cho: Vector2 = san.get_canvas_transform() * Vector2(san.KHACH[k][0], san.DAT - 50)
		cham(cho)
		await process_frame
		await nhip(2)
		cham(cho, false)
		kiem(await cho_toi(func(): return not hud.thoai.is_empty(), 200) and hud.thoai[0][0] == san.KHACH[k][1], "chạm vào %s thì tới nói chuyện" % san.KHACH[k][1])
		await chup("k-" + k)
		await het_loi()
	kiem(san.hs.ra() == truoc, "nói chuyện thêm không đổi bài và thưởng")

	await bam("lai")
	await bam("thoi")
	kiem(hud.man == "choi" and san.hs.ten == "Tiểu Mai", "đổi ý không làm lại thì nhân vật còn nguyên")
	await bam("lai")
	await chup("9-lam-lai")
	await bam("lai-that")
	kiem(hud.man == "tao", "làm lại thì về màn tạo nhân vật")
	await mo_san()
	kiem(san.hs.ten == "Tiểu Mai", "chưa bấm Vào học thì nhân vật cũ chưa mất")
	xoa()
	print("%d đạt, %d trượt" % [dat, loi])
	san.free()
	await create_timer(.4).timeout
	quit(1 if loi else 0)
