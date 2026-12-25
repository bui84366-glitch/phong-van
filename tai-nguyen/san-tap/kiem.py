"""Kiểm từng tệp xuất và ràng buộc khi lắp giao diện."""
import json
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent


def check_ui():
    manifest = json.loads((ROOT/'giao-dien.json').read_text(encoding='utf8'))
    pixels = set()
    files = set()

    def check(file, size):
        img = Image.open(ROOT/file)
        assert img.mode == 'RGBA' and img.size == size, file
        alpha = img.getchannel('A')
        assert alpha.getextrema()[0] == 0 and alpha.getextrema()[1] >= 200, file
        assert img.getpixel((0,0))[3] == 0 and alpha.getbbox(), file
        assert img.tobytes() not in pixels, file
        pixels.add(img.tobytes())
        files.add(ROOT/file)

    assert len(manifest['nut']) == 14 and len(manifest['khung']) == 12
    for item in manifest['nut'].values():
        for state in ['thuong', 'nhan', 'cho']:
            check(item[state], (100,100))
    for item in manifest['khung'].values():
        check(item['tep'], (item['rong'],item['cao']))
    assert files == set((ROOT/'png').glob('*.png'))
    print(f'Đạt {len(files)} PNG giao diện, đủ 3 trạng thái, không trùng ảnh.')


if __name__ == '__main__':
    check_ui()
