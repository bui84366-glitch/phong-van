extends Bai
## Kiểm độc lập theo tình huống Google nêu ngày 25/12. Chỉ ra lệnh qua Tran.buoc.
func kiem_tam_bong_dich_guc_sau_hai_cu() -> void:
	for doi in [false, true]:
		var mau = preload("res://thu/thu_phan_than.gd").new()
		var w: Tran = mau.tran(7)
		var a = mau.bia(w, 2000)
		var b = mau.bia(w, 2040)
		w.buoc({chon = a.id})
		mau.goi(w)
		mau.chay(w, 40)
		if not bang(w.c.size(), 8, "tám bóng trước đòn chung"):
			return
		a.hp = roundi(w.c[0].chung * 1.5)
		var hp: int = b.hp
		var x: float = w.p.x
		var ds := w.buoc({o = 0})
		for n in 55:
			ds.append_array(w.buoc({chon = b.id} if n == 1 and doi else {x = -1}))
			if a.hp <= 0 and not w.c.is_empty():
				dung(false, "vẫn còn bóng sau khi đích gục")
				break
		bang(mau.dem(ds, "ha"), 1, "chỉ hạ một lần")
		bang(mau.dem(ds, "cham-cuoi"), 1, "một cú kết")
		bang(ds.filter(func(e): return e.k == "trung" and e.nguon == "hop-kich").size(), 2, "đúng hai bóng chạm đích")
		bang(ds.filter(func(e): return e.k == "tan-bong" and e.vi == "mat-dich").size(), 6, "sáu bóng còn lại tan")
		bang(b.hp, hp, "con bên cạnh không mất máu")
		dung(b.tt != "choang", "con bên cạnh không choáng")
		dung(w.p.x < x - 100, "người thật tự chạy ngược hướng đánh")
