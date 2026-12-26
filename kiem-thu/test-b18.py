"""Kiểm hai trang đối chiếu B18 từ bản giải nén, chỉ phục vụ ở 127.0.0.1."""
import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from urllib.parse import quote
import json
import os
import shutil
from pathlib import Path
from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
PEOPLE = ROOT / 'tai-nguyen/nhan-vat'
NAMES = json.loads((PEOPLE / 'san-50/ho-so.json').read_text(encoding='utf-8'))


def require(ok, description):
    if not ok:
        raise ValueError(description)


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def check_sources(page, base):
    page.goto(base + 'tai-nguyen/nhan-vat/kiem-b18/xem.html')
    expect(page.locator('#group option')).to_have_count(12)
    for group in range(12):
        page.select_option('#group', index=group)
        imgs = page.locator('#list img')
        expect(imgs).to_have_count(1 if group == 11 else 5)
        files = imgs.evaluate_all('''async images => {
            await Promise.all(images.map(i => i.decode()));
            return images.map(i => [i.alt, i.src]);
        }''')
        if group < 10:
            expected = [[row['ten'], base + quote(row['nguon'])]
                        for row in NAMES[group * 5:group * 5 + 5]]
            require(files == expected, f'Nhóm {group+1} mở sai ảnh hoặc tên {files}')
    page.select_option('#group', index=0)
    page.click('#names')
    page.click('#grey')
    expect(page.locator('#list figcaption').first).to_be_hidden()
    expect(page.locator('#list img').first).to_have_css('filter', 'grayscale(1)')
    page.click('#names')
    page.click('#grey')
    expect(page.locator('#list figcaption').first).to_be_visible()
    expect(page.locator('#list img').first).to_have_css('filter', 'none')
    print('Đủ 50 ảnh gốc đúng tên và nguồn, 5 dáng nghỉ và ô viết. Đạt ẩn tên và bỏ màu.')


def sample(canvas, x, y, width, height):
    return canvas.evaluate("""(c, rect) => {
        const pixels = c.getContext('2d').getImageData(...rect);
        return Array.from(pixels.data);
    }""", [x, y, width, height])


def check_scene(page, base, output):
    page.goto(base + 'tai-nguyen/nhan-vat/san-50/index.html')
    page.select_option('#mode', label='So năm người')
    expect(page.locator('#note')).to_have_text('Năm mẫu cùng đường chân')
    expect(page.locator('#who option')).to_have_count(50)
    require(page.locator('#who option').all_text_contents() ==
            [f"{row['id']:02d} · {row['ten']}" for row in NAMES], 'Tên trên sân khác hồ sơ')
    canvas = page.locator('#board canvas')
    for width, height in [(640, 360), (844, 390), (1280, 720)]:
        page.set_viewport_size(dict(width=width, height=height))
        require(page.evaluate('document.documentElement.scrollWidth') <= width,
                f'Tràn chiều ngang ở {width}')
        box = canvas.bounding_box()
        require(box and box['x'] >= 0 and box['x'] + box['width'] <= width + 0.5
                and box['height'] > 0, f'Khung sân không vừa ở {width}')
        page.select_option('#who', value='1')
        page.click('#name')
        expect(page.locator('#name')).to_have_attribute('aria-pressed', 'true')
        page.evaluate('() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)))')
        color = canvas.screenshot()
        page.click('#grey')
        expect(canvas).to_have_css('filter', 'grayscale(1)')
        gray = canvas.screenshot()
        require(gray != color, 'Hai ảnh màu và đơn sắc giống hệt')
        if output:
            for mode, data in [('mau', color), ('don-sac', gray)]:
                with (output / f'{width}-{mode}.png').open('xb') as out:
                    out.write(data)
        page.click('#grey')
        page.click('#name')
        expect(canvas).to_have_css('filter', 'none')
        expect(page.locator('#name')).to_have_attribute('aria-pressed', 'false')
        print(f"{width} × {height} · khung sân {box['width']:.0f} × {box['height']:.0f}")
    page.click('#name')
    page.evaluate('() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)))')
    sky = sample(canvas, 1190, 477, 155, 12)
    marker = sample(canvas, 1257, 499, 12, 5)
    page.select_option('#mode', label='Ảnh B18 gốc')
    expect(page.locator('#note')).to_have_text('Ảnh B18 nguyên bản')
    require(sample(canvas, 1190, 477, 155, 12) == sky, 'Lớp che mộc nhân đã đè lên mây gốc')
    original = sample(canvas, 1257, 499, 12, 5)
    require(marker != original, 'Vẫn còn dấu chọn mộc nhân trong cảnh so người')
    page.select_option('#mode', label='Tập với mộc nhân')
    expect(page.locator('#note')).to_have_text('Số đòn trúng 0/10')
    require(sample(canvas, 1257, 499, 12, 5) == original, 'Thiếu dấu mộc nhân ở chế độ tập')


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--anh', type=Path, help='Lưu ảnh kiểm vào thư mục mới ngoài kho')
    args = parser.parse_args()
    if args.anh:
        require(not args.anh.resolve().is_relative_to(ROOT), 'Chọn thư mục ngoài kho')
        args.anh.mkdir(parents=True, exist_ok=False)
    handler = partial(Handler, directory=str(ROOT))
    with ThreadingHTTPServer(('127.0.0.1', 0), handler) as server, sync_playwright() as pw:
        base = f'http://127.0.0.1:{server.server_port}/'
        Thread(target=server.serve_forever, daemon=True).start()
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH') or shutil.which('chromium'))
        page = browser.new_page()
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('requestfailed', lambda r: errors.append(r.url))
        try:
            check_sources(page, base)
            check_scene(page, base, args.anh)
        finally:
            browser.close()
            server.shutdown()
        require(not errors, errors)
