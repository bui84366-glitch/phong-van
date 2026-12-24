# Ghep nhieu hinh thanh mot to xem nhanh. Tham so: <tep ra> <so cot> <canh o> <anh...>
import sys, os
from PIL import Image, ImageDraw
ra, cot, o = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); ds = sys.argv[4:]
hang = (len(ds) + cot - 1) // cot
to = Image.new('RGB', (cot * o, hang * (o + 16)), (92, 150, 190)); v = ImageDraw.Draw(to)
for i, p in enumerate(ds):
    im = Image.open(p).convert('RGBA'); im.thumbnail((o, o), Image.LANCZOS)
    x, y = (i % cot) * o, (i // cot) * (o + 16)
    to.paste(im, (x + (o - im.width) // 2, y + (o - im.height) // 2), im)
    v.text((x + 4, y + o + 2), os.path.basename(os.path.dirname(p))[:10] + '/' + os.path.basename(p)[:-4], fill=(255, 255, 255))
to.save(ra); print(to.size)
