extends RefCounted
## HV-03. Trọng tài gửi danh sách những người còn trụ, không bốc thăm người đỗ.
const SO_DAU := 10
const SO_TRU := 3
const GIOI_HAN := 10

## Chỉ dùng ở mốc dự thi. Nhiệm vụ giữa hai kỳ vẫn mở nếu đã dự kỳ trước.
static func duoc_thi(h: HoSo, ky: int) -> bool:
	return ky == h.ky_da_qua + 1 and h.cho_chon.is_empty()

static func duoc_di_tiep(h: HoSo, sau_ky: int) -> bool:
	return sau_ky <= h.ky_da_qua or (duoc_thi(h, sau_ky) and not h.tran_truot.is_empty())

static func _con_lai(h: HoSo, ds: Array) -> Array:
	var con := []
	for ma in ds:
		if ma is String and ma.strip_edges() == ma and ma != "" and ma not in h.co_ban and ma not in con:
			con.append(ma)
	return con

static func _rut(con: Array, so_luong: int, rng: RandomNumberGenerator) -> Array:
	var moi := []
	for i in so_luong:
		var ma = con.pop_at(rng.randi_range(0, con.size()-1))
		moi.append(ma)
	return moi

## Chỉ nhận hai mã khác nhau trong bộ đã lưu của kỳ vừa đỗ.
static func chon_thuat(h: HoSo, ky: int, chon: Array) -> bool:
	if ky != h.ky_da_qua or h.cho_chon.size() != 3 or chon.size() != 2:
		return false
	if chon[0] == chon[1] or h.co_ban.size() + 2 > GIOI_HAN:
		return false
	for ma in chon:
		if ma not in h.cho_chon or ma in h.co_ban:
			return false
	h.co_ban.append_array(chon)
	h.cho_chon.clear()
	return true

static func tot_nghiep(h: HoSo, ma_tran: String, dat: bool, ds: Array, rng: RandomNumberGenerator) -> Dictionary:
	if not duoc_thi(h, 1):
		return {"ly_do":"da-tot-nghiep"}
	if ma_tran.strip_edges().is_empty() or ma_tran in h.tran_truot:
		return {"ly_do":"tran-khong-hop-le"}
	if not dat:
		h.tran_truot.append(ma_tran)
		return {"ly_do":"truot"}
	var con := _con_lai(h, ds)
	if con.is_empty():
		return {"ly_do":"thieu-thuat-moi"}
	var hoc := _rut(con, 1, rng)
	h.co_ban.append_array(hoc)
	h.ky_da_qua = 1
	h.tran_truot.clear()
	h.thuat_muon.clear()
	h.vu_khi_tap = ""
	return {"ly_do":"tot-nghiep", "hoc":hoc, "canh":"vet-nut-tren-chuong"}

## Một trận gồm mã người chơi -> hồ sơ. Kiểm cả nhóm trước khi trao bất kỳ phần thưởng nào.
static func xet_nhom(ky: int, ma_tran: String, nhom: Dictionary, con_tru: Array,
		ds: Array, rng: RandomNumberGenerator) -> Dictionary:
	if ky < 2 or ma_tran.strip_edges().is_empty() or nhom.size() != SO_DAU:
		return {"ly_do":"sai-tran"}
	var da_gap := []
	for id in nhom:
		var h = nhom[id]
		if not id is String or id.strip_edges().is_empty() or not h is HoSo or h in da_gap:
			return {"ly_do":"sai-danh-sach"}
		if not duoc_thi(h, ky) or ma_tran in h.tran_truot:
			return {"ly_do":"khong-du-dieu-kien"}
		da_gap.append(h)
	var ung_vien := {}
	for id in con_tru:
		if not nhom.has(id) or ung_vien.has(id):
			return {"ly_do":"sai-nguoi-tru"}
		ung_vien[id] = _con_lai(nhom[id], ds)
	if con_tru.size() != SO_TRU:
		return {"ly_do":"dang-dau" if con_tru.size() > SO_TRU else "cho-phan-xu"}
	for id in con_tru:
		if nhom[id].co_ban.size() + 2 > GIOI_HAN:
			# Chưa chốt cách xử lý khi chỉ còn một chỗ. Không tự chia đôi thưởng.
			return {"ly_do":"cho-quy-dinh-moc-muoi"}
		if ung_vien[id].size() < 2:
			return {"ly_do":"thieu-thuat-moi"}
	var hoc := {}
	var de_cu := {}
	var truot := []
	for id in nhom:
		var h: HoSo = nhom[id]
		if id in ung_vien:
			h.ky_da_qua = ky
			h.tran_truot.clear()
			if ung_vien[id].size() == 2:
				hoc[id] = ung_vien[id]
				h.co_ban.append_array(hoc[id])
			else:
				h.cho_chon = _rut(ung_vien[id], 3, rng)
				de_cu[id] = h.cho_chon.duplicate()
		else:
			h.tran_truot.append(ma_tran)
			truot.append(id)
	return {"ly_do":"xong", "hoc":hoc, "cho_chon":de_cu, "truot":truot}

## Trọng tài cung cấp hai ảnh chụp danh sách trước và sau cùng một nhịp loại.
## Khi còn dưới ba, giữ chỗ người còn trụ. Chỉ người bị loại ở nhịp đó đấu phụ.
static func xu_hoa(nhom: Dictionary, truoc: Array, sau: Array, thang_phu: Array) -> Dictionary:
	if nhom.size() != SO_DAU or truoc.size() <= SO_TRU or sau.size() >= SO_TRU:
		return {"ly_do":"khong-phai-hoa"}
	var phu := {}
	for id in truoc:
		if id not in nhom or phu.has(id):
			return {"ly_do":"sai-danh-sach"}
		phu[id] = true
	for id in sau:
		if not phu.erase(id):
			return {"ly_do":"sai-nguoi-tru"}
	var thieu := SO_TRU - sau.size()
	if thang_phu.is_empty():
		return {"ly_do":"dau-phu", "thi":phu.keys(), "so_suat":thieu}
	if thang_phu.size() != thieu:
		return {"ly_do":"sai-so-suat"}
	for id in thang_phu:
		if not phu.erase(id):
			return {"ly_do":"sai-nguoi-dau-phu"}
	return {"ly_do":"du-ba","con_tru":sau + thang_phu}
