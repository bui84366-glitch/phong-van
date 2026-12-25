class_name Thuat
## Sức và cấp của từng thuật. Chuyển từ game/luat/thuat.js. Tên, ấn, giá nằm ở du-lieu/bang.json.

const PHI := {choang = .75, troi = .85, te = .85, ao = .85, mu = .85, lun = .85, cham = .9, hat = .92, hut = .92, doc = .92, chay = .92}
const CAP := 7

static func nhan(id: String) -> float:
	return Bang.du.kieu[Bang.thuat[id].kieu].nhan

## Sức một lần ra thuật, tính bằng số đòn đánh thường.
static func suc(id: String) -> float:
	var t: Dictionary = Bang.thuat[id]
	return So.tron((.9 + .22 * t.hoi + .09 * t.ck) * nhan(id) * PHI.get(t.hieu, 1.0) * 100) / 100.0

static func cap(id: String, c: int) -> Dictionary:
	if not Bang.thuat.has(id) or c < 1 or c > CAP:
		return {}
	var t: Dictionary = Bang.thuat[id]
	var i := mini(Bang.chang.size() - 1, Bang.thu_tu(t.mo) + floori((c - 1) * 1.5))
	var dau: float = Bang.chang[i - 1].sm if i > 0 else 0.0
	var g: float = Bang.chang[i].sm - (dau if dau else SucManh.DAU)
	return {sm = dau, tn = So.tron(g * .035 * (1 + .1 * c)), suc = So.tron((1 + .15 * (c - 1)) * 100) / 100.0, hoi = So.tron(t.hoi * (1 - .03 * (c - 1)) * 10) / 10.0}

static func khac(danh, chiu) -> float:
	if not danh or not chiu:
		return 1.0
	return 1.3 if Bang.du.he[danh].khac == chiu else .75 if Bang.du.he[chiu].khac == danh else 1.0
