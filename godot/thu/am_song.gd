extends SceneTree
## godot --headless --path godot -s thu/am_song.gd
var ds: Array[String] = []
var loi := 0
var san
var thu := AudioEffectCapture.new()

func _init() -> void:
	call_deferred("chay")

func kiem(ok: bool, ten: String) -> void:
	print("Đạt " if ok else "LỖI ", ten)
	if not ok:
		loi += 1

func buoc(n: int, i := {}) -> void:
	for j in n:
		san.am.nhan(san.w,san.w.buoc(i if not j else {}))

func dinh() -> float:
	var k := 0.0
	for v in thu.get_buffer(thu.get_frames_available()):
		k = maxf(k,maxf(absf(v.x),absf(v.y)))
	return k

func chay() -> void:
	thu.buffer_length = 1.0
	AudioServer.add_bus_effect(0,thu)
	san = load("res://canh/san_thu.tscn").instantiate()
	root.add_child(san)
	san.set_physics_process(false)
	var a = san.am
	a.phat.connect(func(s): ds.append(s))
	await create_timer(.3).timeout
	var peak := dinh()
	kiem(peak > 0 and peak < 1,"tín hiệu nền + nhạc %f" % peak)
	kiem(a.bang.size()==128 and a.bang.keys().all(func(k): return Bang.thuat.has(k)) and not a.mau.values().has(null),"128 thuật và mẫu")
	for i in [1,2,0]:
		san.mo(i)
		buoc(90)
		kiem(a.nhac.playing and a.nhac.stream.loop_end > 0,"nhạc vùng %d" % i)
	san.cap = 7
	san.mo(0)
	ds.clear()
	buoc(33,{o=0})
	kiem(san.w.c.size()==8 and ds.count("hien-ao")==1,"8 ảo ảnh, một âm")
	buoc(370)
	kiem(san.w.c.is_empty() and ds.has("tan-ao"),"hết hạn")
	san.mo(0)
	ds.clear()
	buoc(53,{o=1})
	kiem(ds.count("hien-bong")==1,"8 bóng")
	await create_timer(.25).timeout
	buoc(90,{o=1})
	kiem(ds.has("lao") and ds.has("tan-bong") and ds.count("cham-cuoi")==1,"hợp kích "+str(ds))
	san.mo(0)
	ds.clear()
	buoc(55,{o=1})
	san.w.q[0].hp = 0
	buoc(3,{o=1})
	kiem(not ds.has("cham-cuoi") and not ds.has("lao"),"hụt")
	san.mo(0)
	buoc(1,{o=0})
	san.w.bi_danh(null,1)
	ds.clear()
	buoc(40)
	kiem(ds.has("pha-an") and san.w.c.is_empty(),"ngắt ấn")
	san.mo(0)
	buoc(43,{o=1})
	var e = san.w.q[0]
	e.x = san.w.p.x + 60
	e.tt = "bao"
	e.ts = .25
	e.don = "dung"
	ds.clear()
	buoc(1,{ne=true})
	kiem(ds.has("doi-cho") and not ds.has("ne"),"đổi chỗ")
	a.dat_bat(false)
	await create_timer(.25).timeout
	thu.clear_buffer()
	await create_timer(.12).timeout
	kiem(dinh()==0,"tắt âm")
	a.dat_bat(true)
	await create_timer(.2).timeout
	kiem(dinh()>0,"bật lại")
	san.queue_free()
	await create_timer(.35).timeout
	AudioServer.remove_bus_effect(0,0)
	quit(1 if loi else 0)
