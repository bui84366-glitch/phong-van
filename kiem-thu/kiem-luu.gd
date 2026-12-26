extends SceneTree
## Kiểm K04–K07 ở tầng hồ sơ. Chỉ dùng thư mục tạm của bài thử.
var loi: Array[String] = []
var tep := ""

func kiem(dung: bool, mo_ta: String) -> void:
	if not dung:
		loi.append(tep + " · " + mo_ta)

func doc_lai(h: HoSo) -> HoSo:
	kiem(HoSo.luu(h, tep), "ghi thất bại ở " + h.buoc)
	var ket_qua := HoSo.doc(tep)
	kiem(ket_qua.nguon == "chinh", "không đọc được tệp vừa ghi")
	if ket_qua.hs == null:
		return h  # đã ghi lỗi, vẫn kiểm các bước sau
	kiem(ket_qua.hs.ra() == h.ra(), "đổi dữ liệu sau mở lại ở " + h.buoc)
	return ket_qua.hs

func thu(toc: String, phai: String) -> void:
	var h := HoSo.new()
	h.ten = "Hạ Phong" if phai == "nam" else "Tiểu Mai"
	h.chon_lang(HoSo.bang.toc[toc].lang)
	h.toc = toc
	h.phai = phai
	kiem(h.loi_tao() == "", "không tạo được hồ sơ thử")
	h.su("toi-san")
	h.su("noi-thay")
	for ai in ["kinh", "la", "mai", "la"]:
		h.su("noi-ban", ai)
	h = doc_lai(h)
	kiem(h.buoc == "lam-quen" and h.quen.size() == 2 and "kinh" in h.quen and "la" in h.quen,
		"K04 · phải nhớ đúng hai bạn, bỏ khách và lượt trùng")
	for ai in ["kinh", "dau", "bim"]:
		h.su("noi-ban", ai)
	kiem(h.buoc == "bao-thay" and h.quen.size() == 4, "K05 · chưa đủ bốn bạn")
	h.su("noi-thay")
	var tn := h.tn
	h.su("noi-thay")
	h = doc_lai(h)
	kiem(h.buoc == "danh-moc" and tn > 0 and h.tn == tn and h.thuong == ["bai-1"],
		"K05 · thưởng bài một phải đúng một lần")
	for i in 9:
		h.su("trung-moc")
	h = doc_lai(h)
	h.su("noi-thay")
	kiem(h.buoc == "danh-moc" and h.danh == 9 and h.tn == tn, "K06 · mốc chín đòn")
	h.su("trung-moc")
	h.su("trung-moc")
	kiem(h.buoc == "tra-moc" and h.danh == 10, "K06 · không được tính quá mười")
	h.su("noi-thay")
	var sau := h.tn
	h.su("noi-thay")
	kiem(sau > tn and sau == h.tn and h.thuong == ["bai-1", "bai-2"], "K07 · sai thưởng bài hai")
	var gia := h.gia("hp")
	kiem(h.cong_diem("hp"), "K07 · cộng điểm lần đầu")
	h = doc_lai(doc_lai(h))
	kiem(h.buoc == "xong" and h.cong.hp == 1 and h.tn == sau - gia, "K07 · sai số dư sau hai lượt mở")
	while h.tn >= h.gia("hp"):
		var truoc := h.tn
		if not h.cong_diem("hp") or h.tn >= truoc:
			kiem(false, "K07 · chi phí không giảm số dư")
			return
	var con := h.tn
	kiem(not h.cong_diem("hp") and h.tn == con and con >= 0, "K07 · cho chi quá số dư")

func _init() -> void:
	var thu_muc := DirAccess.create_temp("phong-van-kiem")
	if thu_muc == null:
		printerr("Không tạo được thư mục tạm")
		quit(1)
		return
	var dem := 0
	var lang := {}
	for toc in HoSo.bang.toc:
		lang[HoSo.bang.toc[toc].lang] = true
		for phai in ["nam", "nu"]:
			dem += 1
			tep = thu_muc.get_current_dir().path_join("kiem-%d.json" % dem)
			thu(toc, phai)
	kiem(lang.size() == 5 and dem == 36, "cần đủ 5 làng, 18 tộc và 2 lựa chọn")
	for dong in loi:
		printerr(dong)
	print("K04–K07 · %d hồ sơ thử · %d lỗi" % [dem, loi.size()])
	quit(0 if loi.is_empty() else 1)
