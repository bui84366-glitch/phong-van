"""Tách từng người khỏi tranh hộ tống rừng trúc vào năm ô 340×350, tâm chân giữa ô, chân sát đáy.
Người có viền tối kín nên lấy mảng viền liền rồi lấp phần trong. Chạy: python godot/cong-cu/tach_ho_tong.py"""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd

GOC = Path(__file__).resolve().parents[2]
a = np.array(Image.open(GOC / "godot/mau/ho-tong.png").convert("RGB")).astype(int)
H, W, _ = a.shape
toi = a.max(2) < 70
# tên: (khung x0,y0,x1,y1, điểm chắc chắn nằm trong người)
NGUOI = {
    "bui": ((104, 470, 380, 742), (265, 640)),
    "thay": ((345, 395, 645, 745), (500, 650)),
    "thu": ((600, 428, 832, 742), (740, 650)),
    "bang": ((828, 450, 1056, 742), (940, 640)),
    "tim": ((1385, 205, 1635, 445), (1540, 340)),
}
O_RONG, O_CAO = 340, 350          # giữ nguyên cỡ trong tranh, Hạ Phong trong tranh cao khoảng 290
V3 = np.ones((3, 3))
r, g, b = a[..., 0], a[..., 1], a[..., 2]
xanh_la = (g > r + 14) & (g > b + 6)
troi = (b > 130) & (g > 110) & (r < b - 50)
troi[560:, :] = troi[:, 450:600] = False                    # áo xanh của thầy cũng màu này, chỉ lọc lỗ đầu gậy và quai nón
xoa = np.zeros((H, W), bool)                                # vụn cây, đá dính ngoài búi tóc và tay
xoa[470:503, 104:193] = xoa[500:546, 349:380] = xoa[:, 375:380] = True


def mang(m, cx, cy):
    """Bỏ vụn mảnh hơn 4 điểm rồi giữ mảng chứa điểm (cx, cy)."""
    lon = nd.binary_opening(m, V3, iterations=2)
    m = m & nd.binary_dilation(lon, V3, iterations=2)
    n, _ = nd.label(m)
    return n == n[cy, cx]


ra = Image.new("RGBA", (O_RONG * len(NGUOI), O_CAO))
for i, (ten, ((x0, y0, x1, y1), (cx, cy))) in enumerate(NGUOI.items()):
    khung = np.s_[y0:y1, x0:x1]
    if ten == "tim":              # nền tre cũng tối nên dựa vào màu áo, da, thép rồi thêm viền quanh
        R, G, B = r[khung], g[khung], b[khung]
        mau = (B > G + 9) & (R > G - 6) | (R > G + 25) | (abs(R - G) < 12) & (abs(G - B) < 16) & (R > 80)
        mau = mang(nd.binary_closing(mau, V3, iterations=3), cx - x0, cy - y0)
        mau = nd.binary_fill_holes(mau)
        m = mau | nd.binary_dilation(mau, V3, iterations=3) & (a[khung].max(2) < 48)
    else:
        kin = nd.binary_dilation(toi[khung], V3)
        m = nd.binary_erosion(nd.binary_fill_holes(kin), V3)
        m &= ~troi[khung]
        if ten != "bang":
            m &= ~(xanh_la[khung] & (b[khung] < 90) & (ten != "thay"))
        m = nd.binary_closing(m, V3) & ~troi[khung]
        if ten == "bui":
            m &= ~xoa[khung]
    m = mang(m, cx - x0, cy - y0)
    if ten == "tim":
        m = nd.binary_fill_holes(nd.binary_closing(m, V3, iterations=2) & (m | ~xanh_la[khung]))
        m[355 - y0:368 - y0, 1403 - x0:1416 - x0] = True        # lòng nắm tay
    y, x = np.where(m)
    day = y.max() + 1
    chan = x[y >= day - (12 if ten != "tim" else 400)]
    tam = round((chan.min() + chan.max()) / 2)
    o = Image.fromarray(np.dstack([a[khung], m * 255]).astype("uint8"))
    ra.paste(o.crop((tam - O_RONG // 2, day - O_CAO, tam + O_RONG // 2, day)), (i * O_RONG, 0))
    print(ten, "rộng", x.max() - x.min() + 1, "cao", y.max() - y.min() + 1)
    if x.min() <= tam - O_RONG // 2 or x.max() >= tam + O_RONG // 2 - 1:
        raise SystemExit(ten + " rộng hơn ô")
ra.save(GOC / "godot/hinh/buoi-hoc/nguoi-trong-tranh.png")
