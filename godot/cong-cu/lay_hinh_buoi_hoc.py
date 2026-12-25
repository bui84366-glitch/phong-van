"""Gom hình tạm cho cảnh buổi học đầu. Chạy lại được, không sửa tệp gốc. python godot/cong-cu/lay_hinh_buoi_hoc.py"""
import pathlib
from PIL import Image
RA = pathlib.Path(__file__).resolve().parents[1]; KHO = RA.parent; H = RA / 'hinh/buoi-hoc'
H.mkdir(parents=True, exist_ok=True)
nu = Image.open(KHO / 'tai-nguyen/toan-game/nguoi-choi/nu.png').convert('RGBA'); to = Image.new('RGBA', nu.size)
for i, k in enumerate([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 13, 10, 14, 12, 15, 11]):   # xếp theo HinhNguoi.Dang
    to.paste(nu.crop((k % 4 * 384, k // 4 * 320, k % 4 * 384 + 384, k // 4 * 320 + 320)), (i % 4 * 384, i // 4 * 320))
to.save(H / 'hoc-vien-nu.png', optimize=True)
for ma, ten in dict(la='033-Hoc-vien-ban-la', dau='037-Hoc-vien-ban-dau', kinh='041-Hoc-vien-ban-kinh', bim='045-Hoc-vien-ban-bim').items():
    Image.open(KHO / f'tai-nguyen/anh-phong-van-25-12/04-{ten}-dung.png').convert('RGBA').save(H / f'ban-{ma}.png', optimize=True)
Image.open(KHO / 'tai-nguyen/mau-2/toc/bang.png').convert('RGBA').resize((768, 512), Image.LANCZOS).save(H / 'toc.png', optimize=True)
print('xong')
