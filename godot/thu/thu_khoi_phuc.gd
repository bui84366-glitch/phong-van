extends Bai
## Kiểm độc lập với tệp thử riêng. Không dùng đường dẫn mặc định của người chơi.
func kiem_du_phong_moi_hon_va_ghi_de() -> void:
	var m = preload("res://thu/thu_ho_so.gd").new()
	m.TEP = "user://pv-kiem-bien-%d.json" % Time.get_ticks_usec()
	var h: HoSo = m._moi()
	for duoi in [".tam", ".cu"]:
		m._don()
		m._ghi("", JSON.stringify(h.ra()))
		var khac: Dictionary = h.ra()
		khac.ban = HoSo.BAN + 1
		var du_lieu := JSON.stringify(khac)
		m._ghi(duoi, du_lieu)
		bang(HoSo.doc(m.TEP).nguon, "moi-hon", "cần nhận ra phiên bản mới ở " + duoi)
		dung(not HoSo.luu(h, m.TEP), "không ghi đè phiên bản mới")
		bang(FileAccess.get_file_as_string(m.TEP + duoi) == du_lieu, true, "giữ dữ liệu ở " + duoi)
	m._don()

func kiem_sao_luu_tien_do_moi_hon() -> void:
	var m = preload("res://thu/thu_ho_so.gd").new()
	m.TEP = "user://pv-kiem-bien-%d.json" % Time.get_ticks_usec()
	var h: HoSo = m._moi()
	dung(HoSo.luu(h, m.TEP), "ghi trạng thái đầu")
	var cu := FileAccess.get_file_as_string(m.TEP)
	h.su("toi-san")
	dung(HoSo.luu(h, m.TEP), "ghi trạng thái tiếp")
	var moi := FileAccess.get_file_as_string(m.TEP)
	m._ghi("", cu)
	m._ghi(".cu", moi)
	bang(HoSo.doc(m.TEP).hs.buoc, "gap-thay", "lấy tiến độ hợp lệ mới hơn")
	m._don()

func kiem_ngat_luc_cho_thuong() -> void:
	var m = preload("res://thu/thu_ho_so.gd").new()
	m.TEP = "user://pv-kiem-bien-%d.json" % Time.get_ticks_usec()
	var h: HoSo = m._moi()
	h.su("toi-san")
	h.su("noi-thay")
	for b in HoSo.BAN_HOC:
		h.su("noi-ban", b)
	dung(HoSo.luu(h, m.TEP), "lưu khi chờ nhận")
	h = HoSo.doc(m.TEP).hs
	bang(h.buoc, "bao-thay", "qua tải lại vẫn chờ nhận thưởng")
	for i in 6:
		h.su("noi-thay")
	m._ghi(".tam", "{")
	h = HoSo.doc(m.TEP).hs
	bang(h.tn, 0, "thưởng chưa lưu không bị ghi một nửa")
	h.su("noi-thay")
	dung(HoSo.luu(h, m.TEP), "lưu sau khi nhận")
	for i in 6:
		h = HoSo.doc(m.TEP).hs
		h.su("noi-thay")
		bang(h.tn, int(SucManh.diem("HV").truyen), "đúng một lần")
	m._don()
