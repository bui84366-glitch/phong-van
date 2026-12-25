"""Cho mỗi học viên một bóng dáng riêng, tô đen vẫn nhận ra. Dựng tiếp trên ve_nam_ban.py.
Lá: nón lá sen có chú ếch. Đấu: to vai, áo lông, nắm đấm lớn. Kính: áo dài, cuộn thư bay. Bím: dù giấy hoa. Hạ Phong: khăn dài.
Ra: tai-nguyen/ve-lai/ban-cung-lop/nam-nguoi-04.png và godot/mau/nam-nguoi.png (sáu ô 380×300, ô cuối là Hạ Phong khăn ngắn, tâm chân giữa ô, chân sát đáy)."""
from math import cos, pi, sin
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
import ve_nam_ban as nen

RONG, CAO, K = 760, 600, 2                       # khung mỗi người theo điểm của tranh gốc, vẽ to gấp K
MUC = (18, 11, 20)
day_anh = 656
mask = nen.A[..., 3] > 100
nhan, _ = nd.label(mask, np.ones((3, 3)))
co = np.bincount(nhan.ravel()); co[0] = 0
to = sorted(np.argsort(co)[::-1][:5], key=lambda n: np.where(nhan == n)[1].mean())


class Nguoi:
    def __init__(self, i, tam):
        self.x0, self.y0 = tam - RONG // 2, day_anh - CAO
        anh = np.zeros((nen.H + 800, nen.W + 800, 4), "uint8")
        m = nhan == to[i]
        anh[400:-400, 400:-400][m] = np.dstack([nen.a.astype("uint8"), np.full(m.shape, 255, "uint8")])[m]
        c = anh[self.y0 + 400:self.y0 + 400 + CAO, self.x0 + 400:self.x0 + 400 + RONG]
        self.than = Image.fromarray(c).resize((RONG * K, CAO * K), Image.LANCZOS)
        self.lop = Image.new("RGBA", self.than.size)

    def p(self, ds):
        return [((x - self.x0) * K, (y - self.y0) * K) for x, y in ds]

    def dan(self, im=None):
        self.lop.alpha_composite(im or self.than)

    def phan(self, ds):
        """Phần thân người nằm trong đa giác."""
        t = self.than.copy(); t.putalpha(Image.fromarray(np.minimum(np.array(self.khuon(ds)), np.array(t)[..., 3]))); return t

    def khuon(self, ds):
        im = Image.new("L", self.lop.size); ImageDraw.Draw(im).polygon(self.p(ds), fill=255)
        return im

    def hinh(self, ds, toi, vua, sang, bong=(-9, -11), loe=(5, 6), vien=6.5, trong=None, soi=(2, 10), dam=.55):
        """Mảng có viền mực, bóng ở phía phải dưới, sáng ở mép trái trên. trong(d, tờ) vẽ chi tiết bên trong."""
        m = np.array(self.khuon(ds)) > 127
        q = nd.distance_transform_edt(~m) <= vien * K
        c = np.zeros(m.shape + (4,), "uint8")
        c[q] = MUC + (255,)
        # vệt cọ: nhiễu kéo theo thớ vải cộng sáng dần từ trái trên, chia năm bậc màu
        hat = nd.gaussian_filter(np.random.RandomState(len(ds)).randn(m.shape[0] // 2, m.shape[1] // 2), soi)
        hat = np.kron(hat / hat.std(), np.ones((2, 2)))
        yy, xx = np.where(m)
        doc = ((xx - xx.mean()) / max(1, np.ptp(xx)) + (yy - yy.mean()) / max(1, np.ptp(yy))) * -1.1
        bac = np.clip(np.round((doc + hat[yy, xx] * .42) * 2.4) / 2, -1, 1)[:, None] * dam
        g = np.array(vua, float)
        c[yy, xx, :3] = np.where(bac < 0, g + (g - np.array(toi)) * bac, g + (np.array(sang) - g) * bac)
        c[yy, xx, 3] = 255
        doi = lambda dx, dy: nd.shift(m.astype("uint8"), (dy * K, dx * K), order=0) > 0
        c[m & ~doi(*bong)] = toi + (255,)
        c[m & ~doi(*loe)] = sang + (255,)
        im = Image.fromarray(c)
        if trong:
            t = Image.new("RGBA", im.size); trong(ImageDraw.Draw(t))
            tr = np.array(t); tr[..., 3][~m] = 0
            im.alpha_composite(Image.fromarray(tr))
        self.lop.alpha_composite(im)

    def net(self, d, ds, mau, day):
        d.line(self.p(ds), fill=mau + (255,), width=round(day * K), joint="curve")
        for x, y in (self.p(ds)[0], self.p(ds)[-1]):
            r = day * K / 2; d.ellipse([x - r, y - r, x + r, y + r], fill=mau + (255,))

    def tron(self, d, x, y, r, mau, ry=None):
        (a, b), ry = self.p([(x, y)])[0], ry or r
        d.ellipse([a - r * K, b - ry * K, a + r * K, b + ry * K], fill=mau + (255,))

    def hoa(self, d, x, y, r, canh, nhuy=(240, 170, 50)):
        for k in range(5):
            t = -pi / 2 + k * 2 * pi / 5; self.tron(d, x + cos(t) * r * .6, y + sin(t) * r * .6, r * .46, canh)
        self.tron(d, x, y, r * .26, nhuy)

    def xong(self):
        """Thu về hạt 2 điểm và giới hạn màu."""
        n = np.array(self.lop.resize((RONG // 2, CAO // 2), Image.BOX))
        m = n[..., 3] > 127
        r = np.zeros_like(n)
        mau = np.clip(n[m][:, :3].astype(float), 0, 255).astype("uint8")
        r[m] = np.dstack([np.array(Image.fromarray(mau[None]).quantize(96, Image.MEDIANCUT, kmeans=4, dither=Image.NONE).convert("RGB")), np.full((1, m.sum()), 255)])[0]
        return Image.fromarray(r.astype("uint8"))


def cong(ds, n=14):
    """Đường cong mềm qua các điểm (Catmull-Rom), khép kín."""
    r, m = [], len(ds)
    P = [np.array(q, float) for q in ds]
    for i in range(m):
        a, b, c, d = P[i - 1], P[i], P[(i + 1) % m], P[(i + 2) % m]
        for t in np.linspace(0, 1, n, endpoint=False):
            r.append(tuple(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3)))
    return r


# ---- Lá: nón lá sen to, trên nón có chú ếch
la = Nguoi(0, 280); la.dan()
non = cong([(92, 268), (128, 226), (190, 184), (262, 160), (330, 158), (400, 180), (456, 214), (492, 256), (446, 262), (418, 284), (372, 276), (330, 298), (282, 284), (232, 304), (190, 286), (140, 296), (124, 274)])


def gan(d):
    for x, y in [(110, 268), (160, 290), (232, 298), (300, 290), (372, 274), (436, 262), (480, 250)]:
        la.net(d, [(292, 172), ((292 + x) / 2 + (x - 292) * .08, (172 + y) / 2 - 8), (x, y)], (38, 104, 44), 4)
        la.net(d, [(288, 174), ((288 + x) / 2 + (x - 292) * .08 - 3, (172 + y) / 2 - 11), (x - 5, y - 6)], (170, 226, 96), 2)
    for x, y in [(196, 214), (404, 222)]:
        la.tron(d, x, y, 9, (40, 120, 90)); la.tron(d, x - 1, y - 1.5, 7, (150, 232, 220)); la.tron(d, x - 3, y - 4, 2.6, (255, 255, 255))


la.hinh(cong([(150, 286), (280, 300), (420, 276), (400, 312), (290, 326), (180, 318)]), (14, 40, 28), (24, 66, 40), (44, 100, 54), (0, 0), (0, 0), 3)
la.dan(la.phan([(230, 312), (430, 296), (430, 420), (230, 420)]))
la.hinh(non, (30, 96, 48), (74, 164, 58), (166, 226, 92), (-4, -18), (3, 7), trong=gan, soi=(8, 3), dam=.8)
E_XANH = ((206, 120, 28), (250, 176, 48), (255, 222, 120))
la.hinh(cong([(262, 176), (262, 146), (284, 130), (316, 130), (338, 146), (338, 176), (300, 184)]), *E_XANH, (-5, -8), (3, 4), 5)
for x in (276, 322):
    la.hinh(cong([(x - 13, 132), (x, 117), (x + 13, 132), (x, 146)]), *E_XANH, (-2, -3), (2, 2), 5,
            trong=lambda d, x=x: (la.tron(d, x + 1, 131, 8.5, (255, 255, 250)), la.tron(d, x + 3, 131, 5, MUC)))
la.hinh([(284, 158), (300, 163), (318, 158), (300, 166)], MUC, MUC, MUC, vien=1)
for x in (268, 332):
    la.hinh(cong([(x - 13, 182), (x - 8, 170), (x + 8, 170), (x + 13, 182), (x, 187)]), *E_XANH, (-2, -3), (2, 2), 4.5)

# ---- Đấu: vai rộng, khăn lông thú, nắm đấm to
dau = Nguoi(1, 688)


def to_len(im, k):
    b = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    o = (b.width - im.width) // 2
    return b.crop((o, b.height - im.height, o + im.width, b.height))


def phong(ng, ds, neo, k):
    """Phóng to phần người trong đa giác quanh điểm neo, dán đè lên."""
    m = ng.phan(ds); nx, ny = ng.p([neo])[0]
    b = m.resize((round(m.width * k), round(m.height * k)), Image.LANCZOS)
    t = Image.new("RGBA", ng.lop.size); t.paste(b, (round(nx - nx * k), round(ny - ny * k))); ng.dan(t)


dau.dan()
LONG = ((92, 74, 66), (164, 138, 112), (228, 206, 170))
dau.hinh([(548, 412), (528, 398), (546, 390), (524, 370), (550, 368), (536, 344), (566, 350), (564, 326), (590, 342), (602, 322), (616, 344), (640, 352), (668, 372), (694, 392), (720, 398), (748, 384), (764, 372), (776, 380), (794, 374), (790, 392), (806, 398), (788, 408), (794, 424), (772, 420), (762, 436), (746, 420), (730, 432), (716, 416), (698, 430), (684, 412), (664, 424), (652, 406), (634, 424), (622, 408), (604, 430), (594, 412), (574, 428), (568, 408)], *LONG, (-3, -14), (3, 6), soi=(7, 2), dam=.8,
         trong=lambda d: [dau.net(d, [(x, y), (x + a, y + 15)], (120, 96, 80), 3) for x, y, a in [(560, 366, -4), (580, 360, -2), (604, 364, 0), (626, 370, 2), (650, 384, 2), (676, 398, 0), (712, 406, -2), (744, 402, 0), (768, 394, 3), (590, 386, -3), (612, 390, 0)]])
# mặt nằm trên khăn lông
dau.dan(dau.phan([(480, 150), (880, 150), (880, 320), (790, 330), (772, 366), (752, 390), (716, 398), (684, 388), (664, 372), (640, 356), (612, 346), (560, 330), (480, 330)]))
phong(dau, [(556, 446), (600, 438), (612, 424), (634, 420), (664, 432), (664, 478), (640, 506), (602, 502), (556, 508)], (600, 486), 1.3)
phong(dau, [(778, 372), (800, 340), (860, 344), (862, 410), (850, 442), (822, 440), (790, 424), (786, 400)], (812, 446), 1.55)
dau.lop = to_len(dau.lop, 1.08)

# ---- Kính: áo dài đứng thẳng, cuộn thư mở bay sau lưng
kinh = Nguoi(2, 1085)
tr, du = [], []
for x in np.linspace(860, 1318, 40):
    y = 300 + 38 * sin((x - 860) / 458 * 2 * pi * .95 + .5) - (x - 860) * .06
    tr.append((x, y)); du.append((x + 8, y + 118))


def chu_bua(d):
    kinh.net(d, [(x, y + 9) for x, y in tr], (196, 60, 48), 4); kinh.net(d, [(x, y - 9) for x, y in du], (196, 60, 48), 4)
    for i in range(3, 39, 4):
        x, y = tr[i]; r = np.random.RandomState(i)
        for k in range(4):
            v = y + 26 + k * 20
            kinh.net(d, [(x - 9 + r.randint(0, 5), v), (x + r.randint(-3, 4), v + r.randint(-5, 6)), (x + 9 + r.randint(-4, 3), v + r.randint(-3, 5))], (70, 48, 52), 4.2)


kinh.hinh(tr + du[::-1], (206, 176, 124), (246, 226, 180), (255, 248, 222), (0, -12), (0, 5), trong=chu_bua, soi=(3, 14))
for (x, y), (x2, y2) in ((tr[0], du[0]), (tr[-1], du[-1])):
    for y3 in (y - 22, y2 + 8):
        kinh.hinh([(x - 9, y3), (x + 13, y3), (x + 13, y3 + 14), (x - 9, y3 + 14)], (150, 40, 34), (206, 66, 50), (246, 130, 90), (-3, -3), (2, 2), 5)
    kinh.hinh(cong([(x - 15, y - 6), (x + 2, y - 11), (x + 19, y - 6), (x2 + 11, y2 + 6), (x2 - 6, y2 + 11), (x2 - 23, y2 + 6)], 8), (190, 158, 108), (238, 214, 164), (255, 246, 216), (-9, 0), (4, 0), 5.5)
for x in (1046, 1124):
    kinh.hinh(cong([(x - 26, 648), (x - 22, 626), (x, 618), (x + 26, 628), (x + 40, 646), (x + 8, 650)], 8), (28, 52, 30), (62, 98, 52), (128, 162, 86), (-3, -6), (3, 3),
              trong=lambda d, x=x: kinh.net(d, [(x - 30, 647), (x + 44, 647)], (236, 220, 186), 9))
ao = cong([(1012, 502), (1085, 490), (1160, 502), (1196, 556), (1214, 618), (1160, 632), (1104, 626), (1086, 636), (1040, 630), (960, 622), (974, 560)], 12)


def ao_dai(d):
    kinh.net(d, [(950, 611), (1040, 618), (1086, 624), (1150, 620), (1224, 606)], (250, 190, 60), 13)
    kinh.net(d, [(950, 605), (1040, 612), (1086, 618), (1150, 614), (1224, 600)], (255, 232, 140), 3)
    kinh.net(d, [(1096, 486), (1100, 540), (1088, 640)], (28, 32, 92), 9)
    kinh.net(d, [(1090, 486), (1093, 540), (1080, 640)], (250, 190, 60), 7)
    for ds in ([(1020, 520), (1004, 604)], [(1052, 530), (1044, 604)], [(1140, 520), (1154, 602)], [(1168, 530), (1190, 596)]): kinh.net(d, ds, (34, 42, 116), 4.5)
    for x, y, l in ((1018, 572, 1), (1138, 566, 1), (1172, 588, -1), (1056, 590, -1)):
        kinh.net(d, [(x + l * cos(t) * 11 * (1 - t / 9), y + sin(t) * 11 * (1 - t / 9)) for t in np.linspace(-.4, 6.4, 22)] , (255, 224, 132), 4.2)


kinh.hinh(ao, (40, 50, 134), (62, 82, 188), (112, 142, 236), (-12, -4), (6, 3), trong=ao_dai, soi=(14, 2), dam=.8)
kinh.dan(kinh.phan([(700, 100), (1500, 100), (1500, 500), (1150, 500), (1000, 500), (984, 512), (960, 534), (700, 560)]))
kinh.hinh([(1024, 497), (1085, 503), (1150, 497), (1153, 515), (1085, 522), (1020, 515)], (120, 40, 30), (186, 66, 44), (236, 130, 84), (0, -5), (0, 3), 5)

# ---- Bím: dù giấy hoa mở sau lưng, chân khép, váy cánh hoa
bim = Nguoi(3, 1487)
cx, cy, R = 1392, 262, 178
vanh = []
for k in range(12):
    g0, g1 = k * pi / 6, (k + 1) * pi / 6
    for t in np.linspace(0, 1, 9, endpoint=False):
        g = g0 + (g1 - g0) * t; r = R * (1 - .055 * sin(pi * t)); vanh.append((cx + cos(g) * r, cy + sin(g) * r * .94))


def nan_du(d):
    for k in range(0, 12, 2):
        g = [k * pi / 6 + j * pi / 36 for j in range(7)]
        d.polygon(bim.p([(cx, cy)] + [(cx + cos(q) * R * 1.02, cy + sin(q) * R * .96) for q in g]), fill=(222, 74, 84, 255))
        d.polygon(bim.p([(cx, cy)] + [(cx + cos(q) * R * 1.02, cy + sin(q) * R * .96) for q in g[4:]]), fill=(180, 46, 66, 255))
    for r, w in ((.93, 5), (.36, 4)):
        bim.net(d, [(cx + cos(q) * R * r, cy + sin(q) * R * r * .94) for q in np.linspace(0, 2 * pi, 60)], (250, 196, 86), w)
    for k in range(12):
        g = k * pi / 6; bim.net(d, [(cx, cy), (cx + cos(g) * R, cy + sin(g) * R * .94)], (92, 40, 34), 3.4)
        g += pi / 12; bim.hoa(d, cx + cos(g) * R * .66, cy + sin(g) * R * .62, 17, (255, 246, 236) if k % 2 == 0 else (240, 120, 150))


bim.hinh([(cx - 5, cy), (cx + 5, cy), (1436, 520), (1424, 522)], (90, 46, 26), (150, 86, 44), (214, 148, 84), (-3, 0), (2, 0), 5)
bim.hinh(vanh, (222, 184, 146), (252, 226, 188), (255, 246, 222), (-10, -14), (4, 5), trong=nan_du, dam=.7)
bim.hinh(cong([(cx - 12, cy), (cx, cy - 12), (cx + 12, cy), (cx, cy + 12)]), (150, 90, 30), (240, 180, 60), (255, 236, 150), (-3, -3), (2, 2), 5)
tr3 = np.array(bim.than)
yy, xx = np.mgrid[0:CAO * K, 0:RONG * K]; X, Y = xx / K + bim.x0, yy / K + bim.y0
bimtoc = X < 1335                                                     # bím tóc ở ngoài, không dời theo chân
tren = tr3.copy(); tren[..., 3][(Y > 520) & ~(bimtoc & (Y < 545)) | (Y > 497) & (X > 1535)] = 0
for trai, dx in ((False, -58), (True, 58)):
    c = tr3.copy(); c[..., 3][(Y < 522) | ((X < 1490) != trai) | (bimtoc & (Y < 562))] = 0
    c = np.roll(c, dx * K, axis=1); bim.dan(Image.fromarray(c))
bim.dan(Image.fromarray(tren))
for ds, sang in (([(1446, 490), (1418, 520), (1404, 556), (1432, 566), (1462, 552), (1478, 500)], 0), ([(1534, 490), (1566, 516), (1584, 550), (1556, 564), (1526, 552), (1508, 500)], 0), ([(1466, 490), (1458, 534), (1474, 572), (1494, 584), (1514, 570), (1528, 532), (1516, 490)], 1)):
    bim.hinh(cong(ds, 10), (206, 84, 120), (250, 146, 170) if sang else (240, 122, 152), (255, 210, 214), (-6, -8), (4, 4), 5.5,
             trong=lambda d, ds=ds: [bim.net(d, [((ds[0][0] + ds[-1][0]) / 2, 500), (np.mean([q[0] for q in ds]) + o, np.max([q[1] for q in ds]) - 16)], (214, 96, 128), 2.6) for o in (-10, 0, 10)])
bim.hinh([(1448, 482), (1534, 480), (1537, 497), (1446, 499)], (22, 104, 110), (40, 168, 164), (150, 240, 220), (0, -5), (0, 3), 5)
tui = np.array(bim.khuon([(1382, 478), (1500, 478), (1500, 520), (1470, 562), (1382, 562)])) > 0
da = tr3.copy(); da[..., 3][~tui | (Y > 520) & (tr3[..., 2] > tr3[..., 0] * .62) & (tr3[..., :3].max(2) > 60)] = 0
lon, _ = nd.label(da[..., 3] > 127); s = np.bincount(lon.ravel()); s[0] = 0; da[..., 3][lon != s.argmax()] = 0
bim.dan(Image.fromarray(da))

# ---- Hạ Phong: khăn đỏ dài gấp đôi, tung cao sau lưng
hp = Nguoi(4, 1940)
hp.hinh(cong([(1896, 400), (1838, 366), (1772, 336), (1716, 280), (1678, 208), (1630, 176), (1584, 184), (1606, 150), (1580, 118), (1650, 128), (1716, 170), (1752, 238), (1796, 288), (1850, 316), (1904, 352)]), (120, 14, 32), (212, 38, 44), (255, 120, 88), (-7, -11), (4, 5), soi=(3, 12), dam=.9,
        trong=lambda d: [hp.net(d, ds, m, w) for ds, m, w in (([(1890, 384), (1808, 330), (1744, 270), (1706, 196), (1650, 152)], (140, 18, 36), 5), ([(1690, 238), (1722, 268), (1760, 300)], (255, 146, 104), 3.4), ([(1618, 160), (1634, 180)], (255, 208, 96), 5), ([(1634, 148), (1652, 172)], (255, 208, 96), 5))])
hp.dan()

thuong = Nguoi(4, 1940); thuong.dan()          # Hạ Phong khăn ngắn, dùng lúc chơi cho khớp các dáng chạy, đánh
TEN = [la, dau, kinh, bim, hp, thuong]
if __name__ == "__main__":
    ra = Image.new("RGBA", (RONG // 2 * len(TEN), CAO // 2))
    for i, n in enumerate(TEN):
        o = n.xong(); u = o.getbbox(); print(i, u)
        ra.paste(o, (i * RONG // 2, 0))
    ra.save(nen.NHA / "nam-nguoi-04.png")
    ra.save(nen.NHA.parents[2] / "godot/mau/nam-nguoi.png")
