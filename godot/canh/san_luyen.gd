extends Node2D
## Sân đối chiếu độc lập với luật phân thân.
const NEN = preload("res://hinh/san/b18.png")
const SAN = preload("res://hinh/san/khoang-san.webp")
const DUNG = preload("res://hinh/san/dung.webp")
const DONG = preload("res://hinh/san/dong.webp")
const MAU = [1,31,37,38,40]
const HO_TRO = [4,5,9,10,12,13,16,18,20,21,23,27,29,47]
const KHAC = preload("res://hinh/san/vai.webp")
const TEN = {
	1:"Hạ Phong",
	2:"Tiểu Mai",
	3:"Thầy Bạch Mộc",
	4:"Chú Tín",
	5:"Thanh Trúc",
	6:"Nữ kiếm khách",
	7:"Lá",
	8:"Đấu",
	9:"Kính",
	10:"Bím",
	11:"Thầy khăn xanh",
	12:"Bạn cầm cờ",
	13:"Bạn cầm đèn",
	14:"Bóng Tím",
	15:"Cô Lam Chi",
	16:"Thầy Hắc Vân",
	17:"Lãnh Phong",
	18:"Thầy Ngân Hạc",
	19:"Nhật Minh",
	20:"Đào Chi",
	21:"Thầy Hoàng Sa",
	22:"Bà Mộc Hương",
	23:"Thầy Hải Vân",
	24:"Cô Tuyết Ngân",
	25:"Thầy Lôi Hạc",
	26:"Cô Kim Vũ",
	27:"Thầy Thạch Sơn",
	28:"Cô Hồng Ngọc",
	29:"Ông Cổ Tùng",
	30:"Hoàng Quang",
	31:"Bà Ngọc Liên",
	32:"Thầy Vân Du",
	33:"Thầy Lam Yên",
	34:"Thầy Thanh Hổ",
	35:"Thầy Thiết Diện",
	36:"Cô Xà Vũ",
	37:"Tiểu Hổ",
	38:"Hyūga Bạch Dực",
	39:"Hyūga Nguyệt Hà",
	40:"Nara Ảnh Lộc",
	41:"Akimichi Đại Phúc",
	42:"Yamanaka Lan Hương",
	43:"Inuzuka Dã Lang",
	44:"Aburame Tĩnh Lâm",
	45:"Mặc Họa",
	46:"Thầy Mộc Vân",
	47:"Nara Lộc Sơn",
	48:"Tiểu Diệp",
	49:"Sa Lam",
	50:"Phong Cầm",
}
const NHIP = {1:0.44,31:0.72,37:0.32,38:0.49,40:0.66}
var chon := OptionButton.new()
var nut := {}
var vai := 1
var x := 1060.0
var y := 0.0
var vy := 0.0
var huong := 1
var buoc := 0.0
var danh := 0.0
var ne := 0.0
var cho_ne := 0.0
var doi := 0
var trung := 0
var da_trung := false
var dang := -1

func _ready():
	var hang := HBoxContainer.new()
	hang.position = Vector2(180,795)
	hang.add_theme_constant_override("separation",12)
	add_child(hang)
	chon.get_popup().max_size.y = 520
	for id in TEN:
		chon.add_item(str(id)+" · "+TEN[id],id)
	chon.item_selected.connect(func(i): dat_lai(chon.get_item_id(i)))
	hang.add_child(chon)
	for ten in ["←","→","Nhảy","Né","Đánh","Làm lại"]:
		var b := Button.new()
		b.text = ten
		b.custom_minimum_size = Vector2(122,84)
		b.focus_mode = Control.FOCUS_NONE
		nut[ten] = b
		hang.add_child(b)
		b.button_down.connect(thao_tac.bind(ten))
	for b in hang.get_children():
		b.add_theme_font_size_override("font_size",25)

func dat_lai(id):
	vai = id
	x = 1060
	huong = 1
	y = 0
	vy = 0
	buoc = 0
	danh = 0
	ne = 0
	cho_ne = 0
	doi = 0
	trung = 0
	dang = -1
	chon.release_focus()

func _unhandled_key_input(e):
	if e.pressed and not e.echo:
		thao_tac({KEY_SPACE:"Nhảy",KEY_K:"Né",KEY_J:"Đánh",KEY_R:"Làm lại"}.get(e.keycode,""))

func thao_tac(ten):
	if ten=="Làm lại":
		dat_lai(vai)
	elif ten=="Nhảy" and y==0:
		vy = 760
	elif ten=="Né" and cho_ne<=0:
		ne = 0.26
		cho_ne = 0.88
		danh = 0
		doi = 0
		x = clampf(x-huong*134,85,1585)
	elif ten=="Đánh" and ne<=0:
		doi = mini(3,doi+1)

func _physics_process(dt):
	scale = Vector2.ONE*minf(get_viewport_rect().size.x/1670,get_viewport_rect().size.y/941)
	position = (get_viewport_rect().size-Vector2(1670,941)*scale)/2
	y = maxf(0,y+vy*dt)
	vy = vy-1770*dt if y>0 else 0
	ne -= dt
	cho_ne -= dt
	var v = int(Input.is_key_pressed(KEY_RIGHT) or nut["→"].button_pressed)-int(Input.is_key_pressed(KEY_LEFT) or nut["←"].button_pressed)
	if v and danh<=0:
		huong = v
		x = clampf(x+v*dt*(470 if vai==37 else 345),85,1585)
		buoc += dt*(13 if vai==37 else 9)
	dang = int(buoc)%4 if v else -1
	if y>0:
		dang = 1 if vy>0 else 3
	if ne>0:
		dang = 4
	elif danh<=0 and (doi>0 or Input.is_key_pressed(KEY_J) or nut["Đánh"].button_pressed):
		doi = maxi(0,doi-1)
		danh = NHIP.get(vai,0.55)
		huong = 1 if x<=1265 else -1
		da_trung = false
	if danh>0:
		danh -= dt
		var t = 1-danh/NHIP.get(vai,0.55)
		dang = 4 if t<0.25 or t>0.84 else (5 if t<0.52 else 6)
		if t>=0.52 and not da_trung:
			da_trung = true
			if not HO_TRO.has(vai) and absf(x-1265)<=230 and y<=105:
				trung = mini(10,trung+1)
	queue_redraw()

func o_anh():
	var n = vai-1 if dang<0 else MAU.find(vai)*8+dang
	var atlas = DUNG if dang<0 else DONG
	var cot = 5 if dang<0 else 8
	if dang<0 and vai>=46:
		n += 5
	if dang>=0 and not MAU.has(vai):
		var dong := vai-1
		for id in MAU:
			if id<vai:
				dong -= 1
		n = dong*4+[0,1,0,1,2,2,3,2][dang]
		atlas = KHAC
		cot = 12
	return [atlas,n,cot]

func _draw():
	draw_texture(NEN,Vector2.ZERO)
	draw_texture(SAN,Vector2(326,475))
	var o = o_anh()
	var atlas = o[0]
	var n = o[1]
	var cot = o[2]
	draw_set_transform(Vector2(x,655-y),0,Vector2(huong*0.83,0.83))
	draw_texture_rect_region(atlas,Rect2(-128,-180,256,192),Rect2(n%cot*256,floori(float(n)/cot)*192,256,192))
	draw_set_transform(Vector2.ZERO)
	draw_rect(Rect2(0,748,1670,193),Color("102530"))
	draw_rect(Rect2(22,20,510,122),Color("102530"))
	var text = "Hoàn thành" if trung==10 else "Mộc nhân %d/10"%trung
	if HO_TRO.has(vai):
		text = "Diễn động tác"
	draw_string(ThemeDB.fallback_font,Vector2(44,68),TEN[vai]+" · "+text,0,-1,28)
	draw_string(ThemeDB.fallback_font,Vector2(44,112),"← →   Space nhảy   J đánh   K né   R chơi lại",0,-1,21)
