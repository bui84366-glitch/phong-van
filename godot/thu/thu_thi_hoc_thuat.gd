extends Bai

const Thi = preload("res://luat/thi_hoc_thuat.gd")

func kiem_truot_roi_dat():
	var hs := {"muon": ["a"]}
	var rng := RandomNumberGenerator.new()
	bang(Thi.xet(hs, "1", false, ["a"], -1, rng).ly_do, "truot", "Trượt không được thuật")
	bang(Thi.xet(hs, "2", true, [], -1, rng).ly_do, "thieu-thuat-moi", "Thiếu dữ liệu thì chưa ghi lượt")
	bang(Thi.xet(hs, "2", true, ["a","a"], -1, rng).thuat, "a", "Đỗ lần đầu chắc chắn học")
	bang(Thi.xet(hs, "2", true, ["b"], 0.5, rng).ly_do, "da-xet", "Không xét hai lần")
	bang(Thi.xet(hs, "3", true, ["a"], 0.5, rng).ly_do, "thieu-thuat-moi", "Không học trùng")
	bang(Thi.xet(hs, "3", true, ["b"], -1, rng).ly_do, "thieu-ti-le", "Không tự đặt tỷ lệ")
	bang(hs.so_dat, 1, "Giữ số lần đỗ")
	bang(hs.co_ban, ["a"], "Thuật mượn không cản việc học")

func kiem_co_hoi_va_gioi_han():
	var rng := RandomNumberGenerator.new()
	rng.seed = 47
	var ds := []
	for i in 12:
		ds.append(str(i))
	var hs := {}
	var hut := 0
	for i in 100:
		var kq := Thi.xet(hs, str(i), true, ds, 0.5, rng)
		if kq.ly_do == "dat-chua-nhan":
			hut += 1
		if i == 0:
			bang(kq.ly_do, "hoc", "Bảo đảm lần đầu")
	dung(hut > 0, "Có lần đỗ nhưng chưa nhận")
	bang(hs.co_ban.size(), 10, "Dừng ở mười")
	for ma in hs.co_ban:
		bang(hs.co_ban.count(ma), 1, "Thuật không trùng")
	bang(Thi.xet(hs, "101", true, ds, 0.5, rng).ly_do, "du-muoi", "Đủ mười vẫn được thi")
	var khac := {}
	bang(Thi.xet(khac, "101", true, ds, 0.5, rng).ly_do, "hoc", "Hai người chung trận có quyền riêng")
