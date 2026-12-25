extends Bai
## Hồ sơ học viên: tạo nhân vật, buổi học đầu, cộng điểm, lưu và đọc lại.

var TEP := "user://thu-ho-so-%d.json" % OS.get_process_id()

func _don() -> void:
	for d in ["", ".tam", ".cu", ".hong"]:
		if FileAccess.file_exists(TEP + d):
			DirAccess.remove_absolute(TEP + d)

func _ghi(duoi: String, chu: String) -> void:
	var f := FileAccess.open(TEP + duoi, FileAccess.WRITE)
	f.store_string(chu)
	f.close()

func _moi() -> HoSo:
	var h := HoSo.new()
	h.ten = "Hạ Phong"
	h.chon_lang("la")
	h.toc = "nara"
	return h

## Đi trọn bài một và bài hai, trước bước cộng điểm.
func _hoc_toi_cong() -> HoSo:
	var h := _moi()
	h.su("toi-san")
	h.su("noi-thay")
	for b in HoSo.BAN_HOC:
		h.su("noi-ban", b)
	h.su("noi-thay")
	for i in HoSo.SO_DON:
		h.su("trung-moc")
	h.su("noi-thay")
	return h

func kiem_doi_lang_thi_bo_toc_cu() -> void:
	var h := _moi()
	h.chon_lang("la")
	bang(h.toc, "nara", "chọn lại đúng làng cũ")
	h.chon_lang("cat")
	bang(h.toc, "", "đổi sang làng khác")
	h.toc = "nara"
	dung(h.loi_tao() != "", "tộc của làng khác bị từ chối")

func kiem_ten() -> void:
	for t in ["", " ", "A", "   A ", "Mười ba chữ cái", "a\nb", "<b>x", "Phong  Vân"]:
		dung(HoSo.loi_ten(t) != "", "tên phải bị từ chối: %s" % t.c_escape())
	for t in ["Hạ Phong", "Vân", "Bảo 7", " Tiểu Mai "]:
		bang(HoSo.loi_ten(t), "", "tên hợp lệ " + t)

func kiem_khong_nhay_coc_bai() -> void:
	var h := _moi()
	h.su("noi-thay")
	h.su("trung-moc")
	h.su("noi-ban", HoSo.BAN_HOC[0])
	bang(h.buoc, "toi-san", "chưa tới sân thì chưa qua bước")
	bang(h.danh, 0, "đánh sớm không tính")
	bang(h.quen.size(), 0, "nói sớm không tính")

func kiem_lam_quen_phai_du_ban_khac_nhau() -> void:
	var h := _moi()
	h.su("toi-san")
	h.su("noi-thay")
	for i in 9:
		h.su("noi-ban", HoSo.BAN_HOC[0])
	h.su("noi-ban", "nguoi-la")
	bang(h.buoc, "lam-quen", "một bạn nói nhiều lần vẫn là một")
	bang(h.quen.size(), 1, "số bạn đã quen")

func kiem_thuong_moi_bai_mot_lan() -> void:
	var h := _hoc_toi_cong()
	var t: int = SucManh.diem("HV").truyen
	bang(h.buoc, "cong-diem", "đã trả bài hai")
	bang(h.tn, 2 * t, "hai bài hai phần tiềm năng")
	bang(h.sm, 1000 + 2 * t, "sức mạnh tăng bằng tiềm năng")
	for i in 5:
		h.su("noi-thay")
		h.su("trung-moc")
	bang(h.tn, 2 * t, "nói chuyện lại không có thêm")

func kiem_cong_diem_dung_gia() -> void:
	var h := _hoc_toi_cong()
	var tn := h.tn
	bang(h.gia("sd"), 20, "điểm đầu giá 20")
	dung(h.cong_diem("sd"), "cộng được")
	bang(h.tn, tn - 20, "trừ đúng giá")
	bang(h.gia("sd"), 30, "điểm sau đắt hơn")
	bang(h.gia("hp"), 20, "chỉ số khác giữ giá")
	bang(h.chi_so().sd, 11, "sức đánh lên một")
	bang(h.buoc, "xong", "cộng một điểm là xong buổi")
	dung(not h.cong_diem("yc"), "chỉ số chưa mở")
	while h.cong_diem("hp"):
		pass
	dung(h.tn >= 0 and h.tn < h.gia("hp"), "hết điểm thì dừng, không âm")

func kiem_chua_toi_luc_thi_chua_cong_duoc() -> void:
	var h := _moi()
	h.tn = 500
	dung(not h.cong_diem("sd"), "chưa học tới bài cộng điểm")

func kiem_luu_roi_doc_lai_dung_moi_buoc() -> void:
	_don()
	var h := _moi()
	var viec := [["toi-san"], ["noi-thay"], ["noi-ban", HoSo.BAN_HOC[1]], ["noi-ban", HoSo.BAN_HOC[0]], ["noi-ban", HoSo.BAN_HOC[2]], ["noi-ban", HoSo.BAN_HOC[3]], ["noi-thay"], ["trung-moc"]]
	for v in viec:
		h.callv("su", v)
		dung(HoSo.luu(h, TEP), "lưu được")
		var d := HoSo.doc(TEP)
		dung(d.hs != null and d.hs.ra() == h.ra(), "đọc lại sau %s" % [v])
	_don()

func kiem_tai_lai_khong_nhan_thuong_hai_lan() -> void:
	_don()
	var h := _hoc_toi_cong()
	var tn := h.tn
	for i in 4:
		HoSo.luu(h, TEP)
		h = HoSo.doc(TEP).hs
		h.su("noi-thay")
	bang(h.tn, tn, "tải lại bốn lần vẫn một phần thưởng")
	_don()

func kiem_dut_giua_chung_van_con_ban_luu() -> void:
	_don()
	var h := _moi()
	HoSo.luu(h, TEP)
	h.su("toi-san")
	HoSo.luu(h, TEP)
	# Tắt máy khi đang ghi tệp tạm: tệp chính còn nguyên
	_ghi(".tam", '{"ban":1,"ten":')
	bang(HoSo.doc(TEP).hs.buoc, "gap-thay", "tệp tạm dở không ảnh hưởng")
	# Tắt máy giữa hai lần đổi tên: tệp chính vắng, tệp tạm đã đủ
	h.su("noi-thay")
	_ghi(".tam", JSON.stringify(h.ra()))
	DirAccess.remove_absolute(TEP)
	bang(HoSo.doc(TEP).hs.buoc, "lam-quen", "lấy tệp tạm đã ghi đủ")
	_don()

func kiem_tep_hong_thi_lay_ban_truoc_va_giu_tep_hong() -> void:
	_don()
	var h := _moi()
	HoSo.luu(h, TEP)
	h.su("toi-san")
	HoSo.luu(h, TEP)
	_ghi("", "%%% hỏng")
	var d := HoSo.doc(TEP)
	dung(d.hs != null, "lấy được bản trước")
	bang(d.nguon, "cu", "báo là lấy từ bản trước")
	bang(FileAccess.get_file_as_string(TEP + ".hong"), "%%% hỏng", "tệp hỏng được giữ lại")
	HoSo.luu(d.hs, TEP)
	bang(HoSo.doc(TEP).nguon, "chinh", "lưu lại thì về bình thường")
	_don()

func kiem_ban_luu_moi_hon_khong_bi_ghi_de() -> void:
	_don()
	var x := _moi().ra()
	x.ban = HoSo.BAN + 1
	var chu := JSON.stringify(x)
	_ghi("", chu)
	var d := HoSo.doc(TEP)
	dung(d.hs == null and d.nguon == "moi-hon", "không đọc bừa bản lưu mới hơn")
	dung(not HoSo.luu(_moi(), TEP), "không ghi đè bản lưu mới hơn")
	bang(FileAccess.get_file_as_string(TEP), chu, "tệp còn nguyên")
	_don()

func kiem_so_lieu_sai_bi_tu_choi() -> void:
	var tot := _hoc_toi_cong().ra()
	dung(HoSo.vao(JSON.parse_string(JSON.stringify(tot))) != null, "bản tốt đọc được")
	for s in [["tn", 999999], ["tn", -5], ["sm", 5], ["buoc", "la"], ["lang", "x"], ["toc", "hyugaa"], ["phai", 3], ["kieu_toc", 9], ["cong", {"sd": 50}], ["cong", []], ["quen", ["x"]], ["thuong", []], ["thuong", {}], ["danh", -1], ["ten", ""], ["ten", null]]:
		var x: Dictionary = tot.duplicate(true)
		x[s[0]] = s[1]
		dung(HoSo.vao(JSON.parse_string(JSON.stringify(x))) == null, "phải từ chối %s" % [s])
	for k in tot:
		var x: Dictionary = tot.duplicate(true)
		x.erase(k)
		dung(HoSo.vao(x) == null, "thiếu mục %s" % k)
	dung(HoSo.vao([]) == null and HoSo.vao(null) == null, "không phải hồ sơ")

func kiem_chua_co_ban_luu() -> void:
	_don()
	var d := HoSo.doc(TEP)
	dung(d.hs == null and d.nguon == "", "lần đầu mở game")

func kiem_ban_moi_hon_nam_o_tep_phu_cung_duoc_giu() -> void:
	for duoi in [".tam", ".cu"]:
		for co_chinh in [true, false]:
			_don()
			if co_chinh:
				HoSo.luu(_moi(), TEP)
			var x := _moi().ra()
			x.ban = HoSo.BAN + 1
			var chu := JSON.stringify(x)
			_ghi(duoi, chu)
			bang(HoSo.doc(TEP).nguon, "moi-hon", "đọc khi bản mới hơn ở %s" % duoi)
			dung(not HoSo.luu(_moi(), TEP), "không lưu đè khi bản mới hơn ở %s" % duoi)
			bang(FileAccess.get_file_as_string(TEP + duoi), chu, "tệp %s còn nguyên" % duoi)
	_don()
