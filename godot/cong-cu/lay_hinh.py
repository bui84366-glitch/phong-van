"""Gom hình, tiếng, chữ đã chọn trong kho vào dự án Godot. Chạy lại được, không sửa tệp gốc.
python godot/cong-cu/lay_hinh.py [gốc kho, khi hình nằm ở bản sao khác]"""
import pathlib, shutil, sys
from PIL import Image

RA = pathlib.Path(__file__).resolve().parents[1]
KHO = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else RA.parent
MAU, MIN = KHO / 'tai-nguyen/mau-2', KHO / 'bo-tai-nguyen/hinh/sprites'
O, CAO = 384, 320      # khung một dáng, chân ở (192, 304)
# Chủ dự án chọn nét mịn ngày 25/12/2026. Thứ tự khớp HinhNguoi.Dang. Tên là hình lẻ, bốn số là vùng trong bảng 16 dáng.
DANG = ['idle', 'run-a', 'run-pass', 'run-b', 'jump', (330, 950, 612, 1236), (628, 950, 920, 1236), (940, 985, 1246, 1236), 'strike',
    'seal', (962, 40, 1212, 300), (645, 20, 912, 300), 'idle', (326, 10, 582, 300), (22, 950, 276, 1236), 'down']
QUAI = {'moc': 'dummy', 'cao': 'fox', 'bong': 'rogue', 'quy': 'oni', 'ma': 'wisp'}
BIEU_TUONG = ['clone', 'portrait', 'wood', 'fire', 'wind', 'star', 'sword', 'up', 'dash', 'auto', 'onigiri', 'sound', 'mute', 'shop', 'coin', 'gem', 'chat', 'close']
HIEU_UNG = ['ket-an', 'phan-than', 'khoi-guc', 'dam', 'da', 'va-dap', 'vet-lao', 'bui', 'the-than', 'hoa-cau', 'hoa-vung', 'bao-lao', 'bao-nhay', 'bao-chem', 'bao-nem', 'go-vo', 'hoi', 'phong-vung', 'tt-chay', 'tt-choang', 'tt-hat']
TIENG = ['ban-tay', 'hien', 'khoi', 'go-moc', 'dam', 'da', 'ne', 'canh-bao', 'nhay', 'tiep-dat', 'ket-an', 'pha-an', 'vat-nem', 'va-dap', 'hoa', 'lua-lon', 'gio-lon', 'hoi', 'thieu', 'ha', 'len', 'ui-mo', 'buoc-chan', 'chop', 'no', 'luot-gio']
NHAC = ['san-nang', 'tran-bao']

def bang(ten, hinh, cot):
    hang = (len(hinh) + cot - 1) // cot
    to = Image.new('RGBA', (O * cot, CAO * hang))
    for i, p in enumerate(hinh):
        to.paste(p if isinstance(p, Image.Image) else Image.open(p).convert('RGBA'), (i % cot * O, i // cot * CAO))
    to.save(RA / 'hinh' / ten, optimize=True)

def dang(d):
    if isinstance(d, str): return MIN / f'{d}.png'
    h = Image.open(KHO / 'bo-tai-nguyen/atlas/src/art/trainee.png').convert('RGBA').crop(d)
    h.putalpha(h.getchannel('A').point(lambda a: max(0, min(255, (a - 40) * 255 // 200))))
    h = h.crop(h.getchannel('A').point(lambda a: 255 if a > 90 else 0).getbbox())
    h = h.convert('RGBa').resize((round(h.width * PHONG), round(h.height * PHONG)), Image.LANCZOS).convert('RGBA')
    chan = [x for x in range(h.width) if h.crop((x, int(h.height * .9), x + 1, h.height)).getchannel('A').getextrema()[1] > 128]
    o = Image.new('RGBA', (O, CAO)); o.paste(h, (round(192 - (chan[0] + chan[-1]) / 2), 306 - h.height)); return o

PHONG = 1.04           # bảng 16 dáng nhỏ hơn hình lẻ một chút

def chep(tu, ra):
    ra.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(tu, ra)

bang('hoc-vien.png', [dang(d) for d in DANG], 4)
for ten, goc in QUAI.items(): chep(MIN / f'{goc}.png', RA / f'hinh/quai/{ten}.png')
for n in BIEU_TUONG:
    ra = RA / f'hinh/nut/{n}.png'; ra.parent.mkdir(parents=True, exist_ok=True)
    Image.open(KHO / f'bo-tai-nguyen/atlas/loose/icons256/{n}.png').convert('RGBA').resize((128, 128), Image.LANCZOS).save(ra, optimize=True)
chep(MAU / 'thay.png', RA / 'hinh/thay-bach-moc.png')
chep(KHO / 'tai-nguyen/canh/san-hoc-vien.png', RA / 'hinh/nen-hoc-vien.png')
chep(KHO / 'tai-nguyen/nhan-vat/hoc-vien/phi-tieu.png', RA / 'hinh/phi-tieu.png')
for n in HIEU_UNG: chep(KHO / f'tai-nguyen/hieu-ung/sheets/{n}.png', RA / f'hinh/hieu-ung/{n}.png')
for n in TIENG: chep(KHO / f'tai-nguyen/am-thanh/tieng/{n}.wav', RA / f'tieng/{n}.wav')
for n in NHAC: chep(KHO / f'tai-nguyen/am-thanh/nhac/{n}.wav', RA / f'tieng/nhac-{n}.wav')
for n in ('Bold.ttf', 'Medium.ttf', 'OFL.txt'): chep(KHO / f'ban-thu/assets/{n}', RA / f'chu/{n}')
print('xong')
