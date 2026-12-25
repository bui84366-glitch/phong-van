"""Tách năm người trong tranh ve_nam_ban.py vẽ lại vào năm ô 280×256, tâm chân giữa ô, chân sát đáy.
Chạy: python godot/cong-cu/tach_nam_nguoi.py"""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage

GOC = Path(__file__).resolve().parents[2]
a = np.array(Image.open(GOC / "tai-nguyen/ve-lai/ban-cung-lop/nam-nguoi-03.png").convert("RGBA"))
nhan, _ = ndimage.label(a[..., 3] > 100, np.ones((3, 3)))
co = np.bincount(nhan.ravel())[1:]
to = np.argsort(co)[::-1][:5] + 1                       # năm mảng lớn nhất là năm người
to = sorted(to, key=lambda n: ndimage.center_of_mass(nhan == n)[1])
print("điểm mỗi người", [int(co[n - 1]) for n in to])
ra = Image.new("RGBA", (1400, 256))
for i, n in enumerate(to):
    vung = ndimage.binary_dilation(nhan == n, iterations=2) & ((nhan == n) | (nhan == 0))
    y, x = np.where(nhan == n)
    day = (y.max() + 2) // 2 * 2                        # chẵn để giữ nguyên hạt điểm ảnh khi thu một nửa
    chan = x[y >= day - 28]
    tam = round((chan.min() + chan.max()) / 4) * 2
    b = a.copy()
    b[~vung] = 0
    o = Image.fromarray(b).crop((tam - 280, day - 512, tam + 280, day))
    if x.min() < tam - 280 or x.max() >= tam + 280:
        raise SystemExit(f"người {i} rộng hơn ô")
    ra.paste(o.convert("RGBa").resize((280, 256), Image.BOX).convert("RGBA"), (i * 280, 0))
ra.save(GOC / "godot/mau/nam-nguoi.png")
