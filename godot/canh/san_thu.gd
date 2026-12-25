extends Node2D
## Sân kiểm tra âm thanh. Hình khối chỉ vị trí của đối tượng thật trong Tran.
const Am = preload("res://am/tran_am.gd")
const O := ["phan-than","phan-than-bong","phi-tieu","cau-lua","the-than"]
const VUNG := ["Học viện", "Đường đèo", "Trận trùm"]
var am := Am.new()
var w: Tran
var bam := {}
var chon := "cau-lua"
var trang := 0
var vung := 0
var cap := 1
var cuoi := ""
var con := 0.0
var ket_thuc := false

func _ready() -> void:
	add_child(am)
	am.phat.connect(func(ten): cuoi = ten; con = .65)
	mo(0)

func mo(i: int) -> void:
	vung = i
	ket_thuc = false
	bam.clear()
	var san := {rong=1366,cao=768,bac=[{a=0,b=1366,y=535,day=true}],cay=[],vach=[],nuoc=[]}
	var o := O.duplicate()
	o[3] = chon
	var hoc := {}
	for id in o:
		hoc[id] = cap
	w = Tran.new({san=san,x=360,y=535,sm=20000,thuat=hoc,o=o})
	if i == 2:
		w.them_boss("hac-van",820,535,1)
	else:
		w.them_quai("moc-nhan" if i == 0 else "lon-rung",750,535)
	am.doi_nhac(["san-nang","vuot-deo","tran-bao"][i])
	am.dat_nen(i == 0)
	am.duong = 0
	am.muc = -1
	am.lan_cuoi.clear()
	for a in am.kenh:
		a.stop()

func _unhandled_key_input(e: InputEvent) -> void:
	if not e.pressed or e.echo:
		return
	match e.keycode:
		KEY_M: am.dat_bat(not am.bat)
		KEY_N:
			am.cho_nhac = not am.cho_nhac
			am._dong_bo()
		KEY_R:
			mo(vung)
			am.giao_dien("ui-mo")
		KEY_BRACKETLEFT, KEY_BRACKETRIGHT:
			var ds := Bang.thuat.keys()
			chon = ds[posmod(ds.find(chon) + (1 if e.keycode == KEY_BRACKETRIGHT else -1),ds.size())]
			w.p.o[3] = chon
			w.p.thuat[chon] = cap
			w.biet.cay = chon == "chay-cay"
			w.biet.nuoc = chon == "chay-nuoc"
			am.giao_dien("chon")
		KEY_P:
			trang = trang % 38 + 1
			am.moc_truyen("P%02d" % trang)
		KEY_F:
			am.giao_dien(am.bang[chon][1])
		KEY_TAB:
			mo((vung + 1) % 3)
			am.giao_dien("ui-dong")
		KEY_C:
			cap = 7 if cap == 1 else 1
			mo(vung)
		KEY_SPACE: bam.danh = true
		KEY_UP: bam.nhay = true
		KEY_SHIFT: bam.ne = true
		KEY_H: bam.com = true
		KEY_T: bam.doi = true
		KEY_1,KEY_2,KEY_3,KEY_4,KEY_5: bam.o = e.keycode - KEY_1

func _physics_process(dt: float) -> void:
	if am.tam:
		return
	bam.x = int(Input.is_key_pressed(KEY_RIGHT)) - int(Input.is_key_pressed(KEY_LEFT))
	bam.giuNhay = Input.is_key_pressed(KEY_UP)
	bam.giu = Input.is_key_pressed(KEY_SPACE)
	bam.nap = Input.is_key_pressed(KEY_Z)
	var ds := w.buoc(bam)
	bam = {}
	am.nhan(w,ds)
	if vung == 2 and not ket_thuc and not w.q[0].hp:
		ket_thuc = true
		am.doi_nhac("sau-mua")
	con -= dt
	queue_redraw()

func chu(x: float, y: float, s: String, size := 20, c := Color("fff2cd")) -> void:
	draw_string(ThemeDB.fallback_font,Vector2(x,y),s,HORIZONTAL_ALIGNMENT_LEFT,-1,size,c)

func hinh(m, c: Color) -> void:
	var p := Vector2(m.x,m.y)
	draw_circle(p+Vector2(0,-76),17,c)
	draw_rect(Rect2(p+Vector2(-16,-54),Vector2(32,42)),c)
	for h in [-1,1]:
		draw_line(p+Vector2(h*7,-16),p+Vector2(h*14,0),c,8)
	draw_line(p+Vector2(-15,-78),p+Vector2(15,-78),Color("142832"),6)

func _draw() -> void:
	draw_rect(Rect2(0,0,1366,768),Color("102533"))
	draw_circle(Vector2(1150,230),88,Color("f3bb79"))
	for i in 12:
		var x := i*135.0
		draw_colored_polygon(PackedVector2Array([Vector2(x-200,535),Vector2(x,255+sin(i*2.1)*70),Vector2(x+200,535)]),Color("20414a"))
	draw_rect(Rect2(0,535,1366,233),Color("13202e"))
	draw_line(Vector2(0,535),Vector2(1366,535),Color("d6a764"),5)
	chu(46,57,"PHONG VÂN    /    " + VUNG[vung],30)
	chu(46,101,"Máu %d/%d     Chakra %d/%d     Cấp thuật %d" % [w.p.hp,w.p.hp_max,w.p.ck,w.p.ck_max,cap])
	chu(920,56,"M  Âm %s     N  Nhạc %s" % ["bật" if am.bat else "tắt","bật" if am.cho_nhac else "tắt"])
	if con > 0:
		chu(46,147,cuoi,19,Color("82ded2"))
	for e in w.q:
		if e.hp:
			hinh(e,Color("f08c75"))
			chu(e.x-40,e.y-111,str(e.hp))
			if e.tt == "bao":
				chu(e.x-7,e.y-143,"!",32,Color.YELLOW)
	for b in w.c:
		hinh(b,Color("81d7cc") if b.that else Color("81d7cc80"))
	for d in w.d:
		draw_circle(Vector2(d.x,d.y),7,Color.YELLOW)
	if w.p.hp:
		hinh(w.p,Color("81d7cc"))
		draw_circle(Vector2(w.p.x,w.p.y-107),5,Color.GREEN)
	else:
		chu(490,310,"Đã gục · R để thử lại",32)
	for i in O.size():
		var id: String = w.p.o[i]
		var x := 46.0+260*i
		chu(x,587,"%d   %s" % [i+1,Bang.thuat[id].ten],20,Color("89e5ce"))
		if w.p.hoi.get(id,0):
			chu(x,616,"%.1f s" % w.p.hoi[id],16)
	chu(46,662,"← →  Di chuyển     ↑  Nhảy     Shift  Né / đổi chỗ     Space  Đánh     Z  Nạp     H  Ăn     T  Mục tiêu")
	chu(46,705,"2 lần nữa  Hợp kích     C  Đổi cấp 1 / 7     Tab  Đổi sân     R  Thử lại",19,Color("aec1cb"))
	chu(46,743,"[ ]  Chọn thuật ô 4     F  Nghe thử thuật     P  Nghe thử chặng %s" % ("P%02d" % trang if trang else "01–38"),18,Color("aec1cb"))
