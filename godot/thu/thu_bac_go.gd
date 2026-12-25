extends Bai
## Hai bậc gỗ ở sân thử (PHAN-THAN.md mục 4). Dùng đúng SAN của san_thu.gd, đi qua Tran thật như người chơi bấm phím.

const SAN = preload("res://canh/san_thu.gd").SAN
const BAC = preload("res://canh/bac_go.gd").BAC
const BONG := "phan-than-bong"
const AO := "phan-than"
const DAT := 585.0

func tran(cap := 7, x := 1300.0, y := DAT) -> Tran:
	return Tran.new({san = SAN, x = x, y = y, sm = 110e3, hat = 5, thuat = {BONG: cap, AO: cap}, o = [BONG, AO]})

func chay(w: Tran, nhip: int, i := {}) -> void:
	for n in nhip:
		w.buoc(i)

func goi(w: Tran, o := 0) -> void:
	w.buoc({o = o})
	while w.p.ket != null:
		w.buoc()

## Bấm nhảy rồi giữ phím hướng cho tới khi chạm chỗ đứng. Trả về số nhịp bay.
func nhay(w: Tran, huong := 1, toi_da := 150) -> int:
	w.buoc({x = huong, nhay = true, giuNhay = true})
	var n := 1
	while n < toi_da and not w.p.dat:
		w.buoc({x = huong, giuNhay = true})
		n += 1
	return n

## Đi ngang tới x, bấm hướng tới khi đủ gần.
func di(w: Tran, x: float) -> void:
	var n := 0
	while absf(w.p.x - x) > 6 and n < 300:
		w.buoc({x = 1 if x > w.p.x else -1})
		n += 1
	chay(w, 20)

func kiem_san_thu_dung_hai_bac_gan_nguoi_choi_chung() -> void:
	bang(BAC.size(), 2, "hai bậc")
	bang(SAN.bac.size(), 3, "đất và hai bậc")
	for k in 2:
		dung(SAN.bac.has(BAC[k]), "bậc %d có trong SAN.bac" % k)
		dung(not BAC[k].get("day", false), "bậc %d là bậc một chiều" % k)
	gan(BAC[0].a, 1360, "bậc 1 trái")
	gan(BAC[0].b, 1620, "bậc 1 phải")
	gan(BAC[0].y, 430, "bậc 1 cao")
	gan(BAC[1].a, 1660, "bậc 2 trái")
	gan(BAC[1].b, 1900, "bậc 2 phải")
	gan(BAC[1].y, 290, "bậc 2 cao")

func kiem_di_duoi_nen_khong_bi_can() -> void:
	var w := tran(1, 1250.0)
	var sai := 0
	for n in 180:
		w.buoc({x = 1})
		if not w.p.dat or absf(w.p.y - DAT) > .01:
			sai += 1
	bang(sai, 0, "số nhịp bị nhấc khỏi nền")
	dung(w.p.x > 1900, "đi suốt dưới hai sàn, tới %s" % w.p.x)

func kiem_nhay_tu_dat_len_bac_thu_nhat() -> void:
	var w := tran(1, 1300.0)
	var bay := nhay(w)
	dung(bay < 150, "đã chạm chỗ đứng")
	dung(w.p.dat, "đang đứng")
	gan(w.p.y, 430, "đứng đúng mặt bậc 1", .01)
	dung(w.p.x >= 1360 and w.p.x <= 1620, "rơi trong bậc 1, ở %s" % w.p.x)
	chay(w, 30)
	gan(w.p.y, 430, "đứng yên trên bậc 1", .01)

func kiem_nhay_thang_len_giua_bac_thi_xuyen_tu_duoi() -> void:
	var w := tran(1, 1490.0)
	w.buoc({nhay = true, giuNhay = true})
	var xuyen := false
	var xuong_lai := false
	var truoc: float = w.p.y
	for n in 90:
		w.buoc({giuNhay = true})
		if truoc > 430.0 and w.p.y <= 430.0 and w.p.vy < 0 and not w.p.dat:
			xuyen = true
		if xuyen and w.p.vy > 0 and not w.p.dat and w.p.y < 430.0:
			xuong_lai = true
		truoc = w.p.y
	dung(xuyen, "đi từ dưới lên qua mặt bậc khi đang bay lên, chưa chạm đất")
	dung(xuong_lai, "sau đó đi xuống trên mặt bậc")
	dung(w.p.dat, "sau đó đáp lên sàn")
	gan(w.p.y, 430, "đáp đứng đúng mặt bậc 1", .01)
	chay(w, 60)
	gan(w.p.y, 430, "đứng trên bậc 1", .01)

func kiem_tu_bac_1_nhay_len_bac_2() -> void:
	var w := tran(1, 1300.0)
	nhay(w)
	di(w, 1590.0)
	var bay := nhay(w)
	dung(bay < 150, "đã chạm chỗ đứng")
	dung(w.p.dat, "đang đứng")
	gan(w.p.y, 290, "đứng đúng mặt bậc 2", .01)
	dung(w.p.x >= 1660 and w.p.x <= 1900, "rơi trong bậc 2, ở %s" % w.p.x)

func kiem_tu_dat_khong_nhay_thang_len_bac_2() -> void:
	var w := tran(1, 1780.0)
	w.buoc({nhay = true, giuNhay = true})
	chay(w, 90, {giuNhay = true})
	dung(w.p.dat, "đã đáp")
	gan(w.p.y, DAT, "nhảy một lần từ đất không với tới bậc 2", .01)

func kiem_bong_khong_ra_ngoai_bac() -> void:
	for ca in [[1300.0, 0, 1, 1365.0], [1300.0, 0, 1, 1615.0], [1300.0, 1, 1, 1665.0], [1300.0, 1, 1, 1895.0], [1300.0, 1, 1, 1780.0]]:
		var w := tran(7, ca[3], BAC[ca[1]].y)
		goi(w, 0)
		dung(w.c.size() == 8, "ra đủ tám bóng ở x=%s" % ca[3])
		chay(w, 90)
		for m in w.c:
			dung(m.x >= BAC[ca[1]].a and m.x <= BAC[ca[1]].b, "bóng ở %s, ngoài bậc %d" % [m.x, ca[1] + 1])
			gan(m.y, BAC[ca[1]].y, "bóng đứng đúng mặt bậc %d" % (ca[1] + 1), .01)

func kiem_di_len_hai_bac_goi_bong_roi_xuong_lai() -> void:
	var w := tran(7, 1300.0)
	nhay(w)
	gan(w.p.y, 430, "lên bậc 1", .01)
	di(w, 1590.0)
	nhay(w)
	gan(w.p.y, 290, "lên bậc 2", .01)
	goi(w, 0)
	dung(w.c.size() > 0, "đã gọi bóng")
	chay(w, 120)
	for m in w.c:
		dung(m.x >= 1660 and m.x <= 1900, "bóng ở %s, không vượt bậc 2" % m.x)
		gan(m.y, 290, "bóng trên bậc 2", .01)
	gan(w.p.y, 290, "người thật vẫn trên bậc 2", .01)
	# Giữ Xuống thì rơi xuyên sàn, không đứng lại ở bậc 2.
	var n := 0
	w.buoc({xuong = true})
	while n < 120 and not (w.p.dat and w.p.y > 300):
		w.buoc({xuong = true} if n < 8 else {})
		n += 1
	dung(w.p.dat, "đã xuống tới chỗ đứng")
	gan(w.p.y, DAT, "xuống lại đất", .01)
	dung(w.c.all(func(m): return m.y >= 290), "bóng không bay lơ lửng")
