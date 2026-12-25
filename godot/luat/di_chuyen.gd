class_name DiChuyen
## Người chạy nhảy như ninja trong phim, quái và trùm đi lại kiểu NRO. Chuyển từ game/luat/di-chuyen.js.
## Tệp này chỉ quyết định đứng ở đâu, lúc nào ra đòn, đòn rơi vào đâu. Máu và thuật ở tran.gd.

const DT := So.DT
const G := 2600.0
const O := 67.0
const CHAY := 300.0
const NHAY := 1110.0
const NE_GIAY := .26
const NE_CHO := .9
const RONG := 20.0
const TUAN := 92.0
const DAY := 440.0
const NHIN := 250.0
## di: lúc thong thả. duoi: lúc đuổi. tam: cách bao xa thì ra đòn. giu: khoảng cách muốn giữ. bao: báo trước. nghi: đứng thở.
const DI := {
	"dung": {di = 0, duoi = 0, tam = 125, bao = .7, nghi = 1.2}, "lao": {di = 45, duoi = 150, tam = 330, bao = .65, nghi = 1},
	"vo": {di = 60, duoi = 215, tam = 130, bao = .45, nghi = 1.1}, "ban": {di = 45, duoi = 150, tam = 440, giu = 300, bao = .55, nghi = 1.4},
	"nhay": {di = 40, duoi = 130, tam = 300, bao = .7, nghi = 1.1}, "don-tho": {di = 35, duoi = 190, tam = 380, bao = .95, nghi = 1.3},
	"bay": {di = 70, duoi = 170, tam = 260, cao = 185, bao = .55, nghi = 1.3}, "no": {di = 50, duoi = 205, tam = 95, bao = .5, nghi = 1},
	"tach": {di = 50, duoi = 180, tam = 100, bao = .5, nghi = 1}, "khien": {di = 40, duoi = 140, tam = 105, bao = .55, nghi = 1.3},
	"hoi": {di = 40, duoi = 165, tam = 420, giu = 320, bao = .9, nghi = 1.6}, "an": {di = 55, duoi = 230, tam = 100, bao = .5, nghi = 1.4},
	"keo": {di = 40, duoi = 120, tam = 380, bao = .6, nghi = 1.4}, "doc": {di = 35, duoi = 130, tam = 300, bao = .6, nghi = 1.5},
	"boss": {di = 75, duoi = 255, tuan = 200, tam = 700},
}
const BOSS_NHIN := 620.0
const BOSS_DAY := 950.0
const DON := {
	"chem": {gan = 0, xa = 150, bao = .6, nghi = .95}, "lao": {gan = 0, xa = 560, bao = .75, nghi = 1.1},
	"nhay": {gan = 90, xa = 620, bao = .85, nghi = 1.2}, "nem": {gan = 240, xa = 700, bao = .6, nghi = .9},
}
const DANH_XA := ["ban", "bay", "keo", "doc", "hoi", "nhay"]

class Nguoi:
	var x := 0.0
	var y := 0.0
	var vx := 0.0
	var vy := 0.0
	var h := 1
	var dat := false
	var leo := ""          ## "", "vach" hoặc "cay"
	var nuoc := false
	var chim := false
	var cham := 0          ## đang chạm vách phía nào
	var hut := 0.0
	var dem := 0.0
	var ne := 0.0          ## còn bao lâu trong cú lướt né
	var ne_cd := 0.0
	var qua := INF         ## bậc đang rơi xuyên qua
	var qua_t := 0.0
	var vot := false       ## đang bật lên, thả nút thì nhảy thấp
	var ck := 0.0
	var den = null         ## {x, y, dung} khi tự chạy tới một chỗ
	var dg = null
	var nhanh := 1.0
	var nhe_nhang := 0.0
	var an := 0.0          ## đang ẩn mình, quái không thấy

class Quai:
	var kieu := ""
	var x := 0.0
	var y := 0.0
	var x0 := 0.0
	var y0 := 0.0
	var vx := 0.0
	var vy := 0.0
	var h := -1
	var tt := "tuan"
	var ts := .5
	var td := 0.0
	var giu := -1          ## mã của kẻ đang nhắm, -1 là chưa có
	var du := false
	var mo := false        ## đang ẩn
	var chui := false      ## đang chui đất
	var co_dich := false
	var dich_x := 0.0
	var dich_y := 0.0
	var dich_id := -1
	var den := NAN
	var ti := 1.0
	var t := 0.0
	var don := ""
	var don_cu := ""
	var don_co: Array = []
	var lien := 0
	var cho := 0.0
	var trung := false
	var nhip := 1.0
	var lui := 0.0
	var ban_luon := false
	var bay = null
	var sa = null
	var song := true
	var hp := 1
	var max := 1
	var id := 0
	var an := 0.0

# ---- Bản đồ. bac: chỗ đứng. vach: vách đá. cay: thân cây. nuoc: mặt hồ.
static func bac_tai(san: Dictionary, x: float, y: float):
	for b in san.bac:
		if x >= b.a and x <= b.b and absf(b.y - y) < 2:
			return b
	return null

static func cham_bac(san: Dictionary, x: float, tu: float, den: float, qua := INF):
	var g = null
	for b in san.bac:
		if x >= b.a and x <= b.b and tu <= b.y + .5 and den >= b.y and b.y != qua and (g == null or b.y < g.y):
			g = b
	return g

static func nuoc_tai(san: Dictionary, x: float):
	for n in san.nuoc:
		if x > n.a and x < n.b:
			return n
	return null

# ---- Người. i: x, nhay, giuNhay, len, xuong, ne. biet: đã học chạy trên cây, trên nước chưa.
static func buoc_nguoi(p: Nguoi, i: Dictionary, san: Dictionary, biet: Dictionary) -> Array:
	var ev := []
	var x: float = i.get("x", 0)
	var giu_nhay: bool = i.get("giuNhay", false)
	var len_tren: bool = i.get("len", false)
	var nhanh := (p.nhanh if p.nhanh else 1.0) * (.5 if p.chim else 1.0)
	p.hut = .1 if p.dat else maxf(0, p.hut - DT)
	p.dem = .12 if i.get("nhay", false) else maxf(0, p.dem - DT)
	p.ne_cd = maxf(0, p.ne_cd - DT)
	p.ne = maxf(0, p.ne - DT)
	p.qua_t -= DT
	if p.qua_t <= 0:
		p.qua = INF
	if x:
		p.h = So.dau(x)
	if i.get("ne", false) and p.ne_cd <= 0:
		p.ne = NE_GIAY
		p.ne_cd = NE_CHO
		p.vx = p.h * 640.0
		p.vy = 0
		p.leo = ""
		ev.append({k = "luot", x = p.x, y = p.y})
	if p.ne <= 0:
		var muon := x * CHAY * nhanh
		var buoc := (2800.0 if x else 3600.0) * (1.0 if p.dat or p.chim else .8) * DT
		p.vx = muon if absf(muon - p.vx) <= buoc else p.vx + So.dau(muon - p.vx) * buoc
	# Bấm sớm hay hụt chân một chút vẫn nhảy được, bấm nhẹ thì nhảy thấp.
	if p.dem > 0 and (p.hut > 0 or p.leo or p.chim):
		if p.leo == "vach":
			p.vx = -p.cham * CHAY
		p.vy = -620.0 if p.chim else -NHAY
		p.dem = 0
		p.hut = 0
		p.dat = false
		p.leo = ""
		p.vot = true
		ev.append({k = "nhay", x = p.x, y = p.y})
	if p.vot and not giu_nhay and p.vy < -200:
		p.vy *= .45
		p.vot = false
	if p.vy >= 0:
		p.vot = false
	# Chạy lên cây, lên vách bằng chakra dưới bàn chân.
	var vach = null
	var cay = null
	if biet.get("cay", false) and p.ck > 0 and not p.vot and p.ne <= 0:
		if p.cham and x == p.cham and (len_tren or giu_nhay):
			for v in san.vach:
				if v.chan == p.cham and absf(p.x + p.cham * RONG - v.x) < 2 and p.y > v.tren:
					vach = v
					break
		if vach == null and len_tren:
			for c in san.cay:
				if p.x > c.a and p.x < c.b and p.y > c.tren + 2 and p.y <= c.duoi + 2:
					cay = c
					break
	if vach != null or cay != null:
		if not p.leo:
			ev.append({k = "leo", x = p.x, y = p.y})
		p.leo = "vach" if vach != null else "cay"
		p.ck = maxf(0, p.ck - 14 * DT)
		p.vy = -380
		p.y += p.vy * DT
		p.dat = false
		if vach == null:
			p.vx *= .5
		var tren: float = vach.tren if vach != null else cay.tren
		if p.y <= tren:
			p.y = tren
			p.vy = 0
			p.dat = true
			if vach != null:
				p.x += p.cham * (RONG + 6)
			p.leo = ""
			p.cham = 0
			return ev
	else:
		p.leo = ""
		if i.get("xuong", false) and p.dat:
			var b = bac_tai(san, p.x, p.y)
			if b != null and not b.get("day", false):
				p.qua = b.y
				p.qua_t = .25
				p.dat = false
		var cu := p.y
		if p.ne <= 0:
			p.vy += (700.0 if p.chim else G * .55 if p.nhe_nhang else G) * DT
			if p.chim:
				p.vy = minf(p.vy, 150)
			p.y += p.vy * DT
		var dat_cu := p.dat
		p.dat = false
		p.nuoc = false
		var n = nuoc_tai(san, p.x)
		if p.vy >= 0:
			var b = cham_bac(san, p.x, cu, p.y, p.qua)
			if b != null:
				p.y = b.y
				p.vy = 0
				p.dat = true
			elif n != null and biet.get("nuoc", false) and p.ck > 0 and not i.get("xuong", false) and cu <= n.y + .5 and p.y >= n.y:
				p.y = n.y
				p.vy = 0
				p.dat = true
				p.nuoc = true
				p.ck = maxf(0, p.ck - 4 * DT)
			elif n != null and p.y >= n.day:
				p.y = n.day
				p.vy = 0
				p.dat = true
			if p.dat and not dat_cu:
				ev.append({k = "cham-dat", x = p.x, y = p.y})
		var chim: bool = n != null and not p.nuoc and p.y > n.y + 2
		if chim and not p.chim:
			ev.append({k = "tom", x = p.x, y = n.y})
		p.chim = chim
	# Đi ngang và vách chặn.
	var cu_x := p.x
	p.x += p.vx * DT
	p.cham = 0
	for v in san.vach:
		if p.y <= v.tren + 1 or p.y - 60 >= v.duoi:
			continue
		if v.chan == 1 and cu_x + RONG <= v.x + 1 and p.x + RONG >= v.x:
			p.x = v.x - RONG
			if x > 0:
				p.cham = 1
			p.vx = 0
		if v.chan == -1 and cu_x - RONG >= v.x - 1 and p.x - RONG <= v.x:
			p.x = v.x + RONG
			if x < 0:
				p.cham = -1
			p.vx = 0
	p.x = So.kep(p.x, RONG + 2, san.rong - RONG - 2)
	return ev

## Chạm vào bản đồ hoặc bấm đánh khi còn xa thì tự chạy tới. Hai giây không gần thêm thì thôi.
static func tu_di(p: Nguoi, san: Dictionary) -> Dictionary:
	if p.den == null:
		p.dg = null
		return {}
	var d: Dictionary = p.den
	var i := {giuNhay = true}
	if p.dg == null or not is_same(p.dg.d, d):
		p.dg = {d = d, gan = 1e9, t = 0.0}
	var dx: float = d.x - p.x
	var cao: float = p.y - d.y
	var xa := absf(dx) + absf(cao)
	var dung: float = d.get("dung", 0)
	var sat := dung if dung else 14.0
	if xa < p.dg.gan - 10:
		p.dg.gan = xa
		p.dg.t = 0.0
	else:
		p.dg.t += DT
	if (absf(dx) <= sat and absf(cao) < 45 and (p.dat or dung)) or p.dg.t > 2:
		p.den = null
		return i
	if absf(dx) > sat:
		i.x = So.dau(dx)
	if cao > 45:
		var b = null
		for c in san.bac:
			if d.x >= c.a - 40 and d.x <= c.b + 40 and c.y >= d.y - 45 and c.y < p.y - 20 and (b == null or c.y > b.y):
				b = c
		i.len = true
		if p.dat and ((b != null and p.y - b.y <= NHAY * NHAY / 2 / G - 12 and maxf(maxf(b.a - p.x, p.x - b.b), 0) < 110) or p.cham):
			i.nhay = true
	elif cao < -45 and p.dat and absf(dx) < 220:
		i.xuong = true
	return i

# ---- Quái
static func choc(e: Quai, id: int) -> void:
	if e.tt == "tuan" or e.tt == "ve":
		e.tt = "duoi"
		e.ts = .12
		e.giu = id
		e.cho = 0
	elif e.giu == -1:
		e.giu = id

static func vao(e: Quai, tt: String, ts: float) -> void:
	e.tt = tt
	e.ts = ts
	e.td = 0

## Khoảng đất con quái được đi, tính theo bậc đang đứng. Trả về [trái, phải].
static func mep(e, san: Dictionary, le := 26.0) -> Array:
	var bay: bool = e is Quai and e.kieu == "bay"
	var b = bac_tai(san, e.x, e.y0 if bay else e.y)
	if b == null and e is Quai:
		b = bac_tai(san, e.x0, e.y0)
	if b == null:
		b = {a = 0.0, b = san.rong}
	return [minf(b.a + le, b.b), maxf(b.b - le, b.a)]

static func _toi(e: Quai, x: float, toc: float, san: Dictionary) -> bool:
	var m := mep(e, san)
	var dich := So.kep(x, m[0], m[1])
	var dx := dich - e.x
	var buoc := toc * e.nhip * DT
	if absf(dx) <= buoc:
		e.x = dich
		e.vx = 0
		return true
	e.x += So.dau(dx) * buoc
	e.vx = So.dau(dx) * toc
	e.h = So.dau(dx)
	return false

static func _lao(e: Quai, toc: float, m: Array) -> void:
	e.x = So.kep(e.x + e.h * toc * DT, m[0], m[1])

static func _tron(x: float, y: float, r: float, them: Dictionary) -> Dictionary:
	return {k = "vung", x = x, y = y, r = r}.merged(them)

static func _truoc(e: Quai, dai: float, them: Dictionary) -> Dictionary:
	return {k = "vung", x0 = minf(e.x - e.h * 20, e.x + e.h * dai), x1 = maxf(e.x - e.h * 20, e.x + e.h * dai), y0 = e.y - 125, y1 = e.y + 12}.merged(them)

static func _dan(e: Quai, m, toc: float, them: Dictionary) -> Dictionary:
	var y := e.y - 60
	var dx: float = m.x - e.x
	var dy: float = m.y - 55 - y
	var d := So.dai(dx, dy)
	d = d if d else 1.0
	return {k = "ban", x = e.x + e.h * 34, y = y, vx = dx / d * toc, vy = dy / d * toc}.merged(them)

static func _nhay_toi(e: Quai, x: float, y: float, lau: float, cao: float) -> void:
	e.bay = {x0 = e.x, y0 = e.y, x1 = x, y1 = y, t = 0.0, T = lau, cao = cao}
	var h := So.dau(x - e.x)
	e.h = h if h else e.h

static func _dang_nhay(e: Quai) -> bool:
	var n: Dictionary = e.bay
	n.t += DT
	var s := minf(1, n.t / n.T)
	e.x = n.x0 + (n.x1 - n.x0) * s
	e.y = n.y0 + (n.y1 - n.y0) * s - 4 * n.cao * s * (1 - s)
	if s >= 1:
		e.y = n.y1
		e.bay = null
		return true
	return false

static func _tuan(e: Quai, san: Dictionary, r: Hat, d: Dictionary) -> void:
	var tam: float = d.get("tuan", TUAN)
	if is_nan(e.den):
		if e.ts > 0 or not d.di:
			e.vx = 0
			return
		var m := mep(e, san)
		var ben := -1 if e.x > e.x0 else 1
		e.den = So.kep(e.x0 + ben * tam * (.55 + .45 * r.lay()), maxf(m[0], e.x0 - tam), minf(m[1], e.x0 + tam))
	if _toi(e, e.den, d.di, san):
		e.den = NAN
		e.ts = .5 + r.lay() * 1.1

static func gan(e: Quai, muc: Array, xa: float):
	var g = null
	for m in muc:
		if m.an == 0 and absf(m.x - e.x) < xa and absf(m.y - e.y0) < (420 if e.kieu == "boss" else 130) and (g == null or absf(m.x - e.x) < absf(g.x - e.x)):
			g = m
	return g

static func _dau_hieu(e: Quai, ev: Array, bao: float, don: String) -> void:
	e.don = don
	e.trung = false
	vao(e, "bao", bao)
	ev.append({k = "bao", don = don, x = e.x, y = e.y})

static func _bo(e: Quai) -> void:
	e.mo = false
	vao(e, "ve", 0)

static func _duoi(e: Quai, m, san: Dictionary, r: Hat, ban: Array, d: Dictionary, ev: Array) -> void:
	var boss := e.kieu == "boss"
	var xa_nha: float = BOSS_DAY if boss else DAY + d.tam
	if m == null or absf(m.x - e.x0) > xa_nha or absf(m.x - e.x) > xa_nha:
		_bo(e)
		return
	var dx: float = m.x - e.x
	var xa := absf(dx)
	var lech := absf(m.y - (e.y0 if e.kieu == "bay" else e.y))
	var h := So.dau(dx)
	h = h if h else e.h
	if boss:
		_trum(e, m, san, r, xa, lech, h, ev)
		return
	if lech > (260 if DANH_XA.has(e.kieu) else 100):
		e.cho += DT
		_toi(e, m.x - h * 60, d.duoi, san)
		if e.cho > 3:
			_bo(e)
		return
	e.cho = 0
	if e.kieu == "an":  # ẩn mình, vòng ra sau lưng rồi mới hiện ra
		e.mo = true
		var sau: float = m.x - (m.h if m.h else 1) * 78
		var toi_noi := _toi(e, sau, d.duoi, san)
		if e.ts <= 0 and (toi_noi or absf(e.x - sau) < 14):
			e.mo = false
			h = So.dau(m.x - e.x)
			e.h = h if h else 1
			e.vx = 0
			_dau_hieu(e, ev, d.bao, e.kieu)
		return
	if e.kieu == "hoi":
		for b in ban:
			if b.song and b.hp < b.max * .7 and b.id != e.id and absf(b.x - e.x) < 420:
				h = So.dau(b.x - e.x)
				e.h = h if h else e.h
				e.vx = 0
				if e.ts <= 0:
					e.dich_id = b.id
					_dau_hieu(e, ev, d.bao, "hoi-ban")
				return
	var giu: float = d.get("giu", 0)
	if giu and xa < giu * .7 and not e.ban_luon:  # lùi ra rồi mới bắn, hết đường lùi thì bắn luôn
		var g := mep(e, san)
		e.lui += DT
		_toi(e, e.x - h * 200, d.duoi, san)
		e.h = h
		if e.lui > 1.3 or e.x <= g[0] + 1 or e.x >= g[1] - 1:
			e.ban_luon = true
		return
	if xa <= d.tam and e.ts <= 0:
		e.h = h
		e.vx = 0
		e.lui = 0
		e.ban_luon = false
		if e.kieu == "nhay":
			var g := mep(e, san)
			e.dich_x = So.kep(m.x, g[0], g[1])
			e.dich_y = e.y
			e.co_dich = true
		if e.kieu == "don-tho":
			e.chui = true
		_dau_hieu(e, ev, d.bao, e.kieu)
		return
	if xa > d.tam * .85:
		_toi(e, m.x - h * d.tam * .7, d.duoi, san)
	else:
		e.vx = 0
	e.h = h

## Trùm đuổi theo người, chọn đòn theo khoảng cách, không đánh hai lần liền cùng một đòn khi còn đòn khác.
static func _trum(e: Quai, m, san: Dictionary, r: Hat, xa: float, lech: float, h: int, ev: Array) -> void:
	if e.ts <= 0:
		var ds := DON.keys().filter(func(k): return xa >= DON[k].gan and xa <= DON[k].xa and (e.don_co.is_empty() or e.don_co.has(k)))
		if lech > 80:
			ds = ["nhay"] if xa < 700 else []
		if ds.size() > 1:
			ds = ds.filter(func(k): return k != e.don_cu)
		if ds.size():
			var k: String = ds[floori(r.lay() * ds.size())]
			e.don_cu = k
			e.h = h
			e.vx = 0
			if k == "nhay":
				var b = cham_bac(san, m.x, m.y - 8, m.y + 400)
				if b == null:
					b = bac_tai(san, e.x, e.y)
				e.dich_x = So.kep(m.x, minf(b.a + 26, b.b), maxf(b.b - 26, b.a)) if b != null else m.x
				e.dich_y = b.y if b != null else e.y
				e.co_dich = true
			_dau_hieu(e, ev, maxf(.55, DON[k].bao * (.85 if e.ti < .5 else 1.0)), k)
			return
	if xa > 110:
		_toi(e, m.x - h * 95, DI.boss.duoi * (1.1 if e.ti < .5 else 1.0), san)
	else:
		e.vx = 0
	e.h = h

## Mỗi kiểu một cách ra đòn. Trả về true khi đánh xong.
static func _danh(e: Quai, m, san: Dictionary, ev: Array) -> bool:
	match ("boss-" + e.don) if e.kieu == "boss" else e.don:
		"dung":
			if not e.td:
				ev.append(_tron(e.x, e.y - 60, 115, {luc = 1.0}))
			return e.td > .45
		"lao":
			var g := mep(e, san, 20)
			_lao(e, 560, g)
			e.vx = e.h * 560
			if not e.trung:
				ev.append(_truoc(e, 46, {lien = true, luc = 1.2}))
			var het: bool = e.x <= g[0] or e.x >= g[1]
			if e.trung or het or e.td > .75:
				e.vx = 0
				if not e.trung:
					vao(e, "choang", 1.6 if het else 1.1)
					return false
				return true
			return false
		"vo":
			var t := e.td - (0.0 if e.td < .28 else 1.0) * .28
			if t < .16:
				_lao(e, 360, mep(e, san))
				e.vx = e.h * 360
			else:
				e.vx = 0
			if absf(t - .1) < DT / 2:
				e.trung = false
				ev.append(_truoc(e, 74, {luc = .6}))
			return e.td > .6
		"ban":
			if not e.td and m != null:
				ev.append(_dan(e, m, 420, {luc = .9}))
			return e.td > .3
		"nhay":
			if not e.td:
				_nhay_toi(e, e.dich_x, e.y, .58, 190)
			if _dang_nhay(e):
				ev.append(_tron(e.x, e.y - 20, 105, {luc = 1.2, giang = true}))
				return true
			return false
		"don-tho":
			if not e.td:
				e.chui = false
				ev.append(_tron(e.x, e.y - 40, 82, {luc = 1.2, tung = true}))
			return e.td > .4
		"bay":
			var s := e.td / .36
			if not e.td:
				e.sa = {x = e.x, y = e.y}
			if s < 1:
				e.x = e.sa.x + (e.dich_x - e.sa.x) * s
				e.y = e.sa.y + (e.dich_y - e.sa.y) * s * s
				e.vx = e.h * 400
			elif e.sa != null:
				e.x = e.dich_x
				e.y = e.dich_y
				ev.append(_tron(e.x, e.y, 62, {luc = 1.0}))
				e.sa = null
			else:
				e.y += (e.y0 - DI.bay.cao - e.y) * 5 * DT
			return e.td > .85
		"no", "tach", "khien", "an":
			if not e.td:
				ev.append(_truoc(e, 92, {luc = 1.0}))
			return e.td > .3
		"keo":
			if not e.td:
				ev.append(_truoc(e, 390, {luc = .5, keo = true}))
			return e.td > .45
		"doc":
			if not e.td and m != null:
				ev.append({k = "vung-doc", x = So.kep(m.x, 20, san.rong - 20), y = m.y, tu_x = e.x, tu_y = e.y - 60, r = 78.0, luc = .4})
			return e.td > .35
		"hoi":
			if not e.td and m != null:
				ev.append(_dan(e, m, 330, {luc = .6}))
			return e.td > .35
		"hoi-ban":
			if not e.td:
				ev.append({k = "hoi", ai = e.dich_id, x = e.x, y = e.y})
			return e.td > .4
		"boss-chem":
			if e.td < .12:
				_lao(e, 330, mep(e, san))
			if not e.td:
				ev.append(_truoc(e, 175, {luc = 1.0, don = "chem"}))
			return e.td > .35
		"boss-lao":
			var g := mep(e, san, 30)
			_lao(e, 660, g)
			e.vx = e.h * 660
			if not e.trung:
				ev.append(_truoc(e, 62, {lien = true, luc = 1.1, don = "lao"}))
			if e.td > .72 or e.x <= g[0] or e.x >= g[1]:
				e.vx = 0
				return true
			return false
		"boss-nhay":
			if not e.td:
				_nhay_toi(e, e.dich_x, e.dich_y, .62, 230)
			if _dang_nhay(e):
				ev.append(_tron(e.x, e.y - 20, 140, {luc = 1.3, giang = true, don = "nhay"}))
				return true
			return false
		"boss-nem":
			if not e.td and m != null:
				for g in [-.22, .0, .22]:
					var q := _dan(e, m, 470, {luc = .6, don = "nem"})
					var c := cos(g)
					var s := sin(g)
					var vx: float = q.vx * c - q.vy * s
					q.vy = q.vx * s + q.vy * c
					q.vx = vx
					ev.append(q)
			return e.td > .35
	return true

static func buoc_quai(e: Quai, san: Dictionary, r: Hat, ban: Array, muc: Array) -> Array:
	var ev := []
	var d: Dictionary = DI[e.kieu]
	var boss := e.kieu == "boss"
	var m = null
	for c in muc:
		if c.id == e.giu and c.an == 0:
			m = c
			break
	e.t += DT
	e.ts -= DT
	if (e.du or boss) and e.tt == "tuan":
		var g = gan(e, muc, BOSS_NHIN if boss else NHIN)
		if g != null:
			choc(e, g.id)
			return ev
	match e.tt:
		"tuan":
			_tuan(e, san, r, d)
		"duoi":
			_duoi(e, m, san, r, ban, d, ev)
		"bao":
			e.vx = 0
			if e.don == "don-tho" and m != null and e.ts > .42:
				var g := mep(e, san)
				e.x = So.kep(e.x + So.kep(m.x - e.x, -460 * DT, 460 * DT), g[0], g[1])
			if e.don == "bay" and m != null and e.ts > .2:
				e.dich_x = m.x
				e.dich_y = m.y - 45
				e.co_dich = true
				var h := So.dau(m.x - e.x)
				e.h = h if h else e.h
			# Trùm lùi lại lấy đà rồi mới lao, nên đứng sát vẫn đọc được đòn.
			if boss and e.don == "lao" and e.ts > .25:
				_lao(e, -150, mep(e, san, 30))
			if e.ts <= 0:
				vao(e, "danh", 0)
	if e.tt == "danh":
		var xong := _danh(e, m, san, ev)
		if e.tt == "danh":
			e.td += DT
		if xong:  # trùm nổi giận thì ra hai đòn liền mới nghỉ
			e.vx = 0
			e.lien += 1
			if boss and e.ti < .5 and e.lien < 2 and m != null:
				vao(e, "duoi", 0)
			else:
				e.lien = 0
				vao(e, "nghi", (DON[e.don].nghi if boss else d.nghi) + DT)
	elif e.tt == "nghi":
		e.vx = 0
		if e.ts <= 0:
			vao(e, "duoi", .3 + r.lay() * .6 if boss else 0.0)
	elif e.tt == "choang" or e.tt == "dau":
		e.x = So.kep(e.x + e.vx * DT, 22, san.rong - 22)
		e.vx *= .9
		if absf(e.vx) < 4:
			e.vx = 0
		if e.ts <= 0:
			vao(e, "duoi", .15)
	elif e.tt == "ve":
		e.cho += DT
		var toc: float = d.duoi * 1.15
		var xong := _toi(e, e.x0, toc if toc else 1.0, san)
		var y_nha: float = e.y0 - d.get("cao", 0)
		if (xong and absf(e.x - e.x0) < 3 and absf(e.y - y_nha) < 30) or e.cho > 7:
			e.x = e.x0
			e.y = y_nha
			e.giu = -1
			e.cho = 0
			e.den = NAN
			e.lien = 0
			vao(e, "tuan", .6)
			ev.append({k = "ve-cho", x = e.x, y = e.y})
	# Rơi xuống khi bị hất khỏi mép, con bay thì lượn lên xuống.
	if e.kieu == "bay":
		if e.tt != "danh":
			e.y += (e.y0 - d.cao + sin(e.t * 3) * 11 - e.y) * minf(1, 6 * DT)
	elif e.bay == null:
		var cu := e.y
		e.vy += G * DT
		e.y += e.vy * DT
		var b = cham_bac(san, e.x, cu, e.y) if e.vy >= 0 else null
		if b != null:
			e.y = b.y
			e.vy = 0
		elif e.y > san.cao + 200:
			e.x = e.x0
			e.y = e.y0
			e.vy = 0
	return ev
