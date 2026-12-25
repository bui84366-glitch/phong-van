"""Vẽ lại năm học viên cho cùng độ đẹp với tranh rừng trúc: hoa văn thêu, phụ kiện, màu quần giày riêng, hạt điểm ảnh sắc.
Đầu vào nam-nguoi-02.png, đầu ra nam-nguoi-03.png (cùng khung)."""
from math import cos, pi, sin
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd

NHA = Path(__file__).resolve().parents[2] / "tai-nguyen/ve-lai/ban-cung-lop"
# Mẫu 02 đã gỡ. Chỉ công cụ tái dựng lịch sử cần đọc lại bản cũ.
import io, subprocess
nguon = NHA / "nam-nguoi-02.png"
if not nguon.exists():
    nguon = io.BytesIO(subprocess.check_output([
        "git", "-C", str(NHA), "show",
        "03bc179976aabe2049abac960c6bba556bc2b5d2:tai-nguyen/ve-lai/ban-cung-lop/nam-nguoi-02.png"
    ]))
goc = Image.open(nguon).convert("RGBA")
A = np.array(goc)
a = A[..., :3].astype(float)
H, W = a.shape[:2]
hsv = np.array(Image.fromarray(A[..., :3]).convert("HSV")).astype(int)
h, s, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]
hien = A[..., 3] > 100
S = 3                                     # vẽ hoa văn to gấp ba rồi thu lại cho mịn


def vung(x0, y0, x1, y1, h0, h1, smin=60, vmin=45):
    """Mảng màu có sắc h0..h1 (0..255, vòng qua 0 nếu h0 > h1) trong khung."""
    m = np.zeros((H, W), bool)
    hh = h[y0:y1, x0:x1]
    dk = (hh >= h0) & (hh <= h1) if h0 <= h1 else (hh >= h0) | (hh <= h1)
    m[y0:y1, x0:x1] = dk & (s[y0:y1, x0:x1] >= smin) & (v[y0:y1, x0:x1] >= vmin)
    return nd.binary_closing(nd.binary_opening(m & hien, iterations=1), iterations=2) & hien & (v > 38)


def vai(x0, y0, x1, y1, h0, h1, smin=60, vmin=30, vmax=255):
    """Như vung nhưng liền mảng hơn, dùng để thêu."""
    m = vung(x0, y0, x1, y1, h0, h1, smin, vmin) & (v <= vmax)
    return nd.binary_closing(m, iterations=4) & hien & (v > 30) & (v <= vmax + 15)


def giay(trai, phai, h0, h1, *mau):
    """Đổi màu hai chiếc giày, không chạm gấu quần. trai, phai: (x0, x1)."""
    nhuom(vung(trai[0], 600, trai[1], 640, h0, h1, 25) | vung(phai[0], 600, phai[1], 640, h0, h1, 25), *mau)


def nhuom(m, toi, vua, sang):
    """Đổi màu theo độ sáng cũ, giữ nguyên nếp vải."""
    l = v[m].astype(float)
    d, g, c = np.percentile(l, [4, 50, 97])
    for k in range(3):
        a[..., k][m] = np.interp(l, [d * .5, d, g, c], [toi[k] * .55, toi[k], vua[k], sang[k]])


class Theu:
    """Vẽ hoa văn chỉ nằm trong mảng vải, tối sáng theo nếp vải."""

    def __init__(self, m, mau, dam=.92):
        self.m, self.mau, self.dam = nd.binary_erosion(m, iterations=1), mau, dam
        self.im = Image.new("L", (W * S, H * S))
        self.d = ImageDraw.Draw(self.im)

    def net(self, ds, day=3.0):
        p = [(x * S, y * S) for x, y in ds]
        self.d.line(p, fill=255, width=round(day * S), joint="curve")
        for x, y in p:
            r = day * S / 2
            self.d.ellipse([x - r, y - r, x + r, y + r], fill=255)

    def dac(self, ds):
        self.d.polygon([(x * S, y * S) for x, y in ds], fill=255)

    def tron(self, x, y, r):
        self.d.ellipse([(x - r) * S, (y - r) * S, (x + r) * S, (y + r) * S], fill=255)

    def la(self, x, y, dai, goc_):
        c, n = cos(goc_), sin(goc_)
        self.dac([(x + c * t * dai - n * r * dai, y + n * t * dai + c * r * dai) for t, r in
                  [(0, 0), (.3, .24), (.65, .2), (1, 0), (.65, -.2), (.3, -.24)]])

    def may(self, x, y, r, lat=1):
        """Mây cuộn."""
        self.net([(x + lat * cos(t) * r * (1 - t / 9), y + sin(t) * r * (1 - t / 9)) for t in np.linspace(-.4, 6.6, 26)], 2.8)
        self.net([(x + lat * r * .9, y + r * .1), (x + lat * r * 1.9, y + r * .55), (x + lat * r * 2.7, y + r * .3)], 2.8)

    def hoa(self, x, y, r):
        for k in range(5):
            t = -pi / 2 + k * 2 * pi / 5
            self.tron(x + cos(t) * r * .62, y + sin(t) * r * .62, r * .46)

    def xong(self):
        k = np.array(self.im.resize((W, H), Image.LANCZOS)) / 255 * self.m * self.dam
        nen = nd.gaussian_filter(v.astype(float), 1.2)
        ti = np.clip(nen / max(1, np.percentile(nen[self.m], 70)), .5, 1.15)
        for c in range(3):
            a[..., c] = a[..., c] * (1 - k) + np.clip(self.mau[c] * ti, 0, 255) * k


VANG, TRANG = (255, 208, 84), (255, 244, 222)


def dap(x, y, ve, r=30):
    """Phụ kiện vẽ đè có viền đen: ve(d, lech) vẽ lên ảnh to gấp S."""
    im = Image.new("RGBA", (W * S, H * S))
    ve(ImageDraw.Draw(im))
    k = np.array(im.crop(((x - r) * S, (y - r) * S, (x + r) * S, (y + r) * S)).resize((2 * r, 2 * r), Image.BOX)).astype(float)
    t = k[..., 3:] / 255
    o = np.s_[y - r:y + r, x - r:x + r]
    a[o] = a[o] * (1 - t) + k[..., :3] / np.maximum(t, 1e-3) * t * (t > 0) if False else a[o] * (1 - t) + k[..., :3] * t
    A[..., 3][o] = np.maximum(A[..., 3][o], (t[..., 0] > .5) * 255)


def bong_hoa(x, y, r, canh, nhat):
    def ve(d):
        def t(cx, cy, q, m): d.ellipse([(cx - q) * S, (cy - q) * S, (cx + q) * S, (cy + q) * S], fill=m)
        for lop, q, m in [(0, .62, (24, 14, 22, 255)), (1, .43, canh + (255,)), (2, .22, nhat + (255,))]:
            for k in range(5):
                g = -pi / 2 + k * 2 * pi / 5
                t(x + cos(g) * r * .58, y + sin(g) * r * .58 - (r * .08 if lop == 2 else 0), r * q, m)
        t(x, y, r * .26, (214, 120, 30, 255)); t(x - r * .05, y - r * .06, r * .16, (255, 220, 90, 255))
    dap(x, y, ve, int(r * 1.5) + 2)


# ---- 1. Lá: áo thêu dây lá, khăn sọc sóng, quần xanh rêu, ủng nâu
ao = vai(170, 415, 400, 575, 236, 10, 120)
quan = vung(130, 515, 440, 615, 190, 242, 20) & ~nd.binary_dilation(ao, iterations=1)
nhuom(quan, (18, 48, 46), (38, 88, 78), (92, 156, 122))
giay((95, 185), (385, 470), 190, 250, (58, 30, 20), (112, 64, 38), (178, 116, 66))
t = Theu(ao, VANG)
for ds in ([(178, 524), (205, 534), (235, 545), (266, 558)], [(352, 552), (372, 542), (392, 528)]):
    t.net(ds, 3)
    for (x0, y0), (x1, y1) in zip(ds, ds[1:]):
        t.la((x0 + x1) / 2, (y0 + y1) / 2, 15, -1.2); t.la(x0 + 5, y0 + 1, 13, -.3)
t.la(292, 440, 17, -.9); t.la(292, 440, 15, .5); t.la(222, 512, 16, -1.0); t.la(236, 520, 16, -.2)
t.net([(246, 441), (262, 437), (272, 428)], 3); t.net([(350, 446), (366, 440)], 3)
t.xong()
khan = vung(40, 365, 350, 465, 118, 142, 70)
t = Theu(khan, (232, 255, 246), .85)
for k in range(3):
    x = 66 + k * 13
    t.net([(x - 14, 440 - k * 9), (x - 4, 418 - k * 7), (x + 2, 402 - k * 6), (x + 14, 384 - k * 5)], 3.2)
t.net([(108, 448), (118, 432), (134, 416)], 3.2); t.net([(118, 456), (130, 438), (146, 424)], 3.2)
for x, y in [(190, 409), (215, 411), (240, 408), (262, 405), (285, 413), (308, 420)]: t.hoa(x, y, 6)
t.xong()

# ---- 2. Đấu: áo thêu núi, đai sóng, quấn băng trắng ở tay, quần nâu than, miếng dán trên má
quan = vung(505, 515, 865, 612, 190, 250, 25)
nhuom(quan, (36, 28, 30), (74, 60, 58), (138, 116, 98))
giay((495, 595), (790, 885), 190, 250, (44, 22, 16), (104, 48, 30), (176, 92, 52))
co_tay = np.zeros((H, W), bool)                      # cổ tay nâu sẫm, tách khỏi nắm tay màu da
for x0, y0, x1, y1 in [(554, 444, 606, 502), (782, 400, 846, 450)]:
    co_tay[y0:y1, x0:x1] = True
co_tay &= hien & (v > 40) & (v < 150) & (s > 60)
co_tay = nd.binary_opening(co_tay, iterations=1)
nhuom(co_tay, (150, 132, 112), (232, 218, 194), (255, 250, 236))
t = Theu(nd.binary_dilation(co_tay), (120, 94, 74), .85)
for k in range(5): t.net([(552, 456 + k * 11), (608, 449 + k * 11)], 2.2)
for k in range(5): t.net([(780, 402 + k * 11), (850, 414 + k * 11)], 2.2)
t.xong()
ao = vai(540, 375, 800, 580, 0, 24, 60, 30, 165)
t = Theu(ao, VANG)
for x, y, r in [(650, 446, 17), (668, 424, 13), (722, 458, 16), (738, 430, 11)]:
    t.net([(x - r, y + r * .7), (x - r * .3, y - r * .6), (x + r * .1, y), (x + r * .5, y - r * .35), (x + r * 1.1, y + r * .7)], 3.4)
for x, y in [(600, 514), (626, 522), (650, 532), (754, 506), (775, 512)]:
    t.net([(x - 9, y + 7), (x, y - 7), (x + 9, y + 7)], 3.2)
t.xong()
dai = vung(645, 478, 800, 575, 145, 172, 90)
t = Theu(dai, (206, 232, 255), .9)
for cx, cy, n in [(680, 556, 3), (752, 545, 3)]:
    for k in range(n): t.net([(cx - 24 + i * 8, cy - k * 9 + (4 if i % 2 else -3) + (i * 1.2 if cx < 700 else -i * 2)) for i in range(8)], 2.6)
t.xong()


def mieng_dan(d):
    def b(ds, m): d.polygon([(x * S, y * S) for x, y in ds], fill=m)
    b([(667, 357), (690, 347), (695, 357), (672, 367)], (30, 18, 20, 255))
    b([(669.5, 358), (689, 349.5), (692.5, 356.5), (673, 364.5)], (246, 226, 190, 255))
    b([(677, 355), (683, 352.4), (686, 359.4), (680, 361.6)], (222, 186, 140, 255))


dap(681, 357, mieng_dan, 24)

# ---- 3. Kính: áo choàng thêu mây, quần xanh xám, giày lục, dây đỏ buộc cuộn giấy
quan = vung(930, 515, 1245, 612, 160, 245, 25)
nhuom(quan, (24, 32, 48), (56, 72, 98), (118, 142, 168))
giay((905, 990), (1180, 1275), 170, 250, (24, 44, 28), (58, 92, 50), (124, 158, 84))
ao = vai(965, 395, 1240, 570, 145, 190, 60, 30)
t = Theu(ao, (255, 222, 130))
for x, y, r, l in [(1043, 418, 10, 1), (1046, 456, 10, 1), (1034, 516, 10, 1), (1074, 536, 9, -1), (1146, 526, 10, 1), (1196, 522, 9, -1), (1196, 432, 8, -1)]:
    t.may(x, y, r, l)
t.xong()


def day_do(d):
    def n(ds, m, w): d.line([(x * S, y * S) for x, y in ds], fill=m, width=int(w * S), joint="curve")
    n([(998, 367), (1003, 390), (998, 412)], (30, 12, 16, 255), 13); n([(998, 369), (1003, 390), (998, 410)], (206, 40, 44, 255), 7.5)
    n([(997, 372), (1001, 388)], (255, 120, 96, 255), 2.4)


dap(1000, 390, day_do, 30)
kinh = np.zeros((H, W), bool); kinh[330:366, 1090:1195] = True
t = Theu(kinh & (s < 90) & (v > 120), (255, 255, 255), .9)
t.net([(1098, 362), (1112, 334)], 4); t.net([(1106, 364), (1117, 342)], 2)
t.xong()

# ---- 4. Bím: quần in hoa, nơ xanh giữa các đốt bím, hoa cài tóc, giày đỏ rượu
quan = vai(1340, 495, 1640, 615, 190, 238, 50)
t = Theu(quan, (255, 196, 226), .95)
HOA = [(1375, 560, 12), (1412, 585, 10), (1455, 582, 12), (1500, 560, 11), (1535, 524, 12), (1572, 556, 13), (1545, 588, 10), (1604, 575, 10), (1506, 520, 8), (1365, 590, 8), (1590, 526, 8)]
for x, y, r in HOA: t.hoa(x, y, r)
t.xong()
t = Theu(quan, (255, 214, 92), 1)
for x, y, r in HOA: t.tron(x, y, r * .26)
t.xong()
giay((1295, 1388), (1598, 1690), 190, 250, (66, 14, 30), (142, 36, 54), (214, 88, 88))
ao = vai(1445, 410, 1595, 485, 20, 44, 110, 90)
t = Theu(ao, (255, 250, 232), .95)
for x, y, r in [(1478, 432, 9), (1560, 438, 9), (1525, 462, 10), (1500, 470, 7), (1548, 418, 6)]: t.hoa(x, y, r)
t.xong()
t = Theu(ao, (222, 104, 36), 1)
for x, y, r in [(1478, 432, 9), (1560, 438, 9), (1525, 462, 10), (1500, 470, 7), (1548, 418, 6)]: t.tron(x, y, r * .28)
t.xong()


def no(x, y, g):
    def ve(d):
        c, n = cos(g), sin(g)
        def b(ds, m): d.polygon([((x + c * p - n * q) * S, (y + n * p + c * q) * S) for p, q in ds], fill=m)
        b([(-17, -10), (0, -4), (17, -10), (17, 10), (0, 4), (-17, 10)], (16, 24, 30, 255))
        b([(-14, -6.5), (0, -2), (0, 2), (-14, 6.5)], (40, 176, 170, 255)); b([(14, -6.5), (0, -2), (0, 2), (14, 6.5)], (28, 140, 146, 255))
        b([(-14, -6.5), (-2, -2), (-9, -1)], (150, 244, 220, 255)); b([(-3.5, -4), (3.5, -4), (3.5, 4), (-3.5, 4)], (196, 255, 236, 255))
    dap(x, y, ve, 26)


no(1337, 380, -.9); no(1302, 431, 0); no(1300, 482, 0)
bong_hoa(1474, 318, 19, (255, 176, 206), (255, 226, 238))
bong_hoa(1450, 338, 12, (255, 236, 214), (255, 255, 246))

# ---- 5. Hạ Phong: giữ màu quen thuộc, thêm viền mây vàng và khăn sọc đậm
khan = vung(1680, 310, 1930, 480, 240, 12, 120)
t = Theu(khan, (255, 214, 110), .95)
for ds in ([(1694, 392), (1702, 366), (1720, 344), (1738, 330)], [(1706, 384), (1716, 364), (1732, 350), (1750, 338)], [(1748, 454), (1752, 434), (1762, 412)], [(1760, 458), (1764, 436), (1774, 416)]):
    t.net(ds, 3)
t.xong()
ao = vai(1800, 415, 2110, 580, 150, 200, 30, 30)
t = Theu(ao, (255, 214, 110), .95)
for x, y, r, l in [(1890, 518, 8, 1), (1980, 480, 6, 1), (1836, 566, 10, 1), (2076, 562, 10, -1)]: t.may(x, y, r, l)
t.xong()

# ---- Nét chung: tăng tương phản, thu về hạt 2 điểm, giới hạn số màu từng người
a = np.clip(a, 0, 255)
xam = a.mean(2, keepdims=True)
a = xam + (a - xam) * 1.1
a = np.clip((a - 128) * 1.08 + 126, 0, 255)
a = np.clip(a + (a - nd.gaussian_filter(a, (1.6, 1.6, 0))) * .55, 0, 255)
mo = np.where(A[..., 3:] > 100, a, 0)
nho = lambda k: np.array(Image.fromarray(k).resize((W // 2, H // 2), Image.BOX))
alpha = nho(((A[..., 3] > 100) * 255).astype("uint8")).astype(float)
mau = np.dstack([nho(mo[..., k].astype("float32")) for k in range(3)]) / np.maximum(alpha[..., None] / 255, .01)
dac = alpha > 127
mau = np.clip(mau, 0, 255).astype("uint8")
nhan, _ = nd.label(dac, np.ones((3, 3)))
co = np.bincount(nhan.ravel()); co[0] = 0
ra = np.zeros((H // 2, W // 2, 4), "uint8")
for n in np.argsort(co)[::-1][:5]:
    m = nhan == n
    dai_mau = Image.fromarray(mau[m][None]).quantize(72, Image.MEDIANCUT, kmeans=4, dither=Image.NONE).convert("RGB")
    ra[m] = np.dstack([np.array(dai_mau), np.full((1, m.sum()), 255)])[0]
Image.fromarray(ra).resize((W // 2 * 2, H // 2 * 2), Image.NEAREST).save(NHA / "nam-nguoi-03.png")
