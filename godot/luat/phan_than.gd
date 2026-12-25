class_name PhanThan
## Phân thân. Luật ở ../PHAN-THAN.md mục 2. Chưa làm, mới có khung để luật nền chạy.

class BanSao extends DiChuyen.Nguoi:
	var id := 0
	var that := false

static func goi(_w: Tran, _id: String, _cap: Dictionary) -> void:
	pass
static func bam_lan_hai(_w: Tran, _id: String) -> bool:
	return false
static func doi_cho(_w: Tran) -> bool:
	return false
static func buoc(_w: Tran) -> void:
	pass
static func danh_duoc(_w: Tran) -> Array:
	return []
static func nhin_nham(w: Tran, e: Tran.QuaiTran) -> void:
	e.giu = w.p.id if w.c.is_empty() and not w.p.id == e.giu else e.giu
static func trung_don(_w: Tran, _m) -> bool:
	return false
static func quet(_w: Tran, _loc: Callable) -> void:
	pass
static func tan_het(_w: Tran) -> void:
	pass
