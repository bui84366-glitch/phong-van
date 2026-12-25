extends Bai
## Luật phân thân ở PHAN-THAN.md mục 2. Mỗi bài nêu tình huống, bấm nút như người chơi rồi xem kết quả.

const SAN := {rong = 4000.0, cao = 900.0, vach = [], cay = [], nuoc = [], bac = [{a = 0.0, b = 4000.0, y = 600.0, day = true}, {a = 2900.0, b = 3000.0, y = 440.0}]}
const BONG := "phan-than-bong"
const AO := "phan-than"

func tran(cap := 1, x := 1500.0, y := 600.0) -> Tran:
	return Tran.new({san = SAN, x = x, y = y, sm = 110e3, hat = 5, thuat = {BONG: cap, AO: cap}, o = [BONG, AO]})

## Quái đứng yên, máu dày, không đánh lại. "dung" chỉ đánh khi có người trong 125.
func bia(w: Tran, x: float, kieu := "dung", y := 600.0) -> Tran.QuaiTran:
	var e := w.them({kieu = kieu, sm = 110e3, x = x, y = y, lanh = true})
	e.max = 1000000
	e.hp = e.max
	return e

func chay(w: Tran, nhip: int, i := {}) -> Array:
	var ra := []
	for n in nhip:
		ra.append_array(w.buoc(i))
	return ra

## Bấm ô rồi chờ kết ấn xong. Trả về sự kiện.
func goi(w: Tran, o := 0) -> Array:
	var ra: Array = w.buoc({o = o})
	while w.p.ket != null:
		ra.append_array(w.buoc())
	return ra

func dem(ev: Array, k: String) -> int:
	return ev.filter(func(e): return e.k == k).size()

func tong_sat(ev: Array) -> int:
	return ev.reduce(func(t, e): return t + (e.sat if e.k == "trung" else 0), 0)

func kiem_so_ban_tang_theo_cap() -> void:
	for id in 2:
		for cap in [1, 4, 7]:
			var w := tran(cap)
			goi(w, id)
			bang(w.c.size(), cap + 1, "cấp %d ô %d" % [cap, id])
			for m in w.c:
				bang(m.that, id == 0, "bóng thật hay ảo")
				gan(m.y, 600, "đứng đúng bậc")

func kiem_gia_chakra_va_hoi_chieu() -> void:
	for o in [[0, 15, 25.0], [1, 6, 10.0]]:
		var w := tran()
		var truoc := w.p.ck
		goi(w, o[0])
		gan(truoc - w.p.ck, ceilf(w.p.ck_max * o[1] / 100.0), "giá ô %d" % o[0], 4)
		gan(w.p.hoi[w.p.o[o[0]]], o[2], "hồi ô %d" % o[0], .05)

func kiem_trung_don_luc_ket_an_thi_hong() -> void:
	var w := tran()
	w.buoc({o = 0})
	dung(w.p.ket != null, "đang kết ấn")
	var truoc := w.p.ck
	w.bi_danh(null, 10)
	var ev := chay(w, 80)
	bang(w.c.size(), 0, "không có bản sao")
	dung(w.p.ck >= truoc, "không mất chakra")
	bang(dem(ev, "hien-bong") + dem(ev, "hien-ao"), 0, "không có sự kiện gọi")
	goi(w)
	bang(w.c.size(), 0, "chưa đủ 1,5 giây")
	chay(w, 12)
	goi(w)
	bang(w.c.size(), 2, "đủ 1,5 giây thì gọi lại được")

func kiem_het_gio_thi_tan() -> void:
	for o in [[0, 480], [1, 360]]:
		var w := tran()
		goi(w, o[0])
		chay(w, o[1] - 2)
		bang(w.c.size(), 2, "còn sát giờ, ô %d" % o[0])
		bang(dem(chay(w, 4), ["tan-ao", "tan-bong"][int(o[0] == 0)]), 2, "hết giờ thì báo tan, ô %d" % o[0])
		bang(w.c.size(), 0, "hết giờ")

func kiem_ban_sao_khong_ra_ngoai_bac() -> void:
	var w := tran(7, 2905, 440)
	goi(w)
	for m in w.c:
		dung(m.x >= 2900 and m.x <= 3000, "bản %d ở %s" % [m.id, m.x])
	chay(w, 60)
	for m in w.c:
		gan(m.y, 440, "không rơi khỏi bậc hẹp")

func kiem_bong_tu_danh_dung_suc() -> void:
	for cap in [1, 7]:
		var w := tran(cap)
		var e := bia(w, 1750)
		w.p.muc = e.id
		goi(w)
		var ev := chay(w, 300)
		var n: int = cap + 1
		var moi := maxi(1, So.tron(w.p.sd * (1 + .15 * (cap - 1)) * 2 / 3.0 / n))
		var cu := ev.filter(func(k): return k.k == "trung")
		dung(cu.size() >= n * 3, "cấp %d đánh %d cú trong 5 giây" % [cap, cu.size()])
		for k in cu:
			if not bang(k.sat, moi, "sát thương một cú cấp %d" % cap):
				break
		dung(w.c.all(func(m): return So.xa(m, e) <= 200), "vây quanh mục tiêu")

func kiem_bong_theo_muc_tieu_nguoi_choi_chon() -> void:
	var w := tran()
	var gan_ta := bia(w, 1700)
	var xa_ta := bia(w, 2200)
	goi(w)
	w.buoc({chon = xa_ta.id})
	chay(w, 240)
	bang(gan_ta.hp, gan_ta.max, "con gần không bị đánh")
	dung(xa_ta.hp < xa_ta.max, "con đã chọn bị đánh")

func kiem_bong_nem_quai_bay() -> void:
	var w := tran()
	var e := bia(w, 1900, "bay")
	w.p.muc = e.id
	goi(w)
	dung(dem(chay(w, 240), "nem") >= 4, "ném phi tiêu")
	dung(e.hp < e.max, "quái bay mất máu")

func kiem_ao_anh_khong_gay_sat_thuong() -> void:
	var w := tran(3)
	var e := bia(w, 1700)
	w.p.muc = e.id
	goi(w, 1)
	var ev := chay(w, 340)
	bang(e.hp, e.max, "không mất máu")
	dung(dem(ev, "ban-danh") > 0, "vẫn ra đòn giả")

func kiem_don_quet_trung_ca_nguoi_lan_bong() -> void:
	var w := tran(7)
	goi(w)
	chay(w, 40)
	var e := bia(w, w.p.x + 60)
	var truoc := w.p.hp
	w._dich_danh(e, {k = "vung", x = w.p.x, y = w.p.y - 55, r = 700.0, luc = 1.0}, w._dich_cua(e))
	bang(w.c.size(), 0, "tám bóng tan")
	bang(truoc - w.p.hp, e.sat, "người thật trúng đúng một lần")

func kiem_dan_xuyen_ao_anh_nhung_bong_chan_duoc() -> void:
	for o in [[0, 0], [1, 1]]:
		var w := tran()
		goi(w, o[0])
		chay(w, 30)
		var e := bia(w, 3500)
		for k in 2:
			w.c[k].x = w.p.x + 60 + 60 * k
			w.c[k].yen = 9.0
		var truoc := w.p.hp
		w.d.append({k = "ban", x = w.p.x + 200, y = w.p.y - 55, vx = -900.0, vy = 0.0, ta = false, tu = e, sat = 30.0, t = 3.0})
		chay(w, 25)
		bang(w.c.size(), 1 - o[1], "ô %d còn bao nhiêu bản" % o[0])
		bang(w.p.hp < truoc, o[1] == 1, "ô %d người thật có trúng không" % o[0])

func kiem_nguoi_that_guc_thi_tan_het() -> void:
	var w := tran(7)
	goi(w)
	chay(w, 40)
	w.bi_danh(null, 99999)
	bang(w.c.size(), 0, "tan ngay trong nhịp đó")

func kiem_quai_nham_nguoi_that_voi_bong() -> void:
	var nham := 0
	for hat in 30:
		var w := Tran.new({san = SAN, x = 1500.0, y = 600.0, sm = 110e3, hat = hat, thuat = {BONG: 7}, o = [BONG]})
		var e := w.them({kieu = "vo", sm = 110e3, x = 1800.0, y = 600.0, du = true})
		e.hp = 1000000
		w.p.bat = 99
		while e.tt != "duoi":
			w.buoc()
		w.p.muc = -1
		goi(w)
		chay(w, 30)
		nham += int(e.giu != w.p.id)
	dung(nham >= 20, "tám bóng thì phần lớn quái nhắm nhầm, mới %d trên 30" % nham)
	var w := tran(7)
	var e := w.them({kieu = "lao", sm = 110e3, x = 2200.0, y = 600.0})
	DiChuyen.choc(e, 0)
	goi(w)
	chay(w, 28)
	bang(e.giu, 0, "ở xa 480 thì không nhầm")

func kiem_quai_doi_muc_tieu_khi_bong_tan() -> void:
	var w := tran()
	goi(w)
	chay(w, 30)
	var e := w.them({kieu = "vo", sm = 110e3, x = 1700.0, y = 600.0})
	DiChuyen.choc(e, w.c[0].id)
	PhanThan.tan_het(w)
	chay(w, 14)
	bang(e.giu, 0, "quay lại người thật")

func kiem_don_chung_chia_deu_va_lam_choang() -> void:
	for giu in [2, 1]:
		var w := tran()
		w.p.sd = 120
		var e := bia(w, 1800)
		w.p.muc = e.id
		goi(w)
		chay(w, 40)
		if giu == 1:
			w.c[0].yen = 9
			PhanThan.trung_don(w, w.c[0])
		var truoc: int = e.hp
		w.buoc({o = 0})
		var ev := chay(w, 40)
		bang(truoc - e.hp, 300 * giu, "còn %d bóng" % giu)
		bang(w.c.size(), 0, "đánh xong thì tan")
		dung(ev.any(func(k): return k.k == "dinh" and k.hieu == "choang" and absf(k.t - .8) < .01), "cú cuối làm choáng 0,8 giây")

func kiem_don_chung_can_cho_0_6_giay() -> void:
	for n in [35, 36]:
		var w := tran()
		var e := bia(w, 1700)
		w.p.muc = e.id
		goi(w)
		chay(w, n - 1)
		var ev: Array = w.buoc({o = 0})
		bang(dem(ev, "lao"), int(n == 36), "bấm ở nhịp %d" % n)
		bang(w.c.size(), 2, "chưa mất bóng nào")

func kiem_don_chung_khong_co_dich_thi_khong_mat_gi() -> void:
	for x in [2200.0, 2201.0]:
		var w := tran()
		var e := bia(w, x)
		w.p.muc = e.id
		goi(w)
		chay(w, 40)
		w.p.x = 1500
		var ck := w.p.ck
		var ev: Array = w.buoc({o = 0})
		bang(dem(ev, "lao"), int(x == 2200), "địch cách %d" % int(x - 1500))
		bang(dem(ev, "hut"), int(x != 2200), "báo không có địch, cách %d" % int(x - 1500))
		dung(w.c.size() == 2 and w.p.ck >= ck, "không mất gì")

func kiem_don_chung_bo_qua_khien_va_trum_khang_choang() -> void:
	var w := tran()
	w.p.sd = 120
	var k := bia(w, 1800, "khien")
	k.h = -1
	w.p.muc = k.id
	goi(w)
	chay(w, 40)
	var truoc: int = k.hp
	w.buoc({o = 0})
	bang(dem(chay(w, 40), "do"), 0, "khiên không đỡ được")
	bang(truoc - k.hp, 600, "đủ sát thương qua khiên")
	w = tran()
	var b := w.them({kieu = "boss", boss = true, ma = "hac-van", sm = 110e3, x = 1800.0, y = 600.0, lanh = true})
	w.p.muc = b.id
	goi(w)
	chay(w, 40)
	w.buoc({o = 0})
	var ev := chay(w, 40)
	dung(ev.any(func(d): return d.k == "dinh" and absf(d.t - .2) < .01), "trùm chỉ khựng 0,2 giây")
	dung(b.khang > 5, "trùm kháng choáng sau đó")

func kiem_dich_guc_giua_don_chung_thi_bong_con_lai_tan() -> void:
	var w := tran(3)
	var a := bia(w, 1700)
	var b := bia(w, 1750)
	w.p.muc = a.id
	goi(w)
	chay(w, 40)
	a.hp = 1
	var truoc: int = b.hp
	var ra: Array = w.buoc({o = 0})
	for n in 60:
		ra.append_array(w.buoc({}))
	dung(a.hp <= 0, "con đã chọn gục")
	bang(b.hp, truoc, "con đứng sát bên không mất máu")
	dung(b.tt != "choang", "con đứng sát bên không choáng")
	bang(w.c.size(), 0, "bóng còn lại tan hết")
	bang(ra.filter(func(e): return e.k == "ha").size(), 1, "chỉ hạ một lần")
	bang(dem(ra, "cham-cuoi"), 1, "đòn hạ gục là đòn chạm cuối")

func kiem_dich_guc_truoc_khi_bong_dau_toi_noi() -> void:
	var w := tran(3)
	var a := bia(w, 1700)
	w.p.muc = a.id
	goi(w)
	chay(w, 40)
	w.buoc({o = 0})
	a.hp = 0
	w.buoc({})
	bang(w.c.size(), 0, "bóng đang bay và bóng chờ lượt cùng tan ngay")

func kiem_don_chung_mat_dich_khong_xoa_ao_anh() -> void:
	var w := tran(3)
	var a := bia(w, 1700)
	w.p.muc = a.id
	goi(w)
	chay(w, 40)
	var ao := PhanThan.BanSao.new()
	w.buoc({o = 0})
	var n: int = w.c.size()
	ao.id = 9999
	ao.that = false
	ao.song = 5.0
	ao.x = w.p.x
	ao.y = w.p.y
	w.c.append(ao)
	a.hp = 0
	w.buoc({})
	dung(n > 0, "có bóng đang lao")
	bang(w.c.map(func(m): return m.id), [9999], "ảo ảnh còn nguyên")

func kiem_bam_danh_thi_nguoi_that_lao_theo() -> void:
	var quang := []
	for bam in [false, true]:
		var w := tran()
		var e := bia(w, 2000)
		w.p.muc = e.id
		goi(w)
		chay(w, 40)
		w.buoc({o = 0})
		var x := w.p.x
		w.buoc({danh = true} if bam else {})
		chay(w, 24)
		quang.append(w.p.x - x)
		if bam:
			dung(tong_sat(chay(w, 30).filter(func(k): return k.get("tu") == 0)) == w.p.sd, "tới nơi thì đánh một đòn thường")
	gan(quang[0], 0, "không bấm thì đứng yên")
	dung(quang[1] > 220, "bấm Đánh thì lao nhanh, mới đi %s" % quang[1])

func dan_sap_trung(w: Tran, nhip: int) -> void:
	var e := bia(w, 3900)
	w.d.append({k = "ban", x = w.p.x + 600.0 * nhip / 60 + 29.5, y = w.p.y - 55, vx = -600.0, vy = 0.0, ta = false, tu = e, sat = 30.0, t = 3.0})

func kiem_doi_cho_khi_sap_trung_don() -> void:
	for nhip in [24, 25]:
		var w := tran()
		goi(w)
		chay(w, 40)
		w.c[0].x = 1300
		w.c[1].x = 1200
		for m in w.c:
			m.yen = 9
		dan_sap_trung(w, nhip)
		var ev: Array = w.buoc({ne = true})
		bang(dem(ev, "doi-cho"), int(nhip == 24), "đòn tới ở nhịp %d" % nhip)
		bang(w.p.ne > 0, nhip == 25, "không nguy thì né như thường")
		if nhip == 24:
			dung(w.p.x <= 1300, "người thật sang chỗ bóng")
			gan(w.p.bat, .35, "miễn đòn 0,35 giây", .02)
			gan(w.p.ne_cd, .9, "chung giờ chờ với né", .02)
			var hp := w.p.hp
			chay(w, 30)
			bang(w.c.size(), 1, "bóng thế chỗ chịu đòn")
			bang(w.p.hp, hp, "người thật không mất máu")

func kiem_doi_cho_can_bong_that_va_cho_an_toan() -> void:
	var w := tran()
	goi(w, 1)
	chay(w, 40)
	dan_sap_trung(w, 12)
	bang(dem(w.buoc({ne = true}), "doi-cho"), 0, "ảo ảnh không đổi chỗ được")
	w = tran()
	goi(w)
	chay(w, 40)
	var e := bia(w, w.p.x + 40)
	e.no = .3
	e.hp = 0
	for m in w.c:
		m.x = w.p.x + 20
		m.yen = 9
	var ev: Array = w.buoc({ne = true})
	bang(dem(ev, "doi-cho"), 0, "bóng cũng nằm trong vùng nổ thì không đổi")
	dung(w.p.ne > 0, "thay vào đó né như thường")

func kiem_doi_cho_thi_ke_dang_nham_nham_sang_bong() -> void:
	var w := tran()
	goi(w)
	chay(w, 40)
	for m in w.c:
		m.x = 1200
		m.yen = 9
	var e := w.them({kieu = "vo", sm = 110e3, x = 1600.0, y = 600.0})
	e.vao_san = 0
	DiChuyen.choc(e, 0)
	e.tt = "bao"
	e.don = "vo"
	e.ts = .1
	var ev: Array = w.buoc({ne = true})
	bang(dem(ev, "doi-cho"), 1, "đổi chỗ khi quái sắp vồ")
	dung(w.c.any(func(m): return m.id == e.giu), "quái nhắm bóng thế chỗ")

func kiem_toi_da_tam_ban() -> void:
	var w := tran(7)
	goi(w, 1)
	bang(w.c.size(), 8, "tám ảo ảnh")
	chay(w, 60)
	goi(w, 0)
	bang(w.c.size(), 8, "vẫn tám")
	dung(w.c.all(func(m): return m.that), "ảo ảnh nhường chỗ cho bóng")
	w = tran(7)
	goi(w, 0)
	chay(w, 60)
	var ck := w.p.ck
	var ev := goi(w, 1)
	bang(dem(ev, "du-ban"), 1, "đủ tám bóng thì báo")
	dung(w.p.ck >= ck and w.c.all(func(m): return m.that), "không mất chakra, không mất bóng")

func kiem_bong_leo_cay_khong_ton_chakra() -> void:
	var w := tran()
	goi(w)
	var ck := w.p.ck
	bia(w, 2950, "dung", 440)
	w.p.muc = w.q[0].id
	w.p.x = 2500
	for m in w.c:
		m.x = 2600
	chay(w, 200)
	dung(w.q[0].hp < w.q[0].max, "bóng nhảy lên bậc cao và đánh được")
	dung(w.p.ck >= ck, "không ăn chakra của người chơi")

# ---- Mười ca Google Neon ra ngày 25/12/2026 theo PHAN-THAN.md, không xem mã, và ca đổi mục tiêu giữa đòn chung
func ngang(w: Tran, x: float, toi: float) -> void:
	w.d.append({k = "ban", x = x, y = w.p.y - 55, vx = signf(toi - x) * 600.0, vy = 0.0, ta = false, tu = bia(w, 3900), sat = 30.0, t = 3.0})

func kiem_g01_hong_an_khong_mat_chakra_va_goi_lai_sau_1_5_giay() -> void:
	for o in [0, 1]:
		var w := tran()
		var ck := w.p.ck
		w.buoc({o = o})
		w.bi_danh(null, 1)
		chay(w, 60)
		bang(w.c.size(), 0, "hỏng ấn thì không ra bản nào")
		bang(w.p.ck, ck, "không mất chakra")
		w.buoc({o = o})
		dung(w.p.ket == null, "mới qua 1 giây thì chưa gọi lại được")
		chay(w, 32)
		goi(w, o)
		bang(w.c.size(), 2, "sau 1,5 giây gọi lại được, ô %d" % o)

func kiem_g02_ao_anh_dan_xuyen_khong_sat_thuong_khong_doi_cho() -> void:
	var w := tran()
	var e := bia(w, 1640)
	goi(w, 1)
	chay(w, 90)
	bang(e.hp, e.max, "ảo ảnh không gây sát thương")
	bang(dem(w.buoc({o = 1}), "lao"), 0, "ảo ảnh không có đòn chung")
	bang(w.c.size(), 2, "vẫn đủ hai ảo ảnh")
	e.hp = 0      # bỏ con này đi, chỉ xét viên đạn
	w.c[0].x = w.p.x + 150
	w.c[0].y = w.p.y
	w.c[0].yen = 9
	ngang(w, w.p.x + 400, w.p.x)
	var hp := w.p.hp
	var ra := chay(w, 45)
	dung(w.p.hp < hp, "đạn xuyên ảo ảnh tới người thật")
	bang(dem(ra, "tan-ao"), 1, "ảo ảnh bị đạn xuyên qua thì tan khói (điều 4), không cản đạn")
	dan_sap_trung(w, 12)
	w.p.bat = 0
	bang(dem(w.buoc({ne = true}), "doi-cho"), 0, "ảo ảnh không đổi chỗ")
	chay(w, 230)
	bang(w.c.size(), 0, "sáu giây thì hết")

func kiem_g03_mot_bong_da_ra_mot_bong_con_trong_khoi() -> void:
	for quet in [false, true]:
		var w := tran()
		goi(w)
		while w.c[0].khoi:
			w.buoc()
		dung(w.c[1].khoi > 0, "bóng thứ hai còn trong khói")
		var hp := w.p.hp
		if quet:
			var e := bia(w, 1500)
			e.no = 1.0 / 60
			e.hp = 0
			chay(w, 2)
			dung(w.p.hp < hp, "đòn quét vẫn trúng người thật")
			bang(w.c.size(), 1, "bóng trong khói không bị quét")
		else:
			w.c[0].x = w.p.x + 40
			ngang(w, w.p.x + 62, w.p.x)
			chay(w, 6)
			bang(w.p.hp, hp, "bóng đã ra khỏi khói đỡ được đạn")
			bang(w.c.size(), 1, "bóng đỡ đạn thì tan")

func kiem_g04_chi_quai_dang_duoi_trong_tam_moi_chon_lai() -> void:
	for ca in [["dung", 470, true], ["dung", 500, false], ["boss", 610, true], ["boss", 640, false]]:
		var nham := 0
		for hat in 12:
			var w := tran(7)
			w.r = Hat.new(str(hat))
			var them := {kieu = ca[0], sm = 110e3, x = 1500.0 + ca[1], y = 600.0}
			if ca[0] == "boss":
				them.merge({boss = true, ma = "hac-van"})
			var e := w.them(them)
			goi(w)
			e.x = 1500.0 + ca[1]
			e.tt = "duoi"
			e.giu = w.p.id
			for m in w.c:      # chỉ xét lúc hiện ra, giữ quái đứng yên tại chỗ
				m.khoi = 0
				PhanThan._hien(w, m)
			nham += int(e.giu != w.p.id)
		bang(nham > 0, ca[2], "%s cách %d" % [ca[0], ca[1]])
	var w := tran(7)
	var e := bia(w, 1800)
	e.tt = "tuan"
	goi(w)
	chay(w, 30)
	bang(e.tt, "tuan", "quái đi dạo không bị kéo tới")

func kiem_g05_mep_bac_bo_dich_xa_nem_quai_bay_roi_ve() -> void:
	var w := tran(7, 2990.0, 440.0)
	goi(w)
	dung(w.c.all(func(m): return m.x >= 2900 and m.x <= 3000), "hiện ra trong bậc")
	w = tran()
	var xa := bia(w, 2450)
	var bay := bia(w, 2150, "bay")
	w.p.muc = xa.id
	goi(w)
	var ra := chay(w, 200)
	bang(xa.hp, xa.max, "đích cách 950 thì bỏ")
	dung(dem(ra, "ban-danh") > 0 and bay.hp < bay.max, "đánh quái bay cách 650 bằng phi tiêu")
	bay.hp = 0
	xa.hp = 0
	chay(w, 150)
	dung(w.c.size() > 0 and w.c.all(func(m): return absf(m.x - w.p.x) < 130), "hết địch thì chạy về quanh người")

func kiem_g06_bam_lai_khi_dich_o_750_khong_mat_bong() -> void:
	for nhip in [30, 42]:
		var w := tran()
		bia(w, 2250)
		goi(w)
		chay(w, nhip)
		w.buoc({o = 0})
		chay(w, 5)
		bang(w.c.size(), 2, "bấm lại sau %.1f giây" % (nhip / 60.0))

func kiem_g07_cap_3_con_3_bong_qua_khien() -> void:
	var w := tran(3)
	var e := bia(w, 1700, "khien")
	e.h = -1
	w.p.muc = e.id
	goi(w)
	chay(w, 37)
	PhanThan._tan(w, w.c[0], "trung")
	w.buoc({o = 0})
	var luc := []
	var tong := 0
	for n in 40:
		var ev: Array = w.buoc()
		for k in ev:
			if k.k == "trung" and k.nguon == "hop-kich":
				luc.append(n)
				tong += k.sat
	var du: float = w.p.sd * Thuat.cap(BONG, 3).suc * 5
	gan(tong, du * 3 / 4, "tổng đúng ba phần tư", 3.0)
	bang(luc.size(), 3, "ba cú")
	dung(luc.size() == 3 and luc[1] - luc[0] == 3 and luc[2] - luc[1] == 3, "cách nhau 0,05 giây %s" % [luc])
	bang(e.tt, "choang", "cú cuối làm choáng")

func kiem_g08_mot_bong_an_toan_doi_cho_truoc_0_3_giay() -> void:
	var w := tran()
	goi(w)
	chay(w, 40)
	PhanThan._tan(w, w.c[1], "trung")
	w.c[0].x = 1250
	w.c[0].yen = 9
	dan_sap_trung(w, 18)
	bang(dem(w.buoc({ne = true}), "doi-cho"), 1, "đổi chỗ")
	gan(w.p.x, 1250, "sang đúng chỗ bóng", 1.0)

func kiem_g09_goi_them_khi_da_du_tam_thi_ao_anh_tan_truoc() -> void:
	var w := tran(3)
	goi(w, 1)
	goi(w, 0)
	bang(w.c.size(), 8, "bốn ảo ảnh và bốn bóng")
	w.p.hoi.clear()
	w.p.ck = w.p.ck_max
	var cu := w.c.filter(func(m): return m.that).map(func(m): return m.id)
	w.p.thuat[BONG] = 3
	PhanThan.goi(w, BONG, Thuat.cap(BONG, 3))
	bang(w.c.size(), 8, "không quá tám")
	bang(w.c.filter(func(m): return not m.that).size(), 0, "ảo ảnh nhường chỗ")
	dung(cu.all(func(id): return w.c.any(func(m): return m.id == id)), "bóng cũ còn đủ")

func kiem_g10_cap_7_nguoi_that_guc_thi_tam_bong_tan() -> void:
	var w := tran(7)
	goi(w)
	chay(w, 40)
	bang(w.c.size(), 8, "tám bóng")
	w.p.bat = 0
	w.bi_danh(null, 1e9)
	bang(w.c.size(), 0, "người thật gục thì tan hết")

func kiem_g11_doi_muc_tieu_giua_don_chung_van_danh_con_cu() -> void:
	var w := tran(3)
	var a := bia(w, 1700)
	var b := bia(w, 1850)
	w.p.muc = a.id
	goi(w)
	chay(w, 40)
	var hb: int = b.hp
	w.buoc({o = 0})
	w.p.muc = b.id
	chay(w, 40)
	bang(b.hp, hb, "con mới chọn không trúng đòn chung")
	dung(a.hp < a.max, "đòn chung vẫn vào con cũ")
