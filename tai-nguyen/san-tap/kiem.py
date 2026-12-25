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


def check_fx():
    directory = ROOT/'phan-than'
    effects = json.loads((directory/'hieu-ung.json').read_text(encoding='utf8'))
    assert len(effects) == 7
    frames = set()
    for name, data in effects.items():
        assert data['anchor'] == [64,64] and not data['loop']
        assert (data['columns'],data['rows'],data['frames']) == (4,3,12)
        img = Image.open(directory/data['src'])
        assert img.mode == 'RGBA' and img.size == (512,384)
        for i in range(data['frames']):
            x,y = i%4*128,i//4*128
            cell = img.crop((x,y,x+128,y+128))
            assert cell.getbbox(), (name,i)
            a,b,c,d = cell.getbbox()
            assert min(a,b,128-c,128-d) > 0, (name,i,'sát biên')
            assert cell.tobytes() not in frames, (name,i)
            frames.add(cell.tobytes())
    print(f'Đạt {len(frames)} khung hiệu ứng, không rỗng, không trùng, không chạm biên.')


if __name__ == '__main__':
    check_ui()
    check_fx()
