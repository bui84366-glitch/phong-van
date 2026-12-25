extends SceneTree
## Chạy mọi hàm bắt đầu bằng "kiem_" trong các tệp thu/thu_*.gd.
## godot --headless --path godot -s res://thu/chay.gd [-- chữ-lọc]
## Thoát 0 khi tất cả đạt, 1 khi có bài trượt hoặc không có bài nào.

func _init() -> void:
	var loc := OS.get_cmdline_user_args()
	var dat := 0
	var truot := 0
	var dau := Time.get_ticks_msec()
	for tep in DirAccess.get_files_at("res://thu"):
		if not (tep.begins_with("thu_") and tep.ends_with(".gd")):
			continue
		var lop = load("res://thu/" + tep)
		if lop == null or not lop.can_instantiate():
			print("HỎNG  ", tep, " không đọc được")
			truot += 1
			continue
		for m in lop.get_script_method_list():
			var ten: String = m.name
			if not ten.begins_with("kiem_") or (loc.size() > 0 and not (tep + ten).contains(loc[0])):
				continue
			var bai = lop.new()
			bai.call(ten)
			if bai.loi.is_empty() and bai.so_lan > 0:
				dat += 1
			else:
				truot += 1
				print("TRƯỢT ", tep, " · ", ten.trim_prefix("kiem_").replace("_", " "))
				for l in (bai.loi if not bai.loi.is_empty() else ["bài không kiểm gì, hoặc dừng giữa chừng"]).slice(0, 6):
					print("        ", l)
	print("%d đạt, %d trượt, %.1f giây" % [dat, truot, (Time.get_ticks_msec() - dau) / 1000.0])
	quit(0 if truot == 0 and dat > 0 else 1)
