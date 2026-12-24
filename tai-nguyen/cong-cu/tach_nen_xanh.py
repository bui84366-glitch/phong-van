"""Tách hình khỏi nền xanh lá rồi cắt từng mảnh rời.

python tai-nguyen/cong-cu/tach_nen_xanh.py <ảnh nền xanh> <đầu tên tệp ra>
Ra <đầu tên>-tach.png (cả tờ, nền trong) và <đầu tên>-1.png, -2.png… đánh số từ trái sang phải.
"""
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd

src, out = sys.argv[1], sys.argv[2]
im = np.asarray(Image.open(src).convert("RGB")).astype(np.float32)
r, g, b = im[..., 0], im[..., 1], im[..., 2]
key = g - np.maximum(r, b)                       # xanh lá trội hơn bao nhiêu
alpha = np.clip(1.0 - (key - 25.0) / 130.0, 0, 1)
spill = np.maximum(r, b)
g2 = np.where(key > 0, np.minimum(g, spill), g)  # bỏ ánh xanh dính ở viền
rgb = np.dstack([r, g2, b])
a = (alpha * 255).round().astype(np.uint8)
mask = alpha > 0.5
lab, n = nd.label(nd.binary_dilation(mask, iterations=6))
boxes = nd.find_objects(lab)
sizes = [int(mask[s].sum()) for s in boxes]
keep = [i for i in np.argsort(sizes)[::-1] if sizes[i] > 5000]
keep = sorted(keep, key=lambda i: boxes[i][1].start)
rgba = np.dstack([rgb.clip(0, 255).astype(np.uint8), a])
Image.fromarray(rgba, "RGBA").save(out + "-tach.png")
for k, i in enumerate(keep, 1):
    s = boxes[i]
    part = rgba[s].copy()
    part[..., 3] = np.where(lab[s] == i + 1, part[..., 3], 0)
    img = Image.fromarray(part, "RGBA")
    img = img.crop(img.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox())
    img.save(f"{out}-{k}.png")
    print(k, img.size, "x", s[1].start, "-", s[1].stop, "y", s[0].start, "-", s[0].stop)
