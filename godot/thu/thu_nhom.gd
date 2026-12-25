extends Bai
## Mỗi ô trong ảnh năm người phải chứa trọn đúng một người, chân sát đáy ô.
func kiem_moi_o_tron_mot_nguoi() -> void:
	var a := Image.load_from_file(ProjectSettings.globalize_path("res://mau/nam-nguoi.png"))
	for i in Nhom.O.size():
		var o := Rect2i(Nhom.O[i])
		var vien := 0
		for y in range(o.position.y, o.end.y):
			for x in [o.position.x, o.end.x - 1]:
				vien += int(a.get_pixel(x, y).a > .4)
		for x in range(o.position.x, o.end.x):
			vien += int(a.get_pixel(x, o.position.y).a > .4) + int(o.end.y < a.get_height() and a.get_pixel(x, o.end.y).a > .4)
		dung(vien < 4, "người %d bị cắt ở viền ô (%d điểm)" % [i, vien])
		var trai := 9999
		var phai := -1
		for x in range(o.position.x, o.end.x):
			for y in range(o.end.y - 14, o.end.y):
				if a.get_pixel(x, y).a > .4:
					trai = mini(trai, x - o.position.x)
					phai = maxi(phai, x - o.position.x)
		dung(phai > 0 and absf((trai + phai) / 2.0 - Nhom.TAM[i]) < 12, "tâm chân người %d: đo %.0f, ghi %.0f" % [i, (trai + phai) / 2.0, Nhom.TAM[i]])

func kiem_nguoi_trong_tranh_ho_tong() -> void:
	var a := Image.load_from_file(ProjectSettings.globalize_path("res://hinh/buoi-hoc/nguoi-trong-tranh.png"))
	bang(a.get_size(), Vector2i(1700, 350), "cỡ tờ hình")
	for i in 5:
		var o := a.get_region(Rect2i(i * 340, 0, 340, 350))
		var u := o.get_used_rect()
		dung(u.position.x > 0 and u.end.x < 340 and u.position.y > 0, "người %d chạm mép ô %s" % [i, u])
		dung(u.end.y >= 348 and u.size.y > 200, "người %d phải đứng sát đáy, cao đủ %s" % [i, u])
