class_name Bai
extends RefCounted
## Bài kiểm. Mỗi lần so thêm một dòng vào loi nếu sai.

var loi: Array[String] = []
var so_lan := 0

func dung(dieu_kien: bool, noi: String) -> bool:
	so_lan += 1
	if not dieu_kien:
		loi.append(noi)
	return dieu_kien

func bang(co, can, noi: String) -> bool:
	return dung(typeof(co) == typeof(can) and co == can, "%s: có %s, cần %s" % [noi, co, can])

func gan(co: float, can: float, noi: String, lech := 1e-3) -> bool:
	return dung(absf(co - can) <= lech, "%s: có %s, cần %s ± %s" % [noi, co, can, lech])
