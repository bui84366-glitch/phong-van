class_name PhanThan
## Hai thuật có sự kiện riêng. Âm thanh chỉ đọc các sự kiện đã xác nhận.
class BanSao extends DiChuyen.Nguoi:
	var id := 0
	var that := false
	var tuoi := 0.0
	var khoi := 0.0
	var nhip := 0.0
	var luc := 0.0
	var cho := 0.0
	var dich := -1
	var lao := false
	var le := 0.0

static func _tan(w: Tran, m: BanSao) -> void:
	if w.c.has(m):
		w.c.erase(m)
		w.bao("tan-bong" if m.that else "tan-ao", m)

static func goi(w: Tran, id: String, cap: Dictionary) -> void:
	if id not in ["phan-than", "phan-than-bong"]:
		return
	var n := clampi(w.p.thuat[id] + 1, 2, 8)
	var bac = DiChuyen.bac_tai(w.san, w.p.x, w.p.y)
	while w.c.size() + n > 8:
		var ao := w.c.filter(func(m): return not m.that)
		_tan(w, w.c[0] if ao.is_empty() else ao[0])
	for i in n:
		var m := BanSao.new()
		w.dem += 1
		m.id = w.dem
		m.that = id == "phan-than-bong"
		m.le = (1 if i % 2 else -1) * (42 + floori(i / 2.0) * 36)
		m.x = So.kep(w.p.x + m.le, bac.a + 22 if bac else 22, bac.b - 22 if bac else w.san.rong - 22)
		m.y = w.p.y
		m.dat = w.p.dat
		m.khoi = .15 + i * .04
		m.luc = w.suc_danh() * cap.suc / n
		w.c.append(m)
		w.bao("hien-bong" if m.that else "hien-ao", m)

static func bam_lan_hai(w: Tran, id: String) -> bool:
	if id not in ["phan-than","phan-than-bong"]:
		return false
	var ds := w.c.filter(func(m): return m.that == (id == "phan-than-bong"))
	if ds.is_empty():
		return false
	if ds[0].tuoi < .6 or ds[0].dich >= 0:
		return true
	if id == "phan-than":
		for m in ds:
			_tan(w, m)
		return true
	var e := w.muc_tieu(w.p.muc)
	if not e or So.xa(w.p, e) > 700:
		e = w.gan(w.p, Tran.thay, 700)
	if not e:
		w.bao("hut", w.p, {id = id})
		return true
	for i in ds.size():
		ds[i].dich = e.id
		ds[i].cho = i * .05
	return true

static func _nguy(w: Tran, m) -> bool:
	for e in w.q:
		if Tran.con(e) and e.tt == "bao" and e.ts <= .4 and absf(m.y - e.y) < 120:
			if e.don == "dung" and absf(e.x - m.x) <= 131:
				return true
			if e.don == "lao" and (m.x - e.x) * e.h >= -20 and absf(m.x - e.x) < 66 + 560 * (.4 - e.ts):
				return true
	for k in w.d:
		if not k.ta:
			for i in 25:
				if Tran.trung_dan({x=k.x+k.vx*i*Tran.DT,y=k.y+k.vy*i*Tran.DT},m):
					return true
	return false

static func doi_cho(w: Tran) -> bool:
	if w.c.is_empty() or w.p.ne_cd or w.p.ket != null or not _nguy(w,w.p):
		return false
	var e := w.muc_tieu(w.p.muc)
	var chon: BanSao
	for m in danh_duoc(w):
		if m.that and m.dich < 0 and not _nguy(w,m):
			if not chon or (e and So.xa(m,e) < So.xa(chon,e)):
				chon = m
	if not chon:
		return false
	var x := w.p.x
	var y := w.p.y
	w.doi_cho(chon.x,chon.y)
	chon.x = x
	chon.y = y
	w.p.ne_cd = DiChuyen.NE_CHO
	w.p.bat = .35
	for q in w.q:
		if q.giu == w.p.id:
			q.giu = chon.id
	w.bao("doi-cho",w.p)
	return true

static func buoc(w: Tran) -> void:
	for m: BanSao in w.c.duplicate():
		m.tuoi += Tran.DT
		if m.tuoi >= (8.0 if m.that else 6.0):
			_tan(w,m)
			continue
		if m.khoi:
			m.khoi = So.giam(m.khoi)
			if not m.khoi:
				for q in w.q:
					if q.tt == "duoi" and So.xa(q,m) < (620 if q.boss else 480):
						nhin_nham(w,q)
			continue
		if m.dich >= 0:
			_hop(w,m)
			continue
		var e := w.muc_tieu(w.p.muc)
		if not e or So.xa(w.p,e) > 900:
			e = w.gan(w.p,Tran.thay,700)
		var tx: float = (e.x if e else w.p.x) + m.le * .65
		m.ck = 1000
		m.den = {x=So.kep(tx,22,w.san.rong-22), y=e.y0 if e else w.p.y, dung=6}
		DiChuyen.buoc_nguoi(m,DiChuyen.tu_di(m,w.san),w.san,w.biet)
		m.nhip = So.giam(m.nhip)
		if e and m.that and not m.nhip and So.xa(m,e) <= Tran.tam("",e):
			m.nhip = .9
			var don := {tu=m,nguon="bong",id="phi-tieu",sat=m.luc*2/3}
			if e.kieu == "bay":
				w.nem(e,don,m)
			else:
				w.danh_trung(e,don.sat,{tu=m,nguon="bong"})

static func _hop(w: Tran, m: BanSao) -> void:
	var e := w.muc_tieu(m.dich)
	if not e:
		_tan(w,m)
		return
	if m.cho:
		m.cho = So.giam(m.cho)
		return
	if not m.lao:
		m.lao = true
		w.bao("lao",m)
	var v := Vector2(m.x,m.y).move_toward(Vector2(e.x,e.y), 1150*Tran.DT)
	m.x = v.x
	m.y = v.y
	if So.xa(m,e) > 24:
		return
	var cuoi := not w.c.any(func(b): return b != m and b.dich == e.id)
	w.danh_trung(e,m.luc*5,{tu=m,nguon="hop-kich",dot=true})
	if cuoi or not e.hp:
		w.bao("cham-cuoi",e)
		if e.hp:
			w.gay(e,"choang",0,.8/1.2)
	else:
		w.bao("cham-bong",e)
	_tan(w,m)

static func danh_duoc(w: Tran) -> Array:
	return w.c.filter(func(m): return not m.khoi)

static func nhin_nham(w: Tran, e: Tran.QuaiTran) -> void:
	var ds := danh_duoc(w)
	ds.append(w.p)
	e.giu = ds[floori(w.r.lay()*ds.size())].id if ds.size()>1 else w.p.id

static func trung_don(w: Tran, m) -> bool:
	if not m.that or m.khoi or not w.c.has(m):
		return false
	_tan(w,m)
	return true

static func quet(w: Tran, loc: Callable) -> void:
	for m in danh_duoc(w):
		if m.that and loc.call(m):
			_tan(w,m)

static func tan_het(w: Tran) -> void:
	for m in w.c.duplicate():
		_tan(w,m)
