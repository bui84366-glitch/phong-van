extends SceneTree

func _initialize():
	call_deferred("kiem")

func kiem():
	var san = load("res://canh/san_luyen.tscn").instantiate()
	root.add_child(san)
	san.set_physics_process(false)
	var da_xem = {}
	assert(san.chon.item_count==50)
	for id in san.TEN:
		san.dat_lai(id)
		for f in range(-1,8):
			san.dang = f
			var o = san.o_anh()
			assert(o[1]>=0 and o[1]<o[2]*o[0].get_height()/192)
			da_xem[[o[0],o[1]]] = true
		san.dat_lai(id)
		san.thao_tac("Né")
		san.thao_tac("Đánh")
		assert(san.doi==0)
		san.dat_lai(id)
		san.thao_tac("Nhảy")
		san._physics_process(0.02)
		assert(san.y>0)
		for i in 60:
			san._physics_process(0.02)
		assert(san.y==0)
		for j in 3:
			san.thao_tac("Đánh")
		for i in 150:
			san._physics_process(0.02)
			assert(san.dang>=-1 and san.dang<=7)
		assert(san.trung==(0 if san.HO_TRO.has(id) else 3))
		san.queue_redraw()
		await process_frame
	assert(da_xem.size()==270)
	print("Đạt sân luyện ",san.TEN.size())
	quit()
