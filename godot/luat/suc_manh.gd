class_name SucManh
## Sức mạnh và nhịp chơi. Chuyển từ game/luat/suc-manh.js.

const DAU := 1000.0
const KHOA := ["hp", "ck", "sd", "yc", "nt"]
const CHIA := {
	3: {hp = .4, ck = .2, sd = .4},
	4: {hp = .35, ck = .2, sd = .35, yc = .1},
	5: {hp = .3, ck = .15, sd = .25, nt = .2, yc = .1},
}

static func _dang_mo(chang: String) -> Array:
	return KHOA.filter(func(k): return Bang.thu_tu(Bang.du.chi_so[k].mo) <= Bang.thu_tu(chang))

static func _gia_nhieu(n: int, k: int) -> float:
	return k * 20 + 10 * (n * k + k * (k - 1) / 2.0)

static func _toi_da(n: int, tien: float) -> int:
	if tien < 20 + 10 * n:
		return 0
	var g := 15.0 + 10 * n
	var k := int(floorf((-g + sqrt(g * g + 20 * tien)) / 10))
	while _gia_nhieu(n, k) > tien:
		k -= 1
	while _gia_nhieu(n, k + 1) <= tien:
		k += 1
	return k

## Chỉ số của người cộng đều tay ở mức sức mạnh sm.
static func chuan(sm: float) -> Dictionary:
	var cong := {}
	if sm > DAU:
		var quy := {hp = 0.0, ck = 0.0, sd = 0.0, yc = 0.0, nt = 0.0}
		var tu := DAU
		var da := ["hp", "ck", "sd"]
		for c in Bang.chang:
			var mo := _dang_mo(c.id)
			for k in mo:
				if not da.has(k):
					quy[k] = _gia_nhieu(0, _toi_da(0, quy.sd) / 2)
			if sm <= tu:
				break
			da = mo
			var den: float = sm if is_same(c, Bang.chang[-1]) else minf(sm, c.sm)
			for k in CHIA[mo.size()]:
				quy[k] += (den - tu) * CHIA[mo.size()][k]
			tu = den
		for k in KHOA:
			cong[k] = _toi_da(0, quy[k])
	var ra := {}
	for k in KHOA:
		ra[k] = int(Bang.du.chi_so[k].goc + Bang.du.chi_so[k].them * cong.get(k, 0))
	return ra

static func quai(sm: float, bac: String, nguoi := 1) -> Dictionary:
	var c := chuan(sm)
	var b: Dictionary = Bang.du.bac[bac]
	return {hp = So.tron(b.don * c.sd * (1 + .8 * (nguoi - 1))), sat = maxi(1, So.tron(c.hp * b.sat)), nang = So.tron(c.hp * b.nang) if b.has("nang") else 0}

static func boss(ma: String, nguoi := 8) -> Dictionary:
	var sm: float = Bang.boss[ma].sm
	var s := quai(sm, "trum", maxi(4, nguoi))
	return {hp = s.hp, sat = s.sat, nang = So.tron(chuan(sm).hp * .45)}

## Mạnh hơn trùm quá năm lần thì đánh nhẹ đi và không có thưởng.
static func qua_manh(sm: float, ma: String) -> bool:
	return sm > 5 * Bang.boss[ma].sm

static func diem(chang: String) -> Dictionary:
	var i := Bang.thu_tu(chang)
	var c: Dictionary = Bang.chang[i]
	var g: float = c.sm - (Bang.chang[i - 1].sm if i else DAU)
	var r := func(x: float) -> int: return maxi(1, So.tron(x))
	var con_quai: int = r.call(.5 * g / (c.gio * 200))
	var truyen: int = r.call(.2 * g / 8)
	var viec: int = r.call(.2 * g / (c.gio * 4))
	return {quai = con_quai, truyen = truyen, viec = viec, trum = r.call(g - con_quai * c.gio * 200 - truyen * 8 - viec * c.gio * 4)}

static func he_so_diem(sm: float, sm_quai: float) -> float:
	return maxf(.02, minf(1, 3 * sm_quai / sm))
