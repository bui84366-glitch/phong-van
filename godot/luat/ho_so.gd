class_name HoSo
## Hồ sơ của một học viên: tạo nhân vật, bước học, thưởng, điểm tiềm năng và bản lưu.
## Bước học và phần thưởng nằm chung một tệp, ghi một lần, nên tắt máy lúc nào cũng không mất lẻ hay nhân đôi.

const BAN := 1
const NOI := "user://ho-so.json"
const BUOC := ["toi-san", "gap-thay", "lam-quen", "bao-thay", "danh-moc", "tra-moc", "cong-diem", "xong"]
const BAN_HOC := ["la", "dau", "kinh", "bim"]
const SO_DON := 10              ## số đòn trúng mộc nhân để qua bài hai
const THUONG := {"bai-1": "bao-thay", "bai-2": "tra-moc"}   ## bài -> bước trả bài
const CONG := ["hp", "ck", "sd"]
const KIEU_TOC := 3

static var bang: Dictionary = JSON.parse_string(FileAccess.get_file_as_string("res://du-lieu/lang.json"))

# HV-02. Mốc thi tách khỏi bước truyện và quyền dùng tạm ở học viện.
var ky_da_qua := 0
var tran_truot := []
var co_ban := []
var cho_chon := []
var thuat_muon := []
var vu_khi_tap := ""

var ten := ""
var lang := ""
var toc := ""
var phai := "nam"
var kieu_toc := 0
var buoc := "toi-san"
var quen: Array = []
var danh := 0
var sm := int(SucManh.DAU)
var tn := 0
var cong := {hp = 0, ck = 0, sd = 0}
var thuong: Array = []
var so := 0                     ## số thứ tự lần lưu; bản cũ không có thì là 0

# ---- Tạo nhân vật
func chon_lang(l: String) -> void:
	if l != lang:
		lang = l
		toc = ""

static func loi_ten(t: String) -> String:
	t = t.strip_edges()
	if t.length() < 2 or t.length() > 12:
		return "Tên dài từ 2 đến 12 chữ"
	if t.contains("  "):
		return "Tên chỉ cách nhau một dấu cách"
	for i in t.length():
		var c := t[i]
		if not (c == " " or c >= "0" and c <= "9" or c.to_upper() != c.to_lower()):
			return "Tên chỉ gồm chữ và số"
	return ""

func loi_tao() -> String:
	if loi_ten(ten):
		return loi_ten(ten)
	if not bang.lang.has(lang):
		return "Hãy chọn làng"
	if not bang.toc.has(toc) or bang.toc[toc].lang != lang:
		return "Hãy chọn gia tộc"
	if not phai in ["nam", "nu"] or kieu_toc < 0 or kieu_toc >= KIEU_TOC:
		return "Hãy chọn dáng nhân vật"
	return ""

# ---- Buổi học
## Báo một việc vừa làm. Việc sai lúc thì bỏ qua. Trả true khi sang bước mới.
func su(viec: String, ai := "") -> bool:
	var cu := buoc
	match [viec, buoc]:
		["toi-san", "toi-san"]: buoc = "gap-thay"
		["noi-thay", "gap-thay"]: buoc = "lam-quen"
		["noi-ban", "lam-quen"]:
			if ai in BAN_HOC and not ai in quen:
				quen.append(ai)
			if quen.size() == BAN_HOC.size():
				buoc = "bao-thay"
		["noi-thay", "bao-thay"]:
			_thuong("bai-1")
			buoc = "danh-moc"
		["trung-moc", "danh-moc"]:
			danh += 1
			if danh >= SO_DON:
				buoc = "tra-moc"
		["noi-thay", "tra-moc"]:
			_thuong("bai-2")
			buoc = "cong-diem"
	return buoc != cu

func _thuong(bai: String) -> void:
	if bai in thuong:
		return
	thuong.append(bai)
	sm += SucManh.diem("HV").truyen
	tn += SucManh.diem("HV").truyen

func gia(k: String) -> int:
	return 20 + 10 * int(cong[k])

func cong_diem(k: String) -> bool:
	if not k in CONG or not buoc in ["cong-diem", "xong"] or tn < gia(k):
		return false
	tn -= gia(k)
	cong[k] += 1
	buoc = "xong"
	return true

func chi_so() -> Dictionary:
	var r := {}
	for k in CONG:
		r[k] = int(Bang.du.chi_so[k].goc + Bang.du.chi_so[k].them * cong[k])
	return r

# ---- Bản lưu
func ra() -> Dictionary:
	var r := {ban = BAN, ten = ten.strip_edges(), lang = lang, toc = toc, phai = phai, kieu_toc = kieu_toc, buoc = buoc, quen = quen.duplicate(),
		danh = danh, sm = sm, tn = tn, cong = cong.duplicate(), thuong = thuong.duplicate()}
	if so > 0:                                              # chưa từng lưu thì không có mục này, giống bản cũ
		r.so = so
	if ky_da_qua or tran_truot or thuat_muon or vu_khi_tap or co_ban:
		r.thi = {ky = ky_da_qua, truot = tran_truot.duplicate(), hoc = co_ban.duplicate(),
			muon = thuat_muon.duplicate(), tap = vu_khi_tap}
		if not cho_chon.is_empty():
			r.thi.chon = cho_chon.duplicate()
	return r

static func _nguyen(x) -> bool:
	return (x is int or x is float) and x == floorf(x) and x >= 0 and x < 1e15

## Đọc từ dữ liệu đã lưu. Có chỗ nào không khớp luật thì trả null, không đoán.
static func vao(d) -> HoSo:
	if not d is Dictionary or not d.has_all(["ban", "ten", "lang", "toc", "phai", "kieu_toc", "buoc", "quen", "danh", "sm", "tn", "cong", "thuong"]):
		return null
	for k in ["ban", "kieu_toc", "danh", "sm", "tn"]:
		if not _nguyen(d[k]): return null
	for k in ["ten", "lang", "toc", "phai", "buoc"]:
		if not d[k] is String: return null
	if d.ban != BAN or not d.quen is Array or not d.thuong is Array or not d.cong is Dictionary or d.cong.size() != CONG.size() or not d.cong.has_all(CONG):
		return null
	if d.has("so") and not _nguyen(d.so): return null
	var h := HoSo.new()
	h.so = int(d.get("so", 0))
	if d.has("thi"):
		var t = d.thi
		if not t is Dictionary or not _nguyen(t.get("ky")) or not t.get("tap") is String:
			return null
		for k in ["truot", "hoc", "muon"]:
			if not t.get(k) is Array: return null
			var thay := {}
			for ma in t[k]:
				if not ma is String or ma.strip_edges().is_empty() or thay.has(ma): return null
				thay[ma] = true
		h.ky_da_qua = int(t.ky)
		var chon = t.get("chon", [])
		if not chon is Array: return null
		var so_thuat := maxi(0, 2*h.ky_da_qua-1)
		if not chon.is_empty():
			if h.ky_da_qua < 2 or chon.size() != 3 or not t.truot.is_empty(): return null
			for ma in chon:
				if not ma is String or ma.strip_edges().is_empty() or ma in t.hoc or ma in h.cho_chon: return null
				h.cho_chon.append(ma)
		if so_thuat > 10 or t.hoc.size() + (2 if not chon.is_empty() else 0) != so_thuat: return null
		if h.ky_da_qua > 0 and (not t.muon.is_empty() or t.tap != ""): return null
		h.tran_truot = t.truot.duplicate()
		h.co_ban = t.hoc.duplicate()
		h.thuat_muon = t.muon.duplicate()
		h.vu_khi_tap = t.tap
	h.ten = d.ten
	h.lang = d.lang
	h.toc = d.toc
	h.phai = d.phai
	h.kieu_toc = int(d.kieu_toc)
	h.buoc = d.buoc
	h.danh = int(d.danh)
	h.sm = int(d.sm)
	h.tn = int(d.tn)
	var i := BUOC.find(h.buoc)
	if h.loi_tao() or i < 0:
		return null
	# Bạn đã quen, số đòn và phần thưởng phải khớp với bước đang học
	for b in d.quen:
		if not b in BAN_HOC or b in h.quen: return null
		h.quen.append(b)
	var lam_quen := BUOC.find("lam-quen")
	if h.quen.size() == BAN_HOC.size() if i <= lam_quen else h.quen.size() != BAN_HOC.size(): return null
	if i < lam_quen and h.quen: return null
	var moc := BUOC.find("danh-moc")
	if h.danh != 0 if i < moc else h.danh >= SO_DON if i == moc else h.danh != SO_DON: return null
	for b in THUONG:
		if (b in d.thuong) != (i > BUOC.find(THUONG[b])): return null
		if b in d.thuong: h.thuong.append(b)
	if d.thuong.size() != h.thuong.size(): return null
	# Điểm còn lại cộng điểm đã tiêu phải bằng đúng số được thưởng
	var tieu := 0
	for k in CONG:
		if not _nguyen(d.cong[k]) or d.cong[k] > 1e6: return null
		var n := int(d.cong[k])
		h.cong[k] = n
		tieu += 20 * n + 5 * n * (n - 1)
	var duoc: int = SucManh.diem("HV").truyen * h.thuong.size()
	if h.sm != int(SucManh.DAU) + duoc or h.tn + tieu != duoc or (tieu > 0) != (h.buoc == "xong"):
		return null
	return h

static func _tep(noi: String):
	if not FileAccess.file_exists(noi):
		return null
	var j := JSON.new()
	return j.data if j.parse(FileAccess.get_file_as_string(noi)) == OK else null

static func _moi_hon(d) -> bool:
	return d is Dictionary and _nguyen(d.get("ban")) and d.ban > BAN

const DUOI := [["", "chinh"], [".tam", "tam"], [".cu", "cu"]]    ## thứ tự ưu tiên khi số lần lưu bằng nhau

## Đọc cả ba tệp: [{duoi, nguon, d, hs}], hs là null nếu tệp không dùng được.
static func _doc_het(noi: String) -> Array:
	var r := []
	for v in DUOI:
		var d = _tep(noi + v[0])
		r.append({duoi = v[0], nguon = v[1], d = d, hs = vao(d)})
	return r

## Tệp hợp lệ có số lần lưu lớn nhất, bằng nhau thì lấy tệp đứng trước. Không có thì null.
static func _tot(r: Array):
	var t = null
	for e in r:
		if e.hs and (t == null or e.hs.so > t.hs.so):
			t = e
	return t

## {hs, nguon}. nguon: "chinh", "tam" hoặc "cu" là đọc từ đâu, "moi-hon" là có tệp của game mới hơn, "hong" là hỏng hết, "" là chưa có.
static func doc(noi := NOI) -> Dictionary:
	var r := _doc_het(noi)
	for e in r:
		if _moi_hon(e.d):
			return {hs = null, nguon = "moi-hon"}
	if r[0].hs == null and FileAccess.file_exists(noi):     # giữ tệp hỏng lại để còn cứu được
		DirAccess.copy_absolute(noi, noi + ".hong")
	var t = _tot(r)
	if t:
		return {hs = t.hs, nguon = t.nguon}
	return {hs = null, nguon = "hong" if FileAccess.file_exists(noi) or FileAccess.file_exists(noi + ".cu") else ""}

## Ghi ra tệp .moi, đọc lại thấy đúng rồi mới thay. Bản tốt nhất đang có luôn được giữ ở .cu, không bao giờ bị bản kém hơn đè.
static func luu(h: HoSo, noi := NOI) -> bool:
	var r := _doc_het(noi)
	for e in r:
		if _moi_hon(e.d):
			return false
	var t = _tot(r)
	var so_cu := h.so
	h.so = maxi(h.so, t.hs.so if t else 0) + 1
	var f := FileAccess.open(noi + ".moi", FileAccess.WRITE)
	if f == null:
		h.so = so_cu
		return false
	f.store_string(JSON.stringify(h.ra(), "\t"))
	f.close()
	var ok := vao(_tep(noi + ".moi")) != null
	if ok and r[0].d != null and r[0].hs == null and not FileAccess.file_exists(noi + ".hong"):
		DirAccess.copy_absolute(noi, noi + ".hong")         # tệp chính hỏng thì giữ lại trước khi thay
	if ok and t and t.nguon != "cu":
		ok = DirAccess.rename_absolute(noi + t.duoi, noi + ".cu") == OK
	ok = ok and DirAccess.rename_absolute(noi + ".moi", noi) == OK
	if not ok:
		h.so = so_cu
	return ok
