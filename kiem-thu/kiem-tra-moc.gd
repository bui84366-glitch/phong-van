extends SceneTree
## Thử đường lưu của chính cảnh, không tác động tới hồ sơ người chơi.
func _init() -> void:
	call_deferred("thu")

func thu() -> void:
	var tmp := DirAccess.create_temp("pv-tra-moc")
	if tmp == null:
		quit(2)
		return
	var noi := tmp.get_current_dir().path_join("thu.json")
	var h := HoSo.new()
	h.ten = "Hạ Phong"
	h.lang = "la"
	h.toc = "hyuga"
	h.su("toi-san")
	h.su("noi-thay")
	for ban in HoSo.BAN_HOC:
		h.su("noi-ban", ban)
	h.su("noi-thay")
	for i in 8:
		h.su("trung-moc")
	if not HoSo.luu(h, noi):
		quit(2)
		return
	var san = load("res://canh/buoi_hoc.tscn").instantiate()
	san.noi_luu = noi
	root.add_child(san)
	await create_timer(0.25).timeout
	var ev := {"k":"trung", "ai":san.hinh.keys()[0], "x":1900.0, "y":500.0, "sat":1}
	san._su_kien(ev)
	san.mo()
	if san.hs.danh != 9 or san.hs.buoc != "danh-moc":
		quit(2)
		return
	san._su_kien(ev)
	san.mo()
	if san.hs.buoc != "tra-moc":
		quit(2)
		return
	var truoc: int = san.hs.tn
	if "--loi-ghi" in OS.get_cmdline_user_args():
		if DirAccess.make_dir_absolute(noi + ".moi") != OK:
			quit(2)
			return
		san.dang_noi = "thay"
		san.het_thoai()
		print("Sau lỗi ghi · màn hình ", san.hud.tin, " · RAM ", san.hs.buoc, " · tệp ", HoSo.doc(noi).hs.buoc)
		var ok: bool = san.hs.buoc == "tra-moc" and san.hs.tn == truoc and san.hud.tin.contains("Không lưu")
		san.free()
		await create_timer(0.25).timeout
		DirAccess.remove_absolute(noi + ".moi")
		if not ok:
			printerr("Lỗi · cần hoàn tác và giữ cảnh báo khi không thể ghi thưởng")
			quit(1)
			return
		san = load("res://canh/buoi_hoc.tscn").instantiate()
		san.noi_luu = noi
		root.add_child(san)
	for i in 2:
		san.dang_noi = "thay"
		san.het_thoai()
		san.mo()
	if san.hs.thuong != ["bai-1", "bai-2"] or san.hs.tn != truoc + SucManh.diem("HV").truyen:
		quit(2)
		return
	print("Đạt · 9 → 10 → báo hai lần · thưởng một lần · ", truoc, " → ", san.hs.tn)
	san.free()
	await create_timer(0.25).timeout
	quit(0)
