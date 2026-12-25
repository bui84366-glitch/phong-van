"""Vẽ hiệu ứng Phong Vân bằng khối đặc: trường đậm nhạt -> ngưỡng màu -> viền -> đục lỗ, vỡ mảnh.
Chạy: python ve.py [tên...]   Mỗi bảng 4 x 3 khung, ô 256. Không lấy hình từ game hay phim."""
import sys, pathlib
import numpy as np
from PIL import Image
from scipy.ndimage import distance_transform_edt as edt, gaussian_filter, map_coordinates
RA = pathlib.Path(__file__).parent; O, SS = 256, 2; N = O * SS
Y, X = np.mgrid[0:N, 0:N] / (N / 2) - 1 + 1 / N
R, G = np.hypot(X, Y), np.arctan2(Y, X)
rng = np.random.default_rng(7)

def _tile(n=256, mu=2.2, hat=3):
    f = np.fft.fftfreq(n) * n; k = np.hypot(*np.meshgrid(f, f)); k[0, 0] = 1
    a = np.where(k < hat, 0, k ** -mu); a[0, 0] = 0
    t = np.fft.ifft2(a * np.exp(2j * np.pi * rng.random((n, n)))).real
    return np.argsort(np.argsort(t.ravel())).reshape(n, n) / t.size   # trải đều 0..1
MAY, SOI = _tile(), _tile(mu=1.7, hat=5)
def nhieu(u, v, t=MAY): return map_coordinates(t, [(v % 1) * 256, (u % 1) * 256], order=1, mode='grid-wrap')
def em(x): x = np.clip(x, 0, 1); return x * x * (3 - 2 * x)
def mau(h): return np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)], float) / 255

class Khung:
    def __init__(s): s.c = np.zeros((N, N, 3)); s.a = np.zeros((N, N))
    def phu(s, m, c, al=1.):
        m = np.clip(m, 0, 1) * al; na = m + s.a * (1 - m)
        s.c = (mau(c) * m[..., None] + s.c * (s.a * (1 - m))[..., None]) / np.maximum(na, 1e-6)[..., None]; s.a = na
    def khoi(s, F, tang, vien, day=5, al=1., bo=14):
        """tang = [(ngưỡng, màu)], thấp là rìa. Bỏ mảnh vụn li ti, thêm viền đều."""
        m = gaussian_filter((F > tang[0][0]).astype(float), 1.5) > .5
        from scipy.ndimage import label
        lb, n = label(m)
        if n: m &= np.bincount(lb.ravel())[lb] > bo * bo
        if not m.any(): return
        s.phu(np.clip(day + .5 - edt(~m), 0, 1), vien, al)
        for th, c in tang: s.phu(m & (F > th), c, al)
    def quang(s, F, c, al): s.phu(gaussian_filter((F > 0).astype(float), 26), c, al)
    def anh(s): return Image.fromarray((np.dstack([s.c, s.a]) * 255).round().astype('uint8'), 'RGBA').resize((O, O), Image.LANCZOS)

def doan(p, q, w0, w1):
    p, q = np.array(p), np.array(q); d = q - p; h = np.clip(((X - p[0]) * d[0] + (Y - p[1]) * d[1]) / max(d @ d, 1e-9), 0, 1)
    return (w0 + (w1 - w0) * h) - np.hypot(X - p[0] - h * d[0], Y - p[1] - h * d[1])
def thoi(cx, cy, g, dai, rong):
    x, y = X - cx, Y - cy; a, b = x * np.cos(g) + y * np.sin(g), -x * np.sin(g) + y * np.cos(g); return 1 - np.abs(a) / dai - np.abs(b) / rong

LUA = [(0, 'd8301f'), (.2, 'f56a1c'), (.44, 'ffb02e'), (.68, 'ffe36b'), (.88, 'fffbe0')]
SET = [(0, '2f6fe0'), (.014, '5fc4ff'), (.03, 'ffffff')]
GIO = [(0, '2ba58c'), (.2, '6fe0b8'), (.46, 'c6ffe2'), (.72, 'ffffff')]
NUOC = [(0, '1c5fc4'), (.12, '2f93ea'), (.34, '62c8fb'), (.6, 'b4efff')]

def cau_lua(i):
    k = Khung(); t = i / 12; x = X - .42; duoi = np.clip(-x, 0, 2)
    lac = (nhieu(X * .22 + t, Y * .05 + .3) - .5) * duoi * .5
    w = np.where(x > 0, np.sqrt(np.clip(.36 ** 2 - x ** 2, 1e-5, 1)), .36 * np.clip(1 - duoi / 1.35, 0, 1) ** .75) + 1e-3
    d = 1 - np.abs(Y + lac) / w
    F = np.clip(d, -2, 1) * .95 + (nhieu(X * .42 + t, Y * .62) - .52) * (.25 + 1.15 * np.clip(duoi, 0, 1))
    F = np.where(d < -1.1, -1, F); k.quang(F, 'ff8a2a', .38); k.khoi(F, LUA, '5a1020')
    for j in range(5):
        u = (j / 5 + t) % 1; k.khoi(thoi(.05 - u * 1.0, np.sin(j * 2.4) * .34 - u * .12, 2.9, .09 * (1 - u) + .02, .035 * (1 - u) + .012), [(0, 'ffb02e'), (.45, 'ffe36b')], '5a1020', 3, 1, 3)
    return k

def va_dap(i):
    k = Khung(); t = i / 11; g = (G / (2 * np.pi)) % 1; n = 11
    s = g * n; o = np.floor(s).astype(int) % n; dai = np.array([1, .62, .86, .55, .95, .7, 1.04, .6, .82, .52, .9])[o]
    nhon = (1 - np.abs(s % 1 - .5) * 2)
    if i == 0:
        F = np.maximum(thoi(0, 0, .5, .5, .1), thoi(0, 0, .5 + np.pi / 2, .34, .09)); k.quang(F, 'fff2b0', .7); k.khoi(F, [(0, 'ffe36b'), (.12, 'ffffff')], '5a1020', 4); return k
    lon = [0, .74, .95, 1, .99, .97, .95, .93, .91, .9, .88, .86][i]; trong = em((t - .16) / .62) * .92
    Ro = lon * (.36 + .6 * dai * nhon ** 1.5); Ri = trong * (.42 + .5 * dai)
    F = np.minimum((Ro - R) / .42, (R - Ri) / .26 if i > 2 else 9) - np.clip(t - .2, 0, 1) * 1.05 * nhieu(X * .55 + .1, Y * .55, SOI)
    if i < 3: k.quang(F, 'ffd36b', .6)
    T = LUA if i > 2 else [(0, 'f56a1c'), (.1, 'ffb02e'), (.24, 'ffe36b'), (.4, 'ffffff')]
    k.khoi(F, T, '5a1020')
    for j in range(9):
        a = j * 2.39996; r = .3 + .62 * em(t * 1.25) * (.7 + .3 * np.sin(j * 5)); z = np.clip(1.15 - t * 1.2, 0, 1)
        if i > 1 and z > .05: k.khoi(thoi(np.cos(a) * r, np.sin(a) * r, a, .13 * z, .036 * z), [(0, 'ffb02e'), (.4, 'fff3b0')], '5a1020', 3, 1, 3)
    return k

def _gay(p, q, n, bien, r):
    p, q = np.array(p, float), np.array(q, float); v = q - p; vg = np.array([-v[1], v[0]]); ds = [p]
    for a in np.linspace(0, 1, n + 1)[1:-1]: ds.append(p + v * (a + r.uniform(-.3, .3) / n) + vg * r.uniform(-bien, bien))
    return ds + [q]
def dong_set(i):
    k = Khung(); r = np.random.default_rng(40 + i // 2); F = np.full((N, N), -9.)
    toi = [.55, 1.86][min(i, 1)]; w = [.03, .075, .085, .07, .062, .066, .056, .05, .036, .026, .016, .008][i]
    P = _gay((-.93, .02), (-.93 + toi, -.02), 8, .085, r)
    for j, (p, q) in enumerate(zip(P, P[1:])): F = np.maximum(F, doan(p, q, w * (1 - .4 * j / 8), w * (1 - .4 * (j + 1) / 8)))
    if 0 < i < 10:
        for j in (1, 3, 4, 6):
            e = P[j] + np.array([r.uniform(.2, .42), r.choice([-1, 1]) * r.uniform(.22, .46)]); Q = _gay(P[j], e, 3, .16, r)
            for m, (p, q) in enumerate(zip(Q, Q[1:])): F = np.maximum(F, doan(p, q, w * .55 * (1 - m / 3), w * .55 * (1 - (m + 1) / 3)))
    if i > 7: F -= (nhieu(X * .8, Y * .8, SOI) > .72 - (i - 8) * .1) * .1
    k.quang(F + .03, '5fb4ff', .5 if i < 9 else .2)
    k.khoi(F, SET, '152a6e', 4, 1, 4)
    if 0 < i < 8:
        z = [0, 1.15, 1, .8, .92, .7, .5, .3][i]; S = np.maximum.reduce([thoi(.8, 0, a + i * .35, .2 * z, .06 * z) for a in (0, 1.05, 2.1)]); k.khoi(S, [(0, '5fc4ff'), (.2, 'ffffff')], '152a6e', 4, 1, 4)
    return k

def luoi_gio(i):
    k = Khung(); t = i / 11; x, y = X + .3, Y * 1.0; r, g = np.hypot(x, y), np.arctan2(y, x)
    dau = -1.5 + 3.0 * em(min(1, (i + 1) / 4)); u = (dau - g) / 2.6          # 0 ở mũi, 1 ở đuôi
    ngoai = .86 + .07 * em(t); day = .5 * np.clip(u * 5, 0, 1) ** .6 * np.clip(1 - u, 0, 1) ** .9 * (1 - .55 * em((t - .35) / .65))
    v = (ngoai - r) / np.maximum(day, 1e-3)
    F = np.where((u > 0) & (u < 1), np.minimum(v * 5, (1 - v) * 1.15), -1)
    F = F - np.clip(v, 0, 1) * .55 * (nhieu(g * .12 - t * .4, r * 1.7) - .3) - em((t - .32) / .68) * 1.35 * nhieu(g * .2 + .4, r * 1.1, SOI) * (.5 + u)
    k.quang(F, '7dffd0', .3 * (1 - t)); k.khoi(F, GIO, '0f4a4c')
    for j, (rr, le) in enumerate(((.95, .15), (.36, .3), (.27, .7))):
        a0 = dau - le - .1; dd = .55 * (1 - t); a = np.clip((a0 - g) / max(dd, .01), 0, 1)
        if i > 1 and dd > .06: k.khoi(np.where((g < a0) & (g > a0 - dd), .022 * np.sin(np.pi * a) - np.abs(r - rr - .05 * t), -1), [(0, 'c6ffe2')], '0f4a4c', 3, 1, 3)
    return k

def song_du(i):
    k = Khung(); t = i / 11; cao = [.3, .62, .92, 1.08, 1.14, 1.12, 1.04, .9, .7, .48, .3, .16][i]; x = X - (-.2 + .34 * t); day = .8
    # đường lưng sóng đi vào tâm cuộn theo xoắn ốc, bề dày thon dần về ngọn
    F = np.full((N, N), -1.); D = np.full((N, N), 9.); L = np.zeros((N, N)); cx, cy, ro = .3, day - .92 * cao, .37 * cao
    q = np.linspace(0, 1, 90); lung = np.c_[-1.02 + 1.18 * q, day - (day - cy + ro) * em(q * .97) ** 1.15 * .985]
    g = np.linspace(-1.95, 1.05 + .5 * min(t * 2, 1), 70); cuon = np.c_[cx - .02 + np.cos(g) * ro * np.linspace(1, .72, 70), cy + np.sin(g) * ro * np.linspace(1, .78, 70)]
    ngon = np.linspace(.3 * cao, .012, 70) ** 1.0
    for n, (px, py) in enumerate(cuon):
        h = ngon[n] - np.hypot(x - px * 1. + np.cos(g[n]) * ngon[n] * .9, Y - py + np.sin(g[n]) * ngon[n] * .9); m = h > F; F = np.where(m, h, F); L = np.where(m, 1 + n / 70, L)
    dinh = np.interp(x, lung[:, 0], lung[:, 1], left=day + 1, right=day + 1); truoc = .16 + .2 * ((Y - cy) / max(day - cy, .1)) ** 3 - .14 * cao * np.sin(np.pi * np.clip((Y - cy) / max(day - cy, .1), 0, 1))
    dinh = np.where(x > .1, cy - ro * .2, dinh); than = np.minimum.reduce([Y - dinh, truoc - x, (day - Y) * 1.0])
    F = np.maximum(F, than); s_ = (Y - dinh); van = nhieu(x * .16 + L * .1 - t * .5, s_ * .85 + np.clip(x, -1, .2) * -.35)
    H = np.where(F > 0, np.clip((van - .36) * 1.15 + .25 * np.clip(1 - s_ * 2.2, 0, 1), .01, 1), F)
    k.khoi(H, NUOC, '10285e')
    bot = (F > 0) & ((F < .02 + .1 * nhieu(X * .9 - t, Y * .9, SOI)) & ((L > 1.25) | (Y - dinh < .2) & (x < .12)) & (Y < day - .06)); k.phu(gaussian_filter(bot.astype(float), 1.5) > .5, 'f4feff')
    # bọt trắng cuộn ở chân và giọt văng khỏi ngọn
    ch = np.maximum.reduce([.09 * cao * (1 + .4 * np.sin(j * 3 + i)) + .03 - np.hypot(x - (-.35 + j * .13), Y - day + .02) for j in range(8)]); k.khoi(np.where(Y < day + .06, ch * 8, -1), [(0, '8fd8ff'), (.18, 'f4feff')], '10285e', 4, 1, 5)
    for j in range(11):
        s0 = (t * 1.7 + j * .31) % 1; a = -.9 + j * .16
        if 0 < i < 10: k.khoi((.05 * (1 - s0) * cao + .008 - np.hypot(x - cx - np.cos(a) * ro * (.9 + s0), Y - cy + .02 + ro * .7 - np.sin(a) * ro * s0 - .5 * s0 * s0)) * 9, [(0, '62c8fb'), (.12, 'f4feff')], '10285e', 3, 1, 3)
    return k

def hoi_thien(i):
    k = Khung(); t = i / 11; ro = [.3, .62, .88, .9, .86, .88, .86, .88, .87, .93, .98, 1.0][i]; x, y = X / ro, (Y - .1) / (ro * .92)
    rr = np.hypot(x, y); lat = np.clip(y, -.999, .999); u = np.arcsin(np.clip(x / np.sqrt(1 - lat ** 2), -1, 1)) / np.pi
    van = nhieu(u * .3 + lat * .34 - i * .19, lat * .55 + u * .22); vanh = np.clip((1 - rr) * 9, 0, 1)
    sang = van * .8 + .1 + .3 * np.exp(-((x + .3) ** 2 + (y + .42) ** 2) / .16) + .2 * rr ** 5
    F = np.where(rr < 1, np.clip((sang - .3) * 1.1, .01, 1), -1)
    tan = em((t - .68) / .32); F = np.where(rr < 1, F - tan * 1.5 * nhieu(u * .5 - i * .1, lat * .8, SOI) - tan * .5 * (1 - rr), -1)
    T = [(0, '2f7fe0'), (.2, '58b8fb'), (.42, 'a6e8ff'), (.66, 'ffffff')]
    k.quang(F, '6fc4ff', .45 * (1 - tan)); k.khoi(F, T, '163a86'); k.a = np.where((rr < .8) & (k.a > 0), k.a * (.62 + .38 * np.clip((rr - .3) / .5, 0, 1)), k.a)
    if 0 < i < 10:                                          # ba vệt quét ôm quanh, cho thấy chiều xoay
        for j, (yy, a) in enumerate(((-.42, 0), (.05, 2.1), (.5, 4.2))):
            g = np.arctan2((Y - .1 - yy * ro) / .2, X); q = (a + i * .9 - g) % (2 * np.pi); e = np.hypot(X, (Y - .1 - yy * ro) / .2); b = ro * 1.05 * np.sqrt(1 - (yy * .9) ** 2)
            tr = (np.sin(g) > -.1) ; k.khoi(np.where((q < 2) & tr, .05 * np.sin(np.pi * np.clip(q / 2, 0, 1)) ** .7 - np.abs(e - b), -1), [(0, '8fe0ff'), (.018, 'ffffff')], '12245c', 4, 1, 4)
    bui = np.where(Y > .6, .1 - np.abs(Y - .86) - .1 * nhieu(X * .8 - i * .13, Y, SOI) - np.clip(np.abs(X) - ro * .9, 0, 2) * .5, -1)
    if 0 < i < 10: k.khoi(bui * 6, [(0, 'b98f5e'), (.18, 'ecd2a0')], '4a3222', 4, 1, 6)
    return k


# ---- Năm hiệu ứng phân thân. Khói là chùm khối tròn: viền chung một nét, mỗi khối ba tông, sáng từ trên trái
KHOI3, VKHOI = ('a9b4d6', 'dfe6f7', 'ffffff'), '3a3f66'
def cum(x, y, r, mam):
    """Một cụm khói: khối to ở giữa, ba bốn khối nhỏ nhô quanh. Trả về danh sách khối."""
    q = np.random.default_rng(mam); g = q.uniform(0, 6.28); n = 5
    return [(x + np.cos(g + j * 6.283 / n) * r * .62, y + np.sin(g + j * 6.283 / n) * r * .5, r * q.uniform(.42, .66)) for j in range(n)] + [(x, y, r * .78)]
def chum(k, cac_cum, tong=KHOI3, vien=VKHOI, day=5):
    """cac_cum = [(x, y, r, mầm, ăn, hướng)]. ăn 0..1: lỗ lớn dần từ phía hướng, cụm khói còn lưỡi liềm rồi mất."""
    ds = [(cum(x, y, r, m), x, y, r, an, h) for x, y, r, m, an, h in cac_cum if r > .03 and an < .97]
    if not ds: return
    P = np.full((N, N), -9.); C = np.zeros((N, N, 3)); xu = nhieu(X * .5, Y * .5, SOI) - .5
    for kh, x, y, r, an, h in sorted(ds, key=lambda d: d[2]):
        f = np.maximum.reduce([q - np.hypot(X - a, Y - b) for a, b, q in kh])
        if an > 0:
            d = r * 1.5 * (1 - an); f = np.minimum(f, np.hypot(X - x - np.cos(h) * d, Y - y - np.sin(h) * d) - r * (.35 + .95 * an) + xu * r * .5)
        c = np.zeros((N, N, 3)); c[:] = mau(tong[0])
        for a, b, q in sorted(kh, key=lambda d: d[1] - (d[2] > r * .7)):
            trong = q - np.hypot(X - a, Y - b)
            for lech, ti, t in ((0, 1, tong[0]), (.12, .9, tong[1]), (.28, .56, tong[2])):
                m = np.minimum(trong, q * ti - np.hypot(X - a + q * lech, Y - b + q * lech * 1.25)); w = np.clip(m * N / 4 + .5, 0, 1)[..., None]; c = mau(t) * w + c * (1 - w)
        w = np.clip(f * N / 4 + .5, 0, 1)[..., None]; C = c * w + C * (1 - w); P = np.maximum(P, f)
    m = P > 0; k.phu(np.clip(day + .5 - edt(~m), 0, 1), vien); al = np.clip(P * N / 4 + .5, 0, 1); al = np.where(m, np.maximum(al, .999), 0)
    k.c = np.where(m[..., None], C, k.c); k.a = np.maximum(k.a, al)

def goi_bong(i):
    """Khói bùng từ tâm rồi dạt ra ngoài, giữa trống sớm để thấy bóng vừa hiện."""
    k = Khung(); t = i / 11
    if i == 0: F = np.maximum(thoi(0, 0, 0, .55, .13), thoi(0, 0, np.pi / 2, .68, .13)); k.quang(F, 'cfe4ff', .8); k.khoi(F, [(0, '9fd0ff'), (.14, 'ffffff')], VKHOI, 4); return k
    xa = [0, .2, .42, .53, .59, .63, .66, .69, .71, .73, .75, .77][i]; no = [0, .36, .38, .36, .34, .32, .3, .28, .26, .24, .22, .2][i]
    an = [0, 0, 0, 0, .12, .26, .4, .54, .68, .82, .95, 1][i]; ds = []
    for j, (g, z) in enumerate(((.25, 1.05), (1.35, .8), (2.75, 1.1), (3.75, .78), (4.75, .95), (5.65, .7))):
        ds.append((np.cos(g) * xa, np.sin(g) * xa * .85 - .1 * t, no * z, 20 + j, min(1, an * (1 + .25 * np.sin(j * 4))), g + np.pi + .5))
    if i < 3: ds.append((0, 0, .42 if i == 1 else .34, 9, 0, 0))
    chum(k, ds)
    if 1 <= i < 5:
        for j in range(7): a = j * .9 + .3; q = .62 + .09 * i; k.khoi(thoi(np.cos(a) * q, np.sin(a) * q, a, .16 * (1 - i / 6), .026), [(0, 'ffffff')], VKHOI, 3, 1, 3)
    return k

def tan_bong(i):
    """Cụm khói gọn đúng dáng người, bốc lên rồi bị ăn dần. Nhỏ hơn lúc gọi để khỏi che trận."""
    k = Khung(); t = i / 11; no = [.55, .95, 1.06, 1.04, 1, .96, .92, .87, .82, .76, .7, .6][i]; an = [0, 0, 0, .06, .2, .34, .48, .62, .74, .86, .96, 1][i]
    chum(k, [(x * (1 + .8 * t), y * (1 - .1 * t) - .32 * t * z, .37 * no * z, 40 + j, min(1, an * z2), h) for j, (x, y, z, z2, h) in enumerate(((-.2, .36, 1, 1.05, 1.2), (.22, .32, .9, 1.2, 2.2), (-.1, -.02, .95, .95, .6), (.16, -.34, .82, .85, 2.6)))])
    return k

def doi_cho(i):
    """Hai dải gió ngược chiều cuốn quanh người, khói ở chân, vài chiếc lá bay lên."""
    k = Khung(); t = i / 11; ma = [.4, .85, 1, 1, 1, .95, .85, .72, .55, .38, .2, .08][i]; an = np.clip((t - .25) / .6, 0, 1)
    chum(k, [(x * (.55 + .5 * em(t * 1.5)), .7, .22 * z, 60 + j, an, 4.2 if x < 0 else 5.2) for j, (x, z) in enumerate(((-.55, .9), (.58, 1), (0, .8)))])
    for j, (yy, a, c) in enumerate(((.38, 0, 1), (-.06, 2.6, -1), (-.48, 5, 1))):
        yy -= .12 * t; b = (.74 - .13 * j) * (.7 + .3 * em(t * 3)); e = np.hypot(X, (Y - yy) / .3); g = np.arctan2((Y - yy) / .3, X)
        q = (c * (a + i * .62 - g)) % (2 * np.pi); dai = 4.2 * ma
        F = np.where(q < dai, .13 * ma * np.sin(np.pi * np.clip(q / max(dai, .1), 0, 1) ** .6) - np.abs(e - b), -1)
        k.khoi(F, [(0, '1f9fb0'), (.03, '7be8e0'), (.075, 'ffffff')], '0f3a55', 5, 1, 8)
    for j in range(4):
        a = j * 1.7 + t * 4; u = np.clip(t * 1.1 + j * .06, 0, 1); z = 1 - t
        if 0 < i < 9: k.khoi(thoi(np.cos(a) * .7, .55 - 1.25 * u + j * .16, a * 1.3, .15 * z + .03, .065 * z + .015), [(0, '3f9b46'), (.35, 'a5e06a')], '173d2c', 4, 1, 3)
    return k

def lao_chung(i):
    """Vệt lao sang phải. Đầu vệt sáng, đuôi tách thành sợi."""
    k = Khung(); t = i / 11; dau = [-.2, .45, .86, .92, .94, .94, .94, .94, .94, .94, .94, .94][i]; duoi = [-.9, -.95, -.95, -.9, -.78, -.6, -.4, -.18, .06, .3, .52, .72][i]
    u = np.clip((X - duoi) / max(dau - duoi, .05), 0, 1); day = (.36 * u ** 1.1 * np.sqrt(np.clip((dau - X) / .16, 0, 1))) * (1 - .55 * t) + 1e-3
    soi = nhieu(X * .1 - t, Y * 1.5 + .2, SOI)
    F = np.where((X > duoi) & (X < dau), 1 - np.abs(Y) / day - (soi - .35) * 1.5 * (1 - u) ** .7 - t * soi * .5, -1)
    k.quang(F, 'ffb14a', .35 * (1 - t)); k.khoi(F, [(0, 'e2421f'), (.18, 'ff8b2a'), (.42, 'ffd34f'), (.7, 'fffbe0')], '5a1020', 5, 1, 7)
    for j, y in enumerate((-.52, -.34, .38, .56)):
        a = dau - .35 - .12 * j; b = max(duoi, a - .7 * (1 - t))
        if i > 0 and a - b > .1: k.khoi(np.where((X > b) & (X < a), .02 * np.sin(np.pi * np.clip((X - b) / (a - b), 0, 1)) - np.abs(Y - y), -1), [(0, 'fff3b0')], '5a1020', 3, 1, 3)
    return k

def cham_cuoi(i):
    """Đòn chốt: chớp chữ thập, sao nổ lớn, khói đất dạt ra, vài mảnh đá."""
    k = Khung(); t = i / 11
    if i == 0:
        F = np.maximum(thoi(0, 0, .12, .95, .15), thoi(0, 0, .12 + np.pi / 2, .72, .14)); k.quang(F, 'fff2b0', .9); k.khoi(F, [(0, 'ffb02e'), (.1, 'ffe36b'), (.25, 'ffffff')], '5a1020', 5); return k
    if i > 1:
        xa = .36 + .3 * em(t * 1.5); an = np.clip((t - .32) / .6, 0, 1)
        chum(k, [(np.cos(g) * xa, np.sin(g) * xa * .85, .3 * z, 80 + j, an, g + np.pi) for j, (g, z) in enumerate(((.1, 1), (1.2, .8), (2.2, .95), (3.3, 1.05), (4.4, .75), (5.4, .9)))], ('c99a72', 'f0d4a4', 'fff4d8'), '4a2a26')
    if i < 7:
        v = va_dap([0, 1, 2, 3, 4, 5, 7][i]); al = v.a; tong = al + k.a * (1 - al); k.c = (v.c * al[..., None] + k.c * (k.a * (1 - al))[..., None]) / np.maximum(tong, 1e-6)[..., None]; k.a = tong
    for j in range(5):
        a = j * 1.257 + .5; d = .3 + .62 * em(t * 1.2); z = 1 - t
        if 1 < i < 9: k.khoi(thoi(np.cos(a) * d, np.sin(a) * d + .35 * t * t, a + 5 * t, .1 * z + .02, .075 * z + .02), [(0, '7a5240'), (.4, 'c08a5c')], '34181c', 4, 1, 3)
    return k

TAT = dict(cau_lua=('Cầu lửa', 1), va_dap=('Va đập', 0), dong_set=('Dòng sét', 0), luoi_gio=('Lưỡi gió', 0), song_du=('Sóng dữ', 0), hoi_thien=('Hồi thiên', 0),
    goi_bong=('Gọi bóng', 0), tan_bong=('Tan bóng', 0), doi_cho=('Đổi chỗ', 0), lao_chung=('Lao chung', 0), cham_cuoi=('Va chạm cuối', 0))
def mot(a): return globals()[a[0]](a[1]).anh()
if __name__ == '__main__':
    from concurrent.futures import ProcessPoolExecutor
    ten = sys.argv[1:] or list(TAT); ds = [(t, i) for t in ten for i in range(12)]
    with ProcessPoolExecutor(10) as ex: ra = list(ex.map(mot, ds, chunksize=2))
    for n, t in enumerate(ten):
        b = Image.new('RGBA', (O * 4, O * 3))
        for i in range(12): b.paste(ra[n * 12 + i], (i % 4 * O, i // 4 * O))
        b.save(RA / f'{t}.png')
    xem = Image.new('RGB', (150 * 12, 150 * len(ten)), (74, 102, 134))
    for n in range(len(ten)):
        for i in range(12): c = ra[n * 12 + i].resize((150, 150), Image.LANCZOS); xem.paste(c, (i * 150, n * 150), c)
    xem.save(RA / 'xem.png')
