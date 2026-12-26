extends RefCounted
## HV-01. Một hồ sơ cho mỗi học viên. Chỉ gọi với kết quả đã được trọng tài xác nhận.
## Danh sách cơ bản do kỳ thi cung cấp, không lấy từ trang bị hay thuật mượn.
const GIOI_HAN := 10

static func xet(ho_so: Dictionary, ma_tran: String, dat: bool, danh_sach: Array,
		ti_le: float, rng: RandomNumberGenerator) -> Dictionary:
	if ma_tran.strip_edges().is_empty():
		return {"ly_do": "thieu-ma"}
	var da_xet: Dictionary = ho_so.get("tran_da_xet", {})
	if da_xet.has(ma_tran):
		return {"ly_do": "da-xet"}
	var so_dat: int = ho_so.get("so_dat", 0)
	var da_hoc: Array = ho_so.get("co_ban", [])
	var ket_qua := {"ly_do": "truot"}
	if dat and da_hoc.size() >= GIOI_HAN:
		ket_qua.ly_do = "du-muoi"
	elif dat:
		var con_lai: Array[String] = []
		for ma in danh_sach:
			if ma is String and not ma.strip_edges().is_empty() and ma not in da_hoc and ma not in con_lai:
				con_lai.append(ma)
		if con_lai.is_empty():
			return {"ly_do": "thieu-thuat-moi"}
		# Lần đầu không phụ thuộc tỷ lệ. Lỗi cấu hình không tiêu lượt.
		if so_dat > 0 and not (ti_le > 0.0 and ti_le < 1.0):
			return {"ly_do": "thieu-ti-le"}
		if so_dat == 0 or rng.randf() < ti_le:
			var ma_moi := con_lai[rng.randi_range(0, con_lai.size()-1)]
			da_hoc.append(ma_moi)
			ho_so.co_ban = da_hoc
			ket_qua = {"ly_do": "hoc", "thuat": ma_moi}
		else:
			ket_qua.ly_do = "dat-chua-nhan"
	da_xet[ma_tran] = ket_qua.ly_do
	ho_so.tran_da_xet = da_xet
	ho_so.so_dat = so_dat + int(dat)
	return ket_qua
