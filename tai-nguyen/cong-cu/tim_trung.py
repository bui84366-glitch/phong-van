# Tìm tệp trùng. Chỉ đọc, không xoá gì.
#   python tai-nguyen/cong-cu/tim_trung.py              tệp giống hệt nhau và hình gần như giống nhau trong kho
#   python tai-nguyen/cong-cu/tim_trung.py <tệp...>     tệp ngoài kho đã có trong kho chưa
import sys, os, hashlib, subprocess
from collections import defaultdict

KHO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
TEP = [t for t in subprocess.check_output(['git', '-C', KHO, 'ls-files', '-z']).decode().split('\0') if t]


def ma(duong):
    with open(duong, 'rb') as f:
        return hashlib.sha256(f.read()).hexdigest()


theo_ma = defaultdict(list)
for t in TEP:
    if os.path.isfile(os.path.join(KHO, t)):
        theo_ma[ma(os.path.join(KHO, t))].append(t)

if len(sys.argv) > 1:
    for t in sys.argv[1:]:
        co = theo_ma.get(ma(t))
        print('ĐÃ CÓ ' if co else 'CHƯA  ', os.path.basename(t), '→ ' + co[0] if co else '')
    sys.exit()

print('Giống hệt nhau:')
for ds in theo_ma.values():
    if len(ds) > 1:
        print('  ' + ' == '.join(ds))

import numpy as np
from PIL import Image


def thu_nho(t):
    with Image.open(os.path.join(KHO, t)) as h:
        h = h.convert('RGBA')
        h = h.crop(h.getchannel('A').getbbox() or (0, 0, *h.size))
        nen = Image.new('RGBA', h.size, (128, 128, 128, 255))
        nen.alpha_composite(h)
        return np.asarray(nen.convert('RGB').resize((32, 32), Image.BOX), np.float32).ravel(), h.width / h.height


# Khung hiệu ứng liền nhau vốn gần giống nhau nên bỏ qua.
hinh = [t for ds in theo_ma.values() for t in ds[:1] if t.lower().endswith(('.png', '.jpg')) and '/frames/' not in t]
do = [thu_nho(t) for t in hinh]
A, tiLe = np.stack([d[0] for d in do]), np.log([d[1] for d in do])
print('Gần như giống nhau (lệch dưới 3 trên 255):')
for i in range(len(hinh)):
    lech = np.abs(A[i + 1:] - A[i]).mean(1)
    for j in np.nonzero((lech < 3) & (np.abs(tiLe[i + 1:] - tiLe[i]) < .06))[0]:
        print(f'  {lech[j]:.2f}  {hinh[i]}  ~  {hinh[i + 1 + j]}')
