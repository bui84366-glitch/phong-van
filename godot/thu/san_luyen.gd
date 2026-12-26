extends SceneTree

func _initialize():
	call_deferred("kiem")

func kiem():
	var san = load("res://canh/san_luyen.tscn").instantiate()
	root.add_child(san)
	san.set_physics_process(false)
	for id in san.TEN:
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
		assert(san.trung==3)
	print("Đạt sân luyện ",san.TEN.size())
	quit()
