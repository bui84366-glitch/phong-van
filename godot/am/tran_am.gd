extends Node
## Nhận đúng một lô sự kiện sau mỗi Tran.buoc. Không điều khiển luật trận.
signal phat(ten: String)

const DON := {
	"cham-bong":"dam", "luot":"ne", "nhay":"nhay", "cham-dat":"tiep-dat", "tom":"thuy",
	"leo":"go-chan", "truot":"luot-gio", "hut":"luot-gio", "the":"khoi",
	"nap":"suc", "hong-an":"pha-an", "cho-hoi":"thieu", "thieu-ck":"thieu",
	"do":"chan", "chan":"chan", "bi-danh":"va-dap", "guc":"ha", "ha":"ha",
	"hoi":"hoi", "hien":"hien", "tach":"khoi", "noi-gian":"canh-bao",
	"sap-no":"canh-bao", "bao":"canh-bao", "no":"no", "ban":"vat-nem",
	"vung":"luot-gio", "vung-doc":"doc", "nem":"vat-nem", "ve-cho":"la",
	"hien-ao":"hien-ao", "tan-ao":"tan-ao", "hien-bong":"hien-bong",
	"tan-bong":"tan-bong", "doi-cho":"doi-cho", "lao":"lao", "cham-cuoi":"cham-cuoi"
}
const UU_TIEN := ["canh-bao","doi-cho","cham-cuoi","ha","pha-an"]
var bang: Dictionary = JSON.parse_string(FileAccess.get_file_as_string("res://am/thuat.json"))
var chang: Dictionary = JSON.parse_string(FileAccess.get_file_as_string("res://am/chang.json"))
var nen := AudioStreamPlayer.new()
var nhac := AudioStreamPlayer.new()
var bai := "san-nang"
var cho_nhac := true
var trong_san := true
var kenh: Array[AudioStreamPlayer] = []
var mau := {}
var lan_cuoi := {}
var bat := true
var tam := false
var duong := 0.0
var moc := 0.0
var muc := -1

func _ready() -> void:
	for ten in DON.values() + chang.values() + ["chon","buoc-chan","nuoc-chan","dam","go-moc","khoa","ao","ket-an","ui-mo","ui-dong","chuong","nhan","len","mo-giay","giay-vun","giay-nhan","giay-uot","giay-chay","giay-cat"]:
		_nap(ten)
	for bo in bang.values():
		for ten in bo:
			_nap(ten)
	for i in 8:
		var a := AudioStreamPlayer.new()
		add_child(a)
		kenh.append(a)
	add_child(nen)
	add_child(nhac)
	nhac.volume_db = -10
	doi_nhac(bai)
	nen.stream = load("res://am/san-tap.ogg")
	nen.stream.loop = true
	nen.volume_db = -12
	_dong_bo()

func _nap(ten: String) -> void:
	if ten and not mau.has(ten):
		mau[ten] = load("res://am/" + ten + ".wav")

func _notification(what: int) -> void:
	if what in [NOTIFICATION_APPLICATION_FOCUS_OUT, NOTIFICATION_APPLICATION_FOCUS_IN]:
		tam = what == NOTIFICATION_APPLICATION_FOCUS_OUT
		if is_node_ready():
			_dong_bo()

func _exit_tree() -> void:
	for a in kenh + [nhac,nen]:
		a.stop()
		a.stream = null

func _dong_bo() -> void:
	nhac.stream_paused = not (bat and cho_nhac and not tam)
	if bat and not tam:
		if not trong_san:
			nen.stop()
		elif not nen.playing:
			nen.play()
	else:
		nen.stop()
		for a in kenh:
			a.stop()
		lan_cuoi.clear()

func dat_bat(on: bool) -> void:
	bat = on
	_dong_bo()

func _tieng(ten: String) -> void:
	if not ten or not bat or tam or moc - lan_cuoi.get(ten, -1.0) < .08:
		return
	var uu := ten in UU_TIEN
	var i := 0
	for a in kenh:
		i += 1
		if not uu and i > 5:
			return
		if not a.playing:
			a.stream = mau[ten]
			a.volume_db = -10 if uu else -17
			a.play()
			lan_cuoi[ten] = moc
			phat.emit(ten)
			return

## Gọi đúng lúc sự kiện trong 38-CHANG.md xảy ra, không tự phát khi vào vùng.
func moc_truyen(id: String) -> void:
	_tieng(chang.get(id,""))

func giao_dien(ten: String) -> void:
	if mau.has(ten):
		_tieng(ten)

func nhan(w: Tran, ds: Array) -> void:
	moc += Tran.DT
	if w.p.muc != muc:
		muc = w.p.muc
		if muc != -1:
			_tieng("chon")
	if w.p.dat and not ds.any(func(e): return e.k == "cham-dat") and not w.p.ne and absf(w.p.vx) > 25:
		duong += absf(w.p.vx) * Tran.DT
		if duong >= 85:
			duong -= 85
			_tieng("nuoc-chan" if w.p.nuoc else "buoc-chan")
	else:
		duong = 0
	var ra := {}
	var hut := {}
	for e in ds:
		if e.k == "ra":
			ra[e.id] = true
		elif e.k == "hut":
			hut[e.id] = true
	for e in ds:
		var id: String = e.get("id","")
		var bo: Array = bang.get(id, ["","", ""])
		match e.k:
			"an":
				if not ra.has(id):
					_tieng(bo[0] if bo[0] else "ket-an")
			"ra":
				if not hut.has(id) and id not in ["the-than","phan-than","phan-than-bong"]:
					_tieng(bo[1])
			"nem":
				if not ra.has(id):
					_tieng("vat-nem")
			"trung":
				var go := w.q.any(func(q): return q.id == e.ai and q.ma.begins_with("moc-"))
				if e.get("nguon") != "hop-kich":
					_tieng(bo[2] if bo[2] else ("go-moc" if go else "dam"))
			"dinh":
				_tieng({"doc":"doc","ao":"ao","chay":"hoa","te":"chop"}.get(e.hieu,"khoa"))
			_:
				_tieng(DON.get(e.k,""))

func dat_nen(on: bool) -> void:
	trong_san = on
	_dong_bo()

func doi_nhac(ten: String) -> void:
	if ten == bai and nhac.stream:
		return
	bai = ten
	var am := load("res://am/" + ten + ".wav") as AudioStreamWAV
	if not am:
		return
	if ten != "sau-mua":
		am.loop_mode = AudioStreamWAV.LOOP_FORWARD
		am.loop_end = roundi(am.get_length() * am.mix_rate)
	nhac.stream = am
	nhac.play()
	nhac.stream_paused = not (bat and cho_nhac and not tam)
