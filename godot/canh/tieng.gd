class_name Tieng
extends Node
## Phát tiếng ngắn và nhạc nền. Cùng một tiếng không phát chồng quá dày.

const NHAC := -15.0
var bat := true:
	set(v):
		bat = v
		AudioServer.set_bus_mute(0, not v)
var _kho := {}
var _may: Array[AudioStreamPlayer] = []
var _k := 0
var _luc := {}
var _nhac := AudioStreamPlayer.new()

func _ready() -> void:
	for n in 14:
		var m := AudioStreamPlayer.new()
		add_child(m)
		_may.append(m)
	add_child(_nhac)

func keu(ten: String, db := 0.0, cao := 1.0) -> void:
	var gio := Time.get_ticks_msec()
	if gio - _luc.get(ten, -999) < 45:
		return
	_luc[ten] = gio
	if not _kho.has(ten):
		_kho[ten] = load("res://tieng/%s.wav" % ten)
	var m := _may[_k]
	_k = (_k + 1) % _may.size()
	m.stream = _kho[ten]
	m.volume_db = db - 4
	m.pitch_scale = cao * randf_range(.95, 1.05)
	m.play()

func nhac(ten: String) -> void:
	var s: AudioStreamWAV = load("res://tieng/nhac-%s.wav" % ten)
	if _nhac.stream == s:
		return
	s.loop_mode = AudioStreamWAV.LOOP_FORWARD
	s.loop_end = int(s.get_length() * s.mix_rate)
	_nhac.stream = s
	_nhac.volume_db = NHAC
	_nhac.play()
