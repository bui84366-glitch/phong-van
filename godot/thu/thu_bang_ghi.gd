extends Bai
## Bản Godot phải ra đúng như bộ luật JS: cùng công thức, cùng vị trí, cùng sự kiện ở mọi mốc.

static var du: Dictionary

func _init() -> void:
	if du.is_empty():
		du = JSON.parse_string(FileAccess.get_file_as_string("res://thu/bang-ghi.json"))

func kiem_cong_thuc_suc_manh() -> void:
	for d in du.congThuc.chuan:
		var c := SucManh.chuan(d[0])
		for k in d[1]:
			gan(c[k], d[1][k], "chuẩn %s ở %s" % [k, d[0]])
	for d in du.congThuc.quai:
		var c := SucManh.quai(d[0], d[1])
		for k in d[2]:
			gan(c[k], d[2][k], "quái %s %s ở %s" % [d[1], k, d[0]])
	for d in du.congThuc.diem:
		var c := SucManh.diem(d[0])
		for k in d[1]:
			gan(c[k], d[1][k], "điểm %s ở %s" % [k, d[0]])
	for d in du.congThuc.boss:
		var c := SucManh.boss(d[0], 8)
		for k in d[1]:
			gan(c[k], d[1][k], "trùm %s %s" % [d[0], k])

func kiem_cong_thuc_thuat_va_so_ngau_nhien() -> void:
	for d in du.congThuc.suc:
		gan(Thuat.suc(d[0]), d[1], "sức " + d[0])
		for i in 3:
			var c := Thuat.cap(d[0], [1, 4, 7][i])
			for k in d[2][i]:
				gan(c[k], d[2][i][k], "cấp %d %s của %s" % [[1, 4, 7][i], k, d[0]])
	for d in du.congThuc.hat:
		var r := Hat.new(d[0])
		for x in d[1]:
			gan(r.lay(), x, "hạt " + d[0], 1e-12)

func kiem_moi_bang_ghi_khop_tung_moc() -> void:
	for b in du.bang:
		phat_lai(b)

## Mã -1 hoặc chữ trong băng ghi: luật JS không ghi sự kiện đó là của nhân vật nào.
func phat_lai(b: Dictionary) -> void:
	var w := Tran.new(b.tao.merged({"san": du.san[b.san]}))
	for o in b.quai:
		w.them(o)
	for o in b.boss:
		w.them_boss(o[0], o[1], o[2])
	var giu := {}
	var k := 0
	var m := 0
	var s := 0
	for n in int(b.giay * 60):
		var i := giu
		if k < b.bam.size() and int(b.bam[k][0]) == n:
			giu = b.bam[k][1]
			i = giu.merged(b.bam[k][2] if b.bam[k].size() > 2 else {})
			k += 1
		for e in w.buoc(i):
			if s >= b.ev.size():
				dung(false, "%s: thừa sự kiện %s ở nhịp %d" % [b.ten, e.k, n])
				return
			var g: Array = b.ev[s]
			var khop: bool = int(g[0]) == n and g[1] == e.k and (g[2] is String or int(g[2]) == -1 or int(g[2]) == e.ai) and absf(e.get("sat", 0) - g[5]) < .01 and (g[3] == null or absf(e.get("x", 0) - g[3]) < .01)
			if not dung(khop, "%s: nhịp %d có %s của %s, băng ghi là %s" % [b.ten, n, e, e.ai, g]):
				return
			s += 1
		if w.p.hp <= 0:
			w.dung_day()
		if n % 30 == 29:
			var g: Array = b.moc[m]
			m += 1
			var co := [w.p.x, w.p.y, w.p.vx, w.p.vy, w.p.hp, w.p.ck, w.p.diem, w.p.bat]
			for j in 8:
				if not dung(absf(co[j] - g[1][j]) < .01, "%s: nhịp %d người %s có %s, cần %s" % [b.ten, n, ["x", "y", "vx", "vy", "hp", "ck", "diem", "bat"][j], co[j], g[1][j]]):
					return
			if not dung(w.q.size() == g[2].size() and w.d.size() == int(g[3]) and w.v.size() == int(g[4]), "%s: nhịp %d sai số quái, đạn hoặc vũng độc" % [b.ten, n]):
				return
			for j in w.q.size():
				var q = w.q[j]
				var c: Array = g[2][j]
				if not dung(q.id == int(c[0]) and absf(q.x - c[1]) < .01 and absf(q.y - c[2]) < .01 and q.hp == int(c[3]) and q.tt == c[4] and q.giu == int(c[6]), "%s: nhịp %d quái %s có [%s %s %s %s giữ %s], cần %s" % [b.ten, n, q.kieu, q.x, q.y, q.hp, q.tt, q.giu, c]):
					return
	dung(s == b.ev.size(), "%s: thiếu %d sự kiện" % [b.ten, b.ev.size() - s])
