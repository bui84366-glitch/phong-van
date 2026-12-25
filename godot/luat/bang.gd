class_name Bang
## Bảng số xuất từ bộ luật JS bằng cong-cu/xuat_bang.js. Không sửa tay tệp bang.json.

static var du: Dictionary = JSON.parse_string(FileAccess.get_file_as_string("res://du-lieu/bang.json"))
static var thuat: Dictionary = du.thuat
static var quai: Dictionary = du.quai
static var boss: Dictionary = du.boss
static var chang: Array = du.chang

static func thu_tu(id: String) -> int:
	for i in chang.size():
		if chang[i].id == id:
			return i
	return -1
