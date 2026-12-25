class_name Hat
extends RefCounted
## Số ngẫu nhiên có hạt giống, ra đúng dãy như bộ luật JS. Cùng hạt thì máy nào cũng ra cùng một trận.

const M32 := 0xFFFFFFFF
var _h := 2166136261

func _init(chu: String) -> void:
	for i in chu.length():
		_h = ((_h ^ chu.unicode_at(i)) * 16777619) & M32

func lay() -> float:
	_h = ((_h ^ (_h >> 15)) * 2246822507) & M32
	_h = ((_h ^ (_h >> 13)) * 3266489909) & M32
	_h ^= _h >> 16
	return _h / 4294967296.0
