extends Bai

const Thi = preload("res://luat/thi_hoc_thuat.gd")
const DS := ["a","b","c","d","e","f","g","h","i","j"]
const TRU := ["7","2","4"]
var rng := RandomNumberGenerator.new()

func _moi() -> HoSo:
	var h := HoSo.new()
	h.ten = "Dạ Phong"
	h.chon_lang("la")
	h.toc = "nara"
	h.kieu_toc = 2
	h.thuat_muon = ["a","b"]
	h.vu_khi_tap = "kiem-tap"
	return h

func _nhom(ky := 2) -> Dictionary:
	var nhom := {}
	for i in 10:
		var h := _moi()
		Thi.tot_nghiep(h, "dau", true, ["a"], rng)
		h.ky_da_qua = ky-1
		h.co_ban = DS.slice(0, 2*h.ky_da_qua-1)
		nhom[str(i)] = h
	return nhom

func kiem_tot_nghiep_mot_lan():
	var h := _moi()
	var cung_vai := _moi()
	bang(Thi.tot_nghiep(h, "1", false, DS, rng).ly_do, "truot", "Trượt không có thưởng")
	bang(h.vu_khi_tap, "kiem-tap", "Chưa mất đồ")
	bang(Thi.tot_nghiep(h, "2", true, [], rng).ly_do, "thieu-thuat-moi", "Chưa tiêu lượt")
	var kq := Thi.tot_nghiep(h, "2", true, ["a","a"], rng)
	bang(kq.canh, "vet-nut-tren-chuong", "Gọi cảnh đúng lúc")
	bang(h.toc, "nara", "Giữ gia tộc")
	bang(h.kieu_toc, 2, "Giữ ngoại hình")
	bang(h.vu_khi_tap, "", "Mất vũ khí tập")
	bang(h.thuat_muon, [], "Hết thuật mượn")
	bang(h.co_ban, ["a"], "Vẫn giữ thuật đã học cùng tên")
	bang(cung_vai.thuat_muon, ["a","b"], "Không thu nhầm của bạn")
	bang(Thi.tot_nghiep(h, "3", true, DS, rng).ly_do, "da-tot-nghiep", "Không nhận hai lần")

func kiem_ba_nguoi_tru():
	var nhom := _nhom()
	var kq := Thi.xet_nhom(2, "A", nhom, TRU, DS, rng)
	bang(kq.cho_chon.size(), 3, "Ba người đỗ")
	for id in TRU:
		var de: Array = kq.cho_chon[id]
		bang(de.size(), 3, "Mỗi người có ba lựa chọn")
		dung("a" not in de, "Không đề cử thuật đã học")
		dung(Thi.chon_thuat(nhom[id], 2, [de[2], de[0]]), "Chọn hai thuật trong ba")
	bang(kq.truot.size(), 7, "Bảy người thi lại")
	for id in nhom:
		var h: HoSo = nhom[id]
		dung(Thi.duoc_di_tiep(h, 2), "Được tiếp tục truyện")
		bang(Thi.duoc_thi(h, 3), id in TRU, "Chặn đúng cửa kỳ ba")
		bang(Thi.duoc_thi(h, 2), id not in TRU, "Chỉ người trượt được thi lại")
		bang(h.co_ban.size(), 3 if id in TRU else 1, "Số thuật")
		for ma in h.co_ban:
			bang(h.co_ban.count(ma), 1, "Không trùng")
	bang(Thi.xet_nhom(2, "A", nhom, TRU, DS, rng).ly_do, "khong-du-dieu-kien", "Không phát lại")

func kiem_thi_lai_va_luu():
	var nhom := _nhom()
	Thi.xet_nhom(2, "A", nhom, TRU, DS, rng)
	var tep := "user://thu-hv02-%d.json" % OS.get_process_id()
	dung(HoSo.luu(nhom["0"],tep), "Ghi kết quả trượt")
	var h: HoSo = HoSo.doc(tep).hs
	dung(Thi.duoc_di_tiep(h,2) and not Thi.duoc_thi(h,3), "Tải lại vẫn còn quyền đi truyện và nợ kỳ hai")
	var vuot := _nhom(3)
	vuot["0"] = h
	bang(Thi.xet_nhom(3,"vuot",vuot,TRU,DS,rng).ly_do,"khong-du-dieu-kien","Chưa thi lại không được vào kỳ ba")
	var lai := _nhom()
	lai["0"] = h
	bang(Thi.xet_nhom(2,"A",lai,TRU,DS,rng).ly_do, "khong-du-dieu-kien", "Không dùng lại mã trận trượt")
	Thi.xet_nhom(2,"truot-lan-hai",lai,TRU,DS,rng)
	bang(Thi.xet_nhom(3,"vuot-lan-hai",vuot,TRU,DS,rng).ly_do,"khong-du-dieu-kien","Đã thi lại nhưng vẫn trượt thì vẫn bị chặn")
	lai = _nhom()
	lai["0"] = h
	bang(Thi.xet_nhom(2,"B",lai,["0","2","9"],DS,rng).ly_do,"xong","Ghép lại với người cùng kỳ")
	var bo := h.cho_chon.duplicate()
	dung(HoSo.luu(h,tep), "Lưu sau khi đỗ")
	h = HoSo.doc(tep).hs
	bang(h.cho_chon, bo, "Không đổi danh sách khi vào lại")
	dung(Thi.chon_thuat(h,2,bo.slice(0,2)), "Nhận thưởng sau khi tải")
	dung(HoSo.luu(h,tep), "Lưu sau khi chọn")
	h = HoSo.doc(tep).hs
	dung(Thi.duoc_thi(h,3) and not Thi.duoc_thi(h,2), "Mở đúng kỳ tiếp theo")
	bang(h.co_ban.size(),3,"Giữ ba thuật")
	var sau := _nhom(3)
	sau["0"] = h
	Thi.xet_nhom(3,"C",sau,TRU,DS,rng)
	dung(Thi.duoc_di_tiep(h,3) and not Thi.duoc_thi(h,4), "Trượt kỳ ba vẫn đi truyện, chưa thi kỳ bốn")
	for duoi in ["",".tam",".cu",".hong",".moi"]:
		if FileAccess.file_exists(tep+duoi):
			DirAccess.remove_absolute(tep+duoi)

func kiem_nhom_thieu_va_hoa():
	var nhom := _nhom()
	for con in [["1","2"],["0","1","2","3"],["1","1","2"],["1","2","ngoai"]]:
		dung(Thi.xet_nhom(2,"A",nhom,con,DS,rng).ly_do!="xong","Chưa đủ ba người hợp lệ")
	bang(Thi.xet_nhom(2,"A",nhom,TRU,["a","b","b"],rng).ly_do,"thieu-thuat-moi","Không trao nửa suất")
	nhom["9"] = nhom["8"]
	bang(Thi.xet_nhom(2,"A",nhom,TRU,DS,rng).ly_do,"sai-danh-sach","Không dùng hai chỗ cho một hồ sơ")
	nhom.erase("9")
	bang(Thi.xet_nhom(2,"A",nhom,TRU,DS,rng).ly_do,"sai-tran","Thiếu người")
	for h in nhom.values():
		dung(h.co_ban==["a"] and h.tran_truot.is_empty(), "Không ghi dở trận")

func kiem_cho_moc_muoi():
	var nhom := _nhom(6)
	bang(Thi.xet_nhom(6,"D",nhom,TRU,DS,rng).ly_do,"cho-quy-dinh-moc-muoi","Không tự cấp thêm")
	bang(nhom["7"].co_ban.size(),9,"Giữ nguyên chín thuật")
	var d: Dictionary = nhom["7"].ra()
	d.thi.hoc[1] = "a"
	dung(HoSo.vao(d)==null,"Loại bản lưu trùng thuật")

func kiem_chon_dung_hai():
	var nhom := _nhom()
	var kq := Thi.xet_nhom(2,"A",nhom,TRU,["a","b","b","c","d"],rng)
	var h: HoSo = nhom["7"]
	kq.cho_chon["7"].clear()
	bang(h.cho_chon.size(),3,"Kết quả trả về không sửa được hồ sơ")
	dung(Thi.duoc_di_tiep(h,2) and not Thi.duoc_thi(h,2), "Đã đỗ không thi lại để đổi thưởng")
	for sai in [["b"],["b","b"],["b","x"],["a","b"],["b","c","d"]]:
		dung(not Thi.chon_thuat(h,2,sai),"Từ chối lựa chọn sai")
	dung(not Thi.chon_thuat(h,3,["b","d"]), "Sai kỳ")
	bang(h.co_ban,["a"],"Không nhận lẻ")
	var luu := h.ra()
	luu.thi.chon[1] = luu.thi.chon[0]
	dung(HoSo.vao(luu)==null,"Không đọc bộ chọn trùng")
	dung(Thi.chon_thuat(h,2,["b","d"]), "Chọn hợp lệ")
	dung(not Thi.chon_thuat(h,2,["b","c"]), "Không chọn lại")
	bang(h.co_ban,["a","b","d"],"Đúng hai thuật đã chọn")

func kiem_con_hai_tu_nhan():
	var nhom := _nhom()
	var kq := Thi.xet_nhom(2,"A",nhom,TRU,["a","b","b","c"],rng)
	bang(kq.hoc.size(),3,"Ba người đỗ nhận ngay")
	for id in TRU:
		bang(nhom[id].co_ban,["a","b","c"],"Chỉ còn hai thuật hợp lệ")
		dung(nhom[id].cho_chon.is_empty(), "Không bắt chọn lại")

func kiem_dau_phu():
	var nhom := _nhom()
	var bon := ["4","5","6","7"]
	var hai := ["4","7"]
	var kq := Thi.xu_hoa(nhom,bon,hai,[])
	bang(kq.thi,["5","6"],"Chỉ hai người bị loại đồng thời thi lại")
	bang(kq.so_suat,1,"Tranh suất thứ ba")
	for sai in [["0"],["4"],["5","6"]]:
		dung(not Thi.xu_hoa(nhom,bon,hai,sai).has("con_tru"),"Không trao sai suất")
	kq = Thi.xu_hoa(nhom,bon,hai,["6"])
	bang(kq.con_tru,["4","7","6"],"Giữ hai người trụ")
	var trao := Thi.xet_nhom(2,"phu",nhom,kq.con_tru,DS,rng)
	bang(trao.cho_chon.size(),3,"Đúng ba người nhận lựa chọn")
	dung("5" in trao.truot and "6" in trao.cho_chon,"Phân xử xong mới trao")
