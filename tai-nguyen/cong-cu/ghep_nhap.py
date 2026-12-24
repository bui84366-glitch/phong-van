"""Bản nháp ráp nhân vật từ các mảnh rời: tìm khớp và thử mười tư thế.

python tai-nguyen/cong-cu/ghep_nhap.py <thư mục có bpnam-1.png … bpnam-14.png> <tệp ra>
Các mảnh do tach_nen_xanh.py cắt từ tai-nguyen/tram-gio-23-12/bo-phan-nam.png. Số khớp ở NAM được đo bằng mắt.
"""
import math
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw


def load(prefix, n):
    im = Image.open(f"{prefix}-{n}.png").convert("RGBA")
    a = np.asarray(im).astype(np.float32) / 255.0
    a[..., :3] *= a[..., 3:4]
    return a


def warp(canvas, tex, m, shade=1.0):
    """m: ma trận 2x3 đưa điểm của hình vào khung. Nội suy song tuyến trên màu đã nhân alpha."""
    h, w = tex.shape[:2]
    corners = np.array([[0, 0, 1], [w, 0, 1], [0, h, 1], [w, h, 1]], np.float64) @ m.T
    x0, y0 = np.floor(corners.min(0)).astype(int) - 1
    x1, y1 = np.ceil(corners.max(0)).astype(int) + 1
    H, W = canvas.shape[:2]
    x0, y0, x1, y1 = max(x0, 0), max(y0, 0), min(x1, W), min(y1, H)
    if x0 >= x1 or y0 >= y1:
        return
    inv = np.linalg.inv(np.vstack([m, [0, 0, 1]]))
    ys, xs = np.mgrid[y0:y1, x0:x1]
    px = inv[0, 0] * (xs + 0.5) + inv[0, 1] * (ys + 0.5) + inv[0, 2] - 0.5
    py = inv[1, 0] * (xs + 0.5) + inv[1, 1] * (ys + 0.5) + inv[1, 2] - 0.5
    pad = np.pad(tex, ((1, 2), (1, 2), (0, 0)))
    ix, iy = np.floor(px).astype(int), np.floor(py).astype(int)
    fx, fy = (px - ix)[..., None], (py - iy)[..., None]
    ok = (ix >= -1) & (iy >= -1) & (ix <= w) & (iy <= h)
    ix, iy = np.clip(ix, -1, w) + 1, np.clip(iy, -1, h) + 1
    s = (pad[iy, ix] * (1 - fx) * (1 - fy) + pad[iy, ix + 1] * fx * (1 - fy)
         + pad[iy + 1, ix] * (1 - fx) * fy + pad[iy + 1, ix + 1] * fx * fy) * ok[..., None]
    s[..., :3] *= shade
    d = canvas[y0:y1, x0:x1]
    d[...] = s + d * (1 - s[..., 3:4])


def mat(pos, angle, scale, pivot):
    c, s = math.cos(math.radians(angle)) * scale, math.sin(math.radians(angle)) * scale
    px, py = pivot
    return np.array([[c, -s, pos[0] - c * px + s * py], [s, c, pos[1] - s * px - c * py]])


def at(m, p):
    return (m[0, 0] * p[0] + m[0, 1] * p[1] + m[0, 2], m[1, 0] * p[0] + m[1, 1] * p[1] + m[1, 2])


NAM = dict(
    prefix="bpnam",
    head=dict(calm=1, shout=6, hurt=9, shut=12, pivot=(215, 312), scale=1.0),
    torso=dict(n=2, pivot=(112, 226), scale=0.76, neck=(112, 24), near=(52, 66), far=(172, 62), hip_n=(66, 226), hip_f=(156, 226),
               back=(28, 74), nape=(92, 14)),
    upper=dict(n=3, pivot=(63, 34), end=(41, 112), scale=0.68),
    fist=dict(n=5, pivot=(60, 30), scale=0.68),
    palm=dict(n=8, pivot=(56, 32), scale=0.68),
    thigh=dict(n=11, pivot=(98, 46), end=(72, 138), scale=0.66),
    shin=dict(n=14, pivot=(54, 24), sole=(78, 192), scale=0.66),
    loop=dict(n=4, pivot=(90, 40), scale=0.86),
    tails=[dict(n=7, pivot=(301, 62), scale=0.78), dict(n=10, pivot=(309, 70), scale=0.78)],
    pack=dict(n=13, pivot=(150, 114), scale=0.62),
)


def pose(**k):
    p = dict(lean=0, head=0, hip=(0, 0), arm_n=(-14, 16), arm_f=(16, -10), leg_n=(-14, 2), leg_f=(15, 2), tails=(0, 0), face="calm",
             hand_n="fist", hand_f="fist", pack=0)
    p.update(k)
    return p


def draw(canvas, rig, p, ground, cx, tex, lift=0.0):
    """Trả về điểm thấp nhất của hai bàn chân khi chưa nâng."""
    T = rig["torso"]

    def leg(hip, thigh_a, bend):
        t = rig["thigh"]
        mt = mat(hip, -thigh_a, t["scale"], t["pivot"])
        knee = at(mt, t["end"])
        s = rig["shin"]
        ms = mat(knee, -(thigh_a - bend), s["scale"], s["pivot"])
        return mt, ms, at(ms, s["sole"])[1]

    def build(hipc):
        mtor = mat(hipc, p["lean"], T["scale"], T["pivot"])
        ln = leg(at(mtor, T["hip_n"]), *p["leg_n"])
        lf = leg(at(mtor, T["hip_f"]), *p["leg_f"])
        return mtor, ln, lf

    mtor, ln, lf = build((cx, 0))
    low = max(ln[2], lf[2])
    mtor, ln, lf = build((cx, ground - low - lift))

    def arm(sh, a, b, hand):
        u = rig["upper"]
        mu = mat(sh, -a, u["scale"], u["pivot"])
        h = rig[hand]
        return mu, mat(at(mu, u["end"]), -(a + b), h["scale"], h["pivot"]), h

    an = arm(at(mtor, T["near"]), *p["arm_n"], p["hand_n"])
    af = arm(at(mtor, T["far"]), *p["arm_f"], p["hand_f"])
    nape = at(mtor, T["nape"])
    for t, a in zip(rig["tails"], p["tails"]):
        warp(canvas, tex[t["n"]], mat(nape, a, t["scale"], t["pivot"]))
    k = rig["pack"]
    warp(canvas, tex[k["n"]], mat(at(mtor, T["back"]), p["lean"] + p["pack"], k["scale"], k["pivot"]))
    far = 0.80
    warp(canvas, tex[rig["upper"]["n"]], af[0], far)
    warp(canvas, tex[af[2]["n"]], af[1], far)
    warp(canvas, tex[rig["shin"]["n"]], lf[1], far)
    warp(canvas, tex[rig["thigh"]["n"]], lf[0], far)
    warp(canvas, tex[rig["shin"]["n"]], ln[1])
    warp(canvas, tex[rig["thigh"]["n"]], ln[0])
    warp(canvas, tex[T["n"]], mtor)
    H = rig["head"]
    neck = at(mtor, T["neck"])
    warp(canvas, tex[H[p["face"]]], mat(neck, p["head"], H["scale"], H["pivot"]))
    l = rig["loop"]
    warp(canvas, tex[l["n"]], mat(neck, p["lean"] * 0.6, l["scale"], l["pivot"]))
    warp(canvas, tex[rig["upper"]["n"]], an[0])
    warp(canvas, tex[an[2]["n"]], an[1])


STRIDE = [(0.0, (48, 14)), (0.14, (16, 34)), (0.34, (-40, 12)), (0.5, (-34, 74)), (0.66, (26, 104)), (0.84, (70, 62))]


def between(keys, t):
    t %= 1.0
    ks = keys + [(keys[0][0] + 1.0, keys[0][1])]
    for (a, va), (b, vb) in zip(ks, ks[1:]):
        if a <= t <= b:
            f = (t - a) / (b - a)
            f = f * f * (3 - 2 * f)
            return tuple(x + (y - x) * f for x, y in zip(va, vb))
    return keys[0][1]


def run_pose(t):
    bob = math.cos(4 * math.pi * (t - 0.14))
    w = math.sin(2 * math.pi * t)
    return pose(lean=24, head=6, leg_n=between(STRIDE, t), leg_f=between(STRIDE, t + 0.5),
                arm_n=(-76 + 5 * bob, -8), arm_f=(-60 - 5 * bob, -6), tails=(8 + 5 * w, -6 - 6 * w), pack=4 * bob)


def idle_pose(t):
    b = math.sin(2 * math.pi * t)
    return pose(arm_n=(-16 + 2 * b, 18), arm_f=(18 - 2 * b, 10), head=0.8 * b, tails=(14 + 3 * b, -4 - 3 * b),
                face="shut" if 0.62 < t < 0.70 else "calm")


def main():
    rig = NAM
    tex = {n: load(Path(sys.argv[1]) / rig["prefix"], n) for n in range(1, 15)}
    poses = [idle_pose(0.0), run_pose(0.0), run_pose(0.17), run_pose(0.34), run_pose(0.5),
             pose(lean=6, leg_n=(38, 70), leg_f=(-10, 60), arm_n=(-60, 20), arm_f=(60, 30), tails=(-20, -34), face="calm"),
             pose(lean=-4, leg_n=(20, 30), leg_f=(-24, 24), arm_n=(-110, 10), arm_f=(110, -10), tails=(30, 48)),
             pose(lean=12, leg_n=(-26, 6), leg_f=(38, 34), arm_n=(84, 4), arm_f=(-30, 60), face="shout", tails=(6, -14)),
             pose(lean=-14, leg_n=(-4, 14), leg_f=(28, 20), arm_n=(-34, 40), arm_f=(40, 50), face="hurt", tails=(24, 8)),
             pose(lean=4, leg_n=(-18, 6), leg_f=(20, 8), arm_n=(38, 88), arm_f=(30, 74), hand_n="palm", hand_f="palm", face="shut", tails=(10, -10))]
    cw, ch = 760, 760
    sheet = np.zeros((ch * 2, cw * 5, 4), np.float32)
    sheet[...] = (0.72, 0.82, 0.92, 1.0)
    for i, p in enumerate(poses):
        cell = sheet[(i // 5) * ch:(i // 5 + 1) * ch, (i % 5) * cw:(i % 5 + 1) * cw]
        lift = {5: 60, 6: 90}.get(i, 0)
        if 1 <= i <= 4:
            lift = 18 * max(0.0, math.cos(4 * math.pi * ([0.0, 0.17, 0.34, 0.5][i - 1] - 0.41)))
        draw(cell, rig, p, ch - 60, cw * 0.54, tex, lift)
    im = Image.fromarray((np.clip(sheet, 0, 1) * 255).astype(np.uint8), "RGBA").convert("RGB")
    ImageDraw.Draw(im).line([(0, ch - 60), (cw * 5, ch - 60)], fill=(90, 110, 130), width=2)
    im.resize((im.width * 2 // 5, im.height * 2 // 5), Image.LANCZOS).save(sys.argv[2])


if __name__ == "__main__":
    main()
