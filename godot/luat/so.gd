class_name So
## Số học chung của luật. Chỉ dùng float 64 bit. Không dùng Vector2 vì nó chỉ có 32 bit.

const DT := 1.0 / 60.0

## Kẹp x vào đoạn a tới b. Khi a > b thì lấy a, khác clampf.
static func kep(x: float, a: float, b: float) -> float:
	return maxf(a, minf(b, x))

static func dau(x: float) -> int:
	return 1 if x > 0 else -1 if x < 0 else 0

static func tron(x: float) -> int:
	return int(floorf(x + .5))

## Bớt một nhịp của đồng hồ đếm ngược.
static func giam(t: float) -> float:
	return t - DT if t > DT + 1e-9 else 0.0

static func xa(a, b) -> float:
	return dai(a.x - b.x, a.y - b.y)

static func dai(dx: float, dy: float) -> float:
	return sqrt(dx * dx + dy * dy)
