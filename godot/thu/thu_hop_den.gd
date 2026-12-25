extends Bai
## Kiểm hộp đen luật bản sao theo ../PHAN-THAN.md mục 2. Chỉ đi qua Tran.buoc và các hàm sẵn có của Tran,
## chỉ đọc w.c và các trường id, that, x, y, hp của bản sao. Viết trước mã, phải trượt trên khung rỗng.
## Quy ước tạm: "Thể thuật" là p.sd. Sự kiện "trung" do bản sao gây ra có tu = mã bản sao.
## Không kiểm người chơi làm gì khi ra đòn chung.

const ANH := "phan-than"
const BONG := "phan-than-bong"
const DO := "bài dừng trước dòng cuối: lỗi chạy hoặc điều kiện trước đó hỏng"

var nhat: Array = []   ## mọi sự kiện đã nhận, có thêm _t
var thay_ma := {}      ## mã các bản sao từng thấy còn sống

func mo() -> void:
	loi.append(DO)

func xong() -> void:
	loi.erase(DO)

# ---- Dựng sân
func san_phang() -> Dictionary:
	return {rong = 3000.0, cao = 900.0, bac = [{a = 0.0, b = 3000.0, y = 600.0}], vach = [], cay = [], nuoc = []}

func san_bac() -> Dictionary:
	var s := san_phang()
	s.bac.append({a = 900.0, b = 1100.0, y = 450.0})
	return s

func tao(thuat: Dictionary, o: Array, san := {}, x := 1000.0, y := 600.0) -> Tran:
	nhat.clear()      # trận mới, bỏ dữ liệu của trận trước
	thay_ma.clear()
	return Tran.new({san = san if not san.is_empty() else san_phang(), x = x, y = y, thuat = thuat, o = o, hat = 7})

## Quái làm bao cát: máu rất nhiều, đánh rất nhẹ, mặc định đứng choáng mãi không ra đòn.
func bao_cat(w: Tran, x: float, dung_yen := true) -> Tran.QuaiTran:
	var e := w.them({kieu = "dung", x = x, y = 600.0, sm = SucManh.DAU})
	e.max = 1000000
	e.hp = e.max
	e.sat = 1
	if dung_yen:
		e.tt = "choang"
		e.ts = 1e6
	return e

func dan_tren_dau(w: Tran, x: float, tu: Tran.QuaiTran) -> void:
	w.d.append({id = "dan-thu", nguon = "ban", x = x, y = w.p.y - 205, vx = 0.0, vy = 520.0, ta = false, tu = tu, sat = 5.0, t = 3.0})

# ---- Chạy
func song(w: Tran) -> Array:
	var ra := []
	for b in w.c:
		if b != null and (b.get("hp") == null or b.get("hp") > 0):
			ra.append(b)
	return ra

func buoc(w: Tran, i := {}) -> Array:
	var ra: Array = w.buoc(i)
	for e in ra:
		e["_t"] = w.t
	for b in song(w):
		thay_ma[b.get("id")] = true
	nhat.append_array(ra)
	return ra

func chay(w: Tran, giay: float, i := {}) -> Array:
	var ra := []
	for n in roundi(giay * 60):
		ra.append_array(buoc(w, i if n == 0 else {}))
	return ra

func cho_den(w: Tran, t: float) -> void:
	var n := 0
	while w.t < t - 1e-9 and w.p.hp > 0 and n < 6000:
		buoc(w)
		n += 1

## Bấm ô k rồi chờ tới lúc ra thuật. Trả về giờ ra thuật, -1 nếu không ra.
func goi(w: Tran, k: int, them := {}) -> float:
	var id: String = w.p.o[k]
	for n in 60:
		for e in buoc(w, ({o = k} as Dictionary).merged(them) if n == 0 else {}):
			if e.k == "ra" and e.get("id") == id:
				return w.t
	return -1.0

static func co(ev: Array, k: String, id = null) -> bool:
	for e in ev:
		if e.k == k and (id == null or e.get("id") == id):
			return true
	return false

## Đòn trúng quái mà kẻ đánh không phải quái. Người chơi không bấm đánh trong các bài này.
func don_ban_sao(ev: Array, w: Tran) -> Array:
	var ma_quai := {}
	for e in w.q:
		ma_quai[e.id] = true
	return ev.filter(func(e): return e.k == "trung" and not ma_quai.has(e.get("tu")))

func thuong(w: Tran, cap: int) -> int:
	return maxi(1, So.tron(w.p.sd * Thuat.cap(BONG, cap).suc * 2.0 / 3.0 / (cap + 1)))

func phan_chung(w: Tran, cap: int) -> int:
	return maxi(1, So.tron(w.p.sd * Thuat.cap(BONG, cap).suc * 5.0 / (cap + 1)))

# ---- Điều 1 và 8: số lượng, hai loại
func kiem_goi_dung_so_ban_sao_cap_1_va_7_ca_hai_thuat() -> void:
	mo()
	for id in [ANH, BONG]:
		for cap in [1, 7]:
			var w := tao({id: cap}, [id])
			if not dung(goi(w, 0) > 0, "%s cấp %d: không ra thuật" % [id, cap]):
				return
			chay(w, .6)
			var ds := song(w)
			if not bang(ds.size(), cap + 1, "%s cấp %d: số bản sao sau 0,6 giây" % [id, cap]):
				continue
			var ma := {}
			for b in ds:
				ma[b.get("id")] = true
				bang(b.get("that") == true, id == BONG, "%s cấp %d: bản sao %s có thân thật" % [id, cap, b.get("id")])
			bang(ma.size(), ds.size(), "%s cấp %d: mỗi bản sao một mã riêng" % [id, cap])
			dung(not ma.has(w.p.id), "%s cấp %d: bản sao trùng mã người chơi" % [id, cap])
	xong()

# ---- Điều 1: hiện xen kẽ hai bên, không ra ngoài bậc. Tồn tại 6 và 8 giây.
func kiem_ban_sao_hien_hai_ben_trong_bac_va_het_han() -> void:
	mo()
	for id in [ANH, BONG]:
		var w := tao({id: 7}, [id], san_bac(), 1000.0, 450.0)
		var t0 := goi(w, 0)
		if not dung(t0 > 0, "%s: không ra thuật" % id):
			return
		var ds := song(w)
		var n := 0
		while ds.size() < 8 and n < 40:
			buoc(w)
			ds = song(w)
			n += 1
		if not bang(ds.size(), 8, "%s cấp 7: số bản sao lúc hiện" % id):
			continue
		var trai := 0
		var phai := 0
		for b in ds:
			var bx: float = b.get("x")
			var by: float = b.get("y")
			dung(bx >= 900 and bx <= 1100 and absf(by - 450) < 2, "%s: bản sao %s hiện ở (%s, %s), ngoài bậc 900–1100 cao 450" % [id, b.get("id"), bx, by])
			if bx < w.p.x:
				trai += 1
			elif bx > w.p.x:
				phai += 1
		dung(trai >= 1 and phai >= 1 and absi(trai - phai) <= 1, "%s: không xen kẽ hai bên, trái %d phải %d" % [id, trai, phai])
		var song_lau := 6.0 if id == ANH else 8.0
		cho_den(w, t0 + song_lau - .5)
		bang(song(w).size(), 8, "%s: còn đủ bản sao lúc %.1f giây" % [id, song_lau - .5])
		cho_den(w, t0 + song_lau + .6)
		bang(song(w).size(), 0, "%s: bản sao chưa tan sau %.1f giây" % [id, song_lau + .6])
	xong()

# ---- Hồi chiêu dùng chung luật ô thuật
func kiem_hoi_chieu_phan_than() -> void:
	mo()
	var w := tao({ANH: 1}, [ANH])
	var t0 := goi(w, 0)
	if not dung(t0 > 0, "không ra Phân Thân"):
		return
	gan(w.p.hoi.get(ANH, 0.0), Thuat.cap(ANH, 1).hoi, "hồi Phân Thân ngay sau khi ra", .05)
	cho_den(w, t0 + 3)
	dung(co(chay(w, .1, {o = 0}), "cho-hoi", ANH), "bấm lại lúc 3 giây phải báo chờ hồi")
	bang(song(w).size(), 2, "bấm lại lúc 3 giây không được đổi số bản sao")
	cho_den(w, t0 + 7)
	dung(co(chay(w, .1, {o = 0}), "cho-hoi", ANH), "bấm lại lúc 7 giây phải báo chờ hồi")
	bang(song(w).size(), 0, "lúc 7 giây bản sao đã tan, bấm lại không được gọi")
	cho_den(w, t0 + Thuat.cap(ANH, 1).hoi + .2)
	var t1 := goi(w, 0)
	if not dung(t1 > 0, "hết hồi mà không gọi lại được"):
		return
	chay(w, .6)
	bang(song(w).size(), 2, "gọi lại sau hồi")
	var b := tao({BONG: 7}, [BONG])
	if dung(goi(b, 0) > 0, "không ra Phân Thân Bóng"):
		gan(b.p.hoi.get(BONG, 0.0), Thuat.cap(BONG, 7).hoi, "hồi Phân Thân Bóng cấp 7", .05)
	xong()

# ---- Điều 3 và mục 2: bóng tự đánh mục tiêu đã chọn, đúng sát thương, nhịp 0,9 giây
func kiem_bong_tu_danh_muc_tieu_da_chon() -> void:
	mo()
	for cap in [1, 7]:
		var w := tao({BONG: cap}, [BONG])
		var a := bao_cat(w, 1250)
		var b := bao_cat(w, 1650)
		if not dung(goi(w, 0, {chon = b.id}) > 0, "cấp %d: không ra thuật" % cap):
			return
		var trung := don_ban_sao(chay(w, 5.5), w)
		if not dung(trung.size() >= 2, "cấp %d: bản sao không tự đánh mục tiêu đã chọn trong 5,5 giây" % cap):
			continue
		bang(a.hp, a.max, "cấp %d: con gần hơn nhưng không được chọn bị đánh" % cap)
		var cuoi := {}
		for e in trung:
			bang(int(e.get("ai")), b.id, "cấp %d: đòn của bản sao trúng nhầm con" % cap)
			bang(int(e.get("sat")), thuong(w, cap), "cấp %d: sát thương một cú" % cap)
			var ai = e.get("tu")
			if not dung(thay_ma.has(ai), "cấp %d: đòn trúng không ghi tu là bản sao, ghi %s" % [cap, ai]):
				break
			if cuoi.has(ai):
				dung(e._t - cuoi[ai] >= .9 - 1.5 * So.DT, "cấp %d: bản sao %s đánh hai cú cách %.3f giây, cần 0,9" % [cap, ai, e._t - cuoi[ai]])
			cuoi[ai] = e._t
	xong()

# ---- Mục 2: ảo ảnh không gây sát thương, đạn đi xuyên qua
func kiem_ao_anh_khong_sat_thuong_va_dan_xuyen_qua() -> void:
	mo()
	var w := tao({ANH: 3}, [ANH])
	var e := bao_cat(w, 1300)
	if not dung(goi(w, 0) > 0, "không ra Phân Thân"):
		return
	chay(w, .5)
	var ds := song(w)
	if not bang(ds.size(), 4, "số ảo ảnh cấp 3"):
		return
	var dau := {}
	for c in ds:
		dau[c.get("id")] = absf(float(c.get("x")) - e.x)
	var ev := chay(w, 3.0)
	bang(don_ban_sao(ev, w).size(), 0, "ảo ảnh gây sát thương")
	bang(e.hp, e.max, "máu quái sau khi ảo ảnh nhử")
	var lai_gan := false
	for c in song(w):
		if dau.has(c.get("id")) and absf(float(c.get("x")) - e.x) < dau[c.get("id")] - 50:
			lai_gan = true
	dung(lai_gan, "không ảo ảnh nào lao về phía quái trong 700")
	var w2 := tao({ANH: 1}, [ANH])
	var xa := bao_cat(w2, 2800)
	if not dung(goi(w2, 0) > 0, "không ra Phân Thân lần hai"):
		return
	chay(w2, 1.0)
	var ds2 := song(w2)
	if not dung(ds2.size() == 2, "cần 2 ảo ảnh đứng quanh người, có %d" % ds2.size()):
		return
	var cx: float = ds2[0].get("x")
	if not dung(absf(cx - w2.p.x) >= 30, "ảo ảnh đứng sát người chơi, không thử được đạn"):
		return
	dan_tren_dau(w2, cx, xa)
	chay(w2, .5)
	bang(w2.d.size(), 1, "đạn phải đi xuyên qua ảo ảnh")
	xong()

# ---- Điều 4: đòn quét trúng mọi người trong vùng, kể cả người chơi
func kiem_don_quet_trung_moi_nguoi_trong_vung() -> void:
	mo()
	var w := tao({BONG: 7}, [BONG])
	var e := bao_cat(w, 1060, false)
	if not dung(goi(w, 0) > 0, "không ra thuật"):
		return
	var so_vung := 0
	var co_tan := false
	var da_tinh_nguoi := false
	for n in 300:
		var truoc := song(w).size()
		var bat0 := w.p.bat
		var ne0 := w.p.ne
		var ev := buoc(w)
		for d in ev:
			if d.k != "vung" or d.get("ai") != e.id:
				continue
			so_vung += 1
			for c in song(w):
				dung(not Tran.cham(d, c), "bản sao %s đứng trong vùng quét mà không tan" % c.get("id"))
			if not da_tinh_nguoi and bat0 == 0 and ne0 == 0 and Tran.cham(d, w.p):
				da_tinh_nguoi = true
				dung(co(ev, "bi-danh"), "người chơi trong vùng quét nhưng không bị đánh")
			if song(w).size() < truoc:
				co_tan = true
		if co_tan and da_tinh_nguoi:
			break
	if not dung(so_vung > 0, "quái không ra đòn quét trong 5 giây"):
		return
	dung(co_tan, "đòn quét không làm tan bản sao nào")
	dung(da_tinh_nguoi, "chưa lần nào người chơi đứng trong vùng quét")
	xong()

# ---- Điều 6: đòn chung chia đều, bản đã tan thì mất phần, cú cuối làm choáng 0,8 giây
func kiem_don_chung_mat_phan_cua_ban_da_tan() -> void:
	mo()
	for k in [2, 1]:
		var w := tao({BONG: 1}, [BONG])
		var e := bao_cat(w, 1500)
		var t0 := goi(w, 0)
		if not dung(t0 > 0, "không ra thuật"):
			return
		cho_den(w, t0 + .7)
		var phan := phan_chung(w, 1)
		var lon := func(h): return absi(int(h.get("sat")) - phan) <= 1
		if k == 1:
			var ds := song(w)
			if not dung(ds.size() == 2, "cần 2 bản sao trước khi làm tan một bản, có %d" % ds.size()):
				continue
			PhanThan.trung_don(w, ds[0])
			if not bang(song(w).size(), 1, "trúng đòn một lần phải tan đúng một bản"):
				continue
		bang(don_ban_sao(nhat, w).filter(lon).size(), 0, "còn %d bản: đòn chung xảy ra trước khi bấm" % k)
		var moc := nhat.size()
		var choang := false
		var so_lon := 0
		for n in 90:
			var ev := buoc(w, {o = 0} if n == 0 else {})
			var them := don_ban_sao(ev, w).filter(lon).size()
			if them == 0:
				continue
			so_lon += them
			choang = e.tt == "choang" and e.ts <= .85
			for d in ev:
				if d.k == "dinh" and d.get("ai") == e.id and d.get("hieu") == "choang" and absf(float(d.get("t")) - .8) < .05:
					choang = true
		var trung: Array = don_ban_sao(nhat.slice(moc), w).filter(lon)
		bang(trung.size(), k, "còn %d bản: số cú của đòn chung" % k)
		var tong := 0
		for h in trung:
			tong += int(h.get("sat"))
		gan(tong, phan * k, "còn %d bản: tổng sát thương đòn chung" % k, k)
		bang(song(w).size(), 0, "còn %d bản: bản sao phải tan sau đòn chung" % k)
		if trung.size() == k:
			dung(choang, "còn %d bản: cú cuối không làm choáng 0,8 giây" % k)
	xong()

# ---- Điều 6: ngưỡng 0,6 giây và cần địch trong 700
func kiem_nguong_don_chung() -> void:
	mo()
	var w := tao({BONG: 1}, [BONG])
	var e := bao_cat(w, 1500)
	var t0 := goi(w, 0)
	if not dung(t0 > 0, "không ra thuật"):
		return
	cho_den(w, t0 + .3)
	chay(w, .25, {o = 0})
	bang(song(w).size(), 2, "bấm lại trước 0,6 giây không được ra đòn chung")
	bang(e.hp, e.max, "bấm lại trước 0,6 giây làm mất máu quái")
	cho_den(w, t0 + 1.0)
	var hp := e.hp
	var moc := nhat.size()
	chay(w, 1.2, {o = 0})
	bang(song(w).size(), 0, "bấm lại sau 0,6 giây khi có địch trong 700 phải ra đòn chung")
	dung(hp - e.hp >= phan_chung(w, 1) * 2 - 2, "đòn chung đủ hai bản thiếu sát thương: mất %d, cần ít nhất %d" % [hp - e.hp, phan_chung(w, 1) * 2 - 2])
	dung(don_ban_sao(nhat.slice(moc), w).size() > 0, "đòn chung không có cú nào trúng")
	var w2 := tao({BONG: 1}, [BONG])
	var xa := bao_cat(w2, 2000)
	var t1 := goi(w2, 0)
	if not dung(t1 > 0, "không ra thuật lần hai"):
		return
	cho_den(w2, t1 + 1.0)
	var ck := w2.p.ck
	var hoi: float = w2.p.hoi.get(BONG, 0.0)
	chay(w2, .5, {o = 0})
	bang(song(w2).size(), 2, "không có địch trong 700 thì không được mất bản sao")
	bang(xa.hp, xa.max, "không có địch trong 700 mà quái mất máu")
	dung(w2.p.ck >= ck - 1e-6, "không có địch trong 700 mà vẫn mất chakra")
	dung(w2.p.hoi.get(BONG, 0.0) <= hoi, "không có địch trong 700 mà hồi chiêu bị đặt lại")
	xong()

# ---- Điều 7: đổi chỗ khi đạn sắp trúng
func kiem_doi_cho_khi_dan_sap_trung() -> void:
	mo()
	var w := tao({BONG: 1}, [BONG])
	var xa := bao_cat(w, 2800)
	if not dung(goi(w, 0) > 0, "không ra thuật"):
		return
	chay(w, 1.0)
	var ds := song(w)
	if not dung(ds.size() == 2, "cần 2 bản sao đứng quanh người, có %d" % ds.size()):
		return
	var xs := []
	for c in ds:
		xs.append(float(c.get("x")))
		if not dung(absf(float(c.get("x")) - w.p.x) >= 30, "bản sao đứng sát người chơi, không thử được đạn"):
			return
	var hp := w.p.hp
	dan_tren_dau(w, w.p.x, xa)
	var ev := buoc(w, {ne = true})
	dung(not co(ev, "luot"), "đạn sắp trúng mà vẫn lướt né thường")
	var gan_ban := false
	for x in xs:
		if absf(w.p.x - x) <= 12:
			gan_ban = true
	dung(gan_ban, "người chơi không tới chỗ bản sao: x %s, bản sao ở %s" % [w.p.x, xs])
	dung(w.p.bat >= .3, "sau đổi chỗ phải được khoảng 0,35 giây không trúng đòn, có %s" % w.p.bat)
	dung(w.p.ne_cd >= .8, "đổi chỗ phải tính chung thời gian chờ né, có %s" % w.p.ne_cd)
	chay(w, .6)
	bang(w.p.hp, hp, "người chơi vẫn trúng đạn sau đổi chỗ")
	bang(song(w).size(), 1, "bản sao thế chỗ phải chịu đạn và tan")
	bang(w.d.size(), 0, "đạn phải dừng ở bản sao thân thật")
	xong()

# ---- Điều 7: không có nguy hiểm, hoặc chỉ có ảo ảnh, thì né như thường
func kiem_ne_binh_thuong() -> void:
	mo()
	var w := tao({BONG: 1}, [BONG])
	bao_cat(w, 2800)
	if not dung(goi(w, 0) > 0, "không ra Phân Thân Bóng"):
		return
	chay(w, 1.0)
	if not dung(song(w).size() == 2, "cần 2 bản sao trước khi né"):
		return
	var x0 := w.p.x
	dung(co(buoc(w, {ne = true}), "luot"), "không có nguy hiểm thì phải lướt né thường")
	bang(song(w).size(), 2, "né thường không được làm tan bản sao")
	chay(w, .3)
	dung(absf(w.p.x - x0) > 100, "né thường phải lướt xa, chỉ đi %s" % absf(w.p.x - x0))
	var w2 := tao({ANH: 1}, [ANH])
	var xa := bao_cat(w2, 2800)
	if not dung(goi(w2, 0) > 0, "không ra Phân Thân"):
		return
	chay(w2, 1.0)
	if not dung(song(w2).size() == 2, "cần 2 ảo ảnh trước khi né"):
		return
	dan_tren_dau(w2, w2.p.x, xa)
	dung(co(buoc(w2, {ne = true}), "luot"), "ảo ảnh không đổi chỗ được, phải lướt né thường")
	bang(song(w2).size(), 2, "né khi chỉ có ảo ảnh không được làm tan ảo ảnh")
	xong()

# ---- Điều 8: tối đa 8 bản, ảo ảnh tan trước, người gục thì tan hết
func kiem_toi_da_8_va_tan_khi_guc() -> void:
	mo()
	var w := tao({ANH: 7, BONG: 1}, [ANH, BONG])
	if not dung(goi(w, 0) > 0, "không ra Phân Thân"):
		return
	if not dung(goi(w, 1) > 0, "không ra Phân Thân Bóng"):
		return
	chay(w, .6)
	var ds := song(w)
	bang(ds.size(), 8, "một người tối đa 8 bản sao")
	bang(ds.filter(func(c): return c.get("that") == true).size(), 2, "ảo ảnh phải tan trước bóng")
	w.bi_danh(null, 1e9)
	bang(w.p.hp, 0, "người chơi phải gục")
	bang(song(w).size(), 0, "người chơi gục thì mọi bản sao tan")
	xong()

# ---- Điều 1: trúng đòn lúc kết ấn thì hỏng, chờ 1,5 giây, không mất chakra
func kiem_hong_an_khi_trung_don() -> void:
	mo()
	var w := tao({BONG: 1}, [BONG])
	var ck := w.p.ck
	buoc(w, {o = 0})
	if not dung(w.p.ket != null, "bấm ô thuật không bắt đầu kết ấn"):
		return
	w.bi_danh(null, 1)
	chay(w, 1.0)
	dung(co(nhat, "hong-an", BONG), "trúng đòn lúc kết ấn không báo hỏng ấn")
	dung(not co(nhat, "ra", BONG), "hỏng ấn mà vẫn ra thuật")
	bang(song(w).size(), 0, "hỏng ấn mà vẫn có bản sao")
	var hoi: float = w.p.hoi.get(BONG, 0.0)
	dung(hoi > 0 and hoi <= .6, "hỏng ấn phải chờ 1,5 giây, sau 1 giây còn %s" % hoi)
	dung(w.p.ck >= ck - 1, "hỏng ấn không được mất chakra")
	xong()
