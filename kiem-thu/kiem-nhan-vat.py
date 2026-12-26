"""Kiểm ảnh nhân vật bằng Python 3 và Pillow. Không ghi vào ảnh hoặc hồ sơ."""
import hashlib
import json
import re
from collections import defaultdict
from pathlib import Path
from urllib.parse import quote
import argparse
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
PAGE = ROOT / 'tai-nguyen/nhan-vat/DANH-SACH.md'
VOTE = ROOT / 'tai-nguyen/ve-lai/trang-chon-anh/lua-chon-lan-1.json'


def read(path):
    with Image.open(ROOT / path) as im:
        im.load()
        return im.convert('RGBA')


def frames(path, cols, rows, w, h):
    im = read(path)
    if im.size != (cols*w, rows*h):
        raise ValueError(f'{path} sai kích thước {im.size}')
    result = []
    for y in range(rows):
        for x in range(cols):
            cell = im.crop((x*w, y*h, (x+1)*w, (y+1)*h))
            if not cell.getchannel('A').getbbox():
                raise ValueError(f'{path} trống ô {len(result)+1}')
            result.append(hashlib.sha256(cell.tobytes()).digest())
    print(path, len(result), 'ô có hình,', len(set(result)), 'hình khác nhau')
    return result


def inventory():
    replacements = json.loads((VOTE.parent / 'mau-da-chot.json').read_text(encoding='utf-8'))
    groups = json.loads(VOTE.read_text(encoding='utf-8'))['loai'][:8]
    entries = defaultdict(list)
    lines = []
    for i, group in enumerate(groups, 1):
        lines.extend(['', f"## {i}. {group['ten']}", '', '| Bộ ảnh | Vòng 1 | Xem mẫu hiện hành |', '|---|---|---|'])
        for key, decision in [('dung', 'Dùng'), ('khongDung', 'Vẽ lại')]:
            for item in group[key]:
                links = []
                for f in item['tep']:
                    p = (ROOT / f).resolve()
                    if ROOT not in p.parents:
                        raise ValueError(f)
                    if f in replacements:
                        for current in replacements[f]:
                            if not read(current).getchannel('A').getbbox():
                                raise ValueError(current)
                            links.append(f'[{Path(current).stem} · đã chốt](../../{quote(current)})')
                        entries[f].append(group['ten'] + ' · ' + item['ten'])
                        continue
                    im = read(f)
                    if not im.getchannel('A').getbbox():
                        raise ValueError(f'Ảnh trống {f}')
                    entries[f].append(group['ten'] + ' · ' + item['ten'])
                    links.append(f'[{p.stem}](../../{quote(f)})')
                lines.append(f"| {item['ten']} | {decision} | {' · '.join(links)} |")
    header = ['# Tám nhóm ảnh nhân vật trong lần chọn đầu', '',
              '[Kết quả kiểm và ảnh trong game](README.md) · [Lựa chọn vòng 2](../ve-lai/chon-anh-vong-2.md)', '',
              f'{len(entries)} tệp trong phiếu gốc, {sum(map(len, entries.values()))} lượt tham chiếu. Bảng giữ nguyên lựa chọn vòng 1. Khi có thay đổi, đọc thêm vòng 2 và báo cáo kiểm.']
    for f, uses in entries.items():
        if len(uses) > 1:
            header.extend(['', f'Ảnh [{Path(f).name}](../../{quote(f)}) nằm ở các mục ' + ' và '.join(uses) + '.'])
    return '\n'.join(header + lines) + '\n'


def check_roster(originals):
    """So danh sách tra nhanh với sổ nguồn độc lập và điểm ảnh thực tế."""
    root = PAGE.parent

    def rows(file):
        text = (root / file).read_text(encoding='utf-8')
        found = [line for line in text.splitlines() if re.match(r'^\| \d+ \|', line)]
        if len(found) != 117:
            raise ValueError(f'{file} có {len(found)}/117 dòng nhân vật')
        return [[cell.strip() for cell in line.strip('|').split('|')] for line in found]

    seen = {}
    index, audit = rows('README.md'), rows('KIEM-01-117.md')
    for i, (a, b) in enumerate(zip(index, audit), start=1):
        tag = f'{i:02d}'
        if a[0] != tag or a[:2] != b[:2]:
            raise ValueError(f'Mẫu {tag} lệch số, tên hoặc đường dẫn hồ sơ')
        source = re.fullmatch(r'\[(\d+) × (\d+)\]\(([^)]+)\)', b[2])
        if not source:
            raise ValueError(f'Mẫu {tag} thiếu thông tin ảnh nguồn')
        width, height, filename = source.groups()
        raw = read(root / filename)
        if raw.size != (int(width), int(height)) or not raw.getchannel('A').getbbox():
            raise ValueError(f'Ảnh nguồn sai kích thước hoặc rỗng ở {tag}')
        if i <= 50 and (root / filename).relative_to(ROOT).as_posix() not in originals:
            raise ValueError(f'Nguồn {tag} không có trong bộ B18 được giữ')
        if 51 <= i <= 60:
            if b[3] != '—' or a[2] != f'[PNG]({filename})' or raw.getchannel('A').getextrema() != (255, 255):
                raise ValueError(f'Mẫu {tag} thay đổi trạng thái tách nền, cần kiểm lại sổ')
            continue
        frame = re.fullmatch(r'\[(?:Sân|Khung)\]\(([^)]+)\) · (\d+) px', b[3])
        if not frame or a[2] != f'[PNG]({frame[1]})':
            raise ValueError(f'Liên kết PNG của {tag} khác sổ kiểm')
        image = read(root / frame[1])
        size, foot = ((256, 192), 180) if i <= 50 else ((384, 320), 304)
        box = image.getchannel('A').getbbox()
        if image.size != size or not box or box[3] != foot or box[3] - box[1] != int(frame[2]):
            raise ValueError(f'Mẫu {tag} sai khung, hàng chân hoặc chiều cao vùng có hình')
        digest = hashlib.sha256(image.tobytes()).digest()
        if digest in seen:
            raise ValueError(f'Trùng khung đứng {tag} với {seen[digest]}')
        seen[digest] = tag
    print(f'{len(index)} hồ sơ và nguồn · {len(seen)} khung đứng riêng · 10 ảnh 51–60 còn nền đục')


def check():
    locked = ROOT / 'tai-nguyen/nhan-vat/kiem-b18/mau-goc.json'
    originals = json.loads(locked.read_text(encoding='utf-8'))
    if len(originals) != 56:
        raise ValueError('Cần sân B18, 50 mẫu và 5 dáng nghỉ')
    for path, expected in originals.items():
        if hashlib.sha256((ROOT / path).read_bytes()).hexdigest() != expected:
            raise ValueError(f'Ảnh khác mẫu lưu. Cần đối chiếu quyết định trước khi thay {path}')
    print('B18, 50 mẫu và 5 dáng nghỉ giữ nguyên')
    check_roster(originals)
    male = frames('godot/hinh/hoc-vien.png', 4, 4, 384, 320)
    if male[0] == male[12]:
        raise ValueError('Ô viết bài nam trùng ô đứng')
    writing = read('tai-nguyen/nhan-vat/kiem-b18/viet.png')
    if writing.size != (384, 320) or hashlib.sha256(writing.tobytes()).digest() != male[12]:
        raise ValueError('Dáng viết trong bảng nam lệch ảnh nguồn')
    female = frames('godot/hinh/buoi-hoc/hoc-vien-nu.png', 4, 4, 384, 320)
    source = frames('tai-nguyen/toan-game/nguoi-choi/nu.png', 4, 4, 384, 320)
    if female == [source[i] for i in (0,1,2,3,4,5,6,7,8,9,13,10,14,12,15,11)]:
        print('Nữ trùng bộ 16 dáng cũ sau khi đổi thứ tự')
    frames('godot/mau/nam-nguoi.png', 6, 1, 380, 300)
    frames('godot/hinh/buoi-hoc/toc.png', 3, 2, 256, 256)
    frames('godot/hinh/buoi-hoc/nguoi-trong-tranh.png', 5, 1, 340, 350)
    for a,b in [('mau/ho-tong','thu-nghiem/ho-tong-rung-truc'),
                ('hinh/thay-bach-moc','mau-2/thay')]:
        if (ROOT / f'godot/{a}.png').read_bytes() != (ROOT / f'tai-nguyen/{b}.png').read_bytes():
            print('Cần đối chiếu lại', a, b)
    return inventory()


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--ghi', action='store_true', help='Cập nhật bảng liên kết, không sửa ảnh')
    args = parser.parse_args()
    page = check()
    if args.ghi:
        PAGE.write_text(page, encoding='utf-8')
    elif not PAGE.exists() or PAGE.read_text(encoding='utf-8') != page:
        raise SystemExit('Cần lập lại bảng bằng --ghi')
    print(page.splitlines()[4])
