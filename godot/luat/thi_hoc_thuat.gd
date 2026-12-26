extends RefCounted
## HV-02. Trọng tài gửi danh sách những người còn trụ, không bốc thăm người đỗ.
const SO_DAU := 10
const SO_TRU := 3
const GIOI_HAN := 10

## Chỉ dùng ở mốc dự thi. Nhiệm vụ giữa hai kỳ vẫn mở nếu đã dự kỳ trước.
static func duoc_thi(h: HoSo, ky: int) -> bool:
	return ky == h.ky_da_qua + 1

static func duoc_di_tiep(h: HoSo, sau_ky: int) -> bool:
	return sau_ky <= h.ky_da_qua or (duoc_thi(h, sau_ky) and not h.tran_truot.is_empty())

static func _con_lai(h: HoSo, ds: Array) -> Array:
	var con := []
	for ma in ds:
		if ma is String and ma.strip_edges() == ma and ma != "" and ma not in h.co_ban and ma not in con:
			con.append(ma)
	return con

static func _do(h: HoSo, con: Array, so_luong: int, rng: RandomNumberGenerator) -> Array:
	var moi := []
	for i in so_luong:
		var ma = con.pop_at(rng.randi_range(0, con.size()-1))
		h.co_ban.append(ma)
		moi.append(ma)
	h.ky_da_qua += 1
	h.tran_truot.clear()
	return moi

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
	var hoc := _do(h, con, 1, rng)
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
	var truot := []
	for id in nhom:
		var h: HoSo = nhom[id]
		if id in ung_vien:
			hoc[id] = _do(h, ung_vien[id], 2, rng)
		else:
			h.tran_truot.append(ma_tran)
			truot.append(id)
	return {"ly_do":"xong", "hoc":hoc, "truot":truot}
