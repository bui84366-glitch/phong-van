extends SceneTree
## Chạy trong bản thử trống với bộ tài nguyên đặt ở res://san-tap/.
const BASE := "res://san-tap/"

func _initialize() -> void:
	var ui: Dictionary = JSON.parse_string(FileAccess.get_file_as_string(BASE + "giao-dien.json"))
	var paths := []
	for button in ui.nut.values():
		for state in ["thuong", "nhan", "cho"]:
			paths.append(button[state])
	for part in ui.khung.values():
		paths.append(part.tep)
	if paths.size() != 54:
		return fail_test("Thiếu ảnh giao diện")
	for path in paths:
		var tex = load(BASE + path)
		if not tex is Texture2D or tex.get_width() <= 0:
			return fail_test(path)
	var folder := BASE + "phan-than/"
	var effects: Dictionary = JSON.parse_string(FileAccess.get_file_as_string(folder + "hieu-ung.json"))
	var frames := load(folder + "phan-than.tres") as SpriteFrames
	if not frames or frames.get_animation_names().size() != 7 or effects.size() != 7:
		return fail_test("Không đủ hoạt ảnh")
	for id in effects:
		if frames.get_frame_count(id) != 12 or frames.get_animation_loop(id):
			return fail_test(id)
		var ms := 0.0
		for i in range(12):
			var tex := frames.get_frame_texture(id, i) as AtlasTexture
			if not tex or tex.atlas != load(folder + effects[id].src):
				return fail_test("Sai bảng " + id)
			if tex.region != Rect2(128 * (i % 4), 128 * floori(i / 4.0), 128, 128):
				return fail_test("Sai ô " + id)
			ms += 1000.0 * frames.get_frame_duration(id, i) / frames.get_animation_speed(id)
		if abs(ms - effects[id].durationMs) > 0.01:
			return fail_test("Sai thời lượng " + id)
	print("PASS 54 Texture2D, 7 hoạt ảnh, 84 ô và thời lượng")
	quit(0)

func fail_test(reason: String) -> void:
	push_error(reason)
	quit(1)
