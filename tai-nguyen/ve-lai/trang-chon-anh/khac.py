"""Phân loại nốt các ảnh chưa vào vòng 1. Dùng lại hàm vẽ ảnh xem trước của dung.py."""
import json, pathlib, re, sys
sys.argv = ['', 'D:/PhongVan/kho']
RA = pathlib.Path(__file__).parent
exec((RA / 'dung.py').read_text(encoding='utf-8').split('viec, ra, co = ')[0].replace('__file__', repr(str(RA / 'dung.py'))))
con = dict(json.loads(re.search(r'window\.CON=(.*);\n', (RA / 'loai.js').read_text(encoding='utf-8')).group(1)))
hu = json.loads((RA / 'hu.json').read_text(encoding='utf-8')); viec, nhom, dem = [], {}, set()
def them(n, ten, y, anh, *, d=False):
    ds = [x for a in anh for x in ([a] if isinstance(a, tuple) else tim(a))]; dem.update(x[0] if isinstance(x, tuple) else x for x in ds)
    ma = f'k{len(viec):03d}'; viec.append((dong if d else tinh, (ds[0] if d else ds, XEM / (ma + '.webp')))); nhom.setdefault(n, []).append([ten, ma, y])
I = B + 'atlas/loose/icons256/'
for n, y, ds in [
 ('Biểu tượng nút', 'Nút trên màn hình', 'auto Tự đánh|bag Túi đồ|chat Trò chuyện|close Đóng|exitfull Thu nhỏ|fullscreen Toàn màn hình|map Bản đồ|mute Tắt tiếng|sound Bật tiếng|settings Cài đặt|shop Cửa hàng|stats Chỉ số|pin Vị trí|right Đi tiếp|up Nhảy'),
 ('Biểu tượng đồ', 'Túi đồ và cửa hàng', 'coin Tiền|gem Ngọc|reward Quà|potion Bình máu|onigiri Cơm nắm|boots Giày|vest Áo|headband Băng trán|scroll Nhiệm vụ|gate Cổng dịch chuyển|portrait Chân dung Hạ Phong'),
 ('Biểu tượng hệ', 'Dấu hệ và nút thuật', 'fire Hỏa|water Thủy|wind Phong|bolt Lôi|earth Thổ|wood Mộc')]:
    for x in ds.split('|'):
        f, t = x.split(' ', 1); them(n, t, y, [I + f + '.png'])
them('Cảnh', 'Làng trên mây', 'Làng vùng sét', b('01', 4)); them('Cảnh', 'Làng trong đá', 'Làng vùng núi', b('01', 5))
for a, t, y in [(b('05', 33, 34, 36), 'Cọc gỗ', 'Nhảy cọc, bê gỗ'), (b('05', 35), 'Chậu nước', 'Tập giữ lá'), (b('05', 37), 'Bàn viết', 'Thi viết'), (b('05', 38), 'Giá vũ khí', 'Lấy đồ tập'), (b('05', 39), 'Chuông', 'Gọi vào bài chung'), (b('05', 40), 'Rương', 'Mở quà'), (b('05', 46), 'Chiếc lá', 'Bài giữ lá'), (b('05', 48), 'Cuộn giấy', 'Nhận nhiệm vụ')]: them('Đồ ở sân tập', t, y, a)
for a, t, y in [(b('06', 25, 29), 'Cờ gió, cờ lệnh', 'Đánh dấu chỗ đến'), (b('06', 30), 'Chốt cầu', 'Chặng dựng cầu'), (b('06', 31, 32), 'Đèn lồng sáng, tắt', 'Bài giữ đèn'), (b('06', 33, 34), 'Giáp khép, mở', 'Cửa chắn hoặc giáp trùm'), (b('06', 35, 36), 'Trạm sai, trạm đúng', 'Câu đố trên đường'), ([M + 'hanh-trinh-a/bang.png'], 'Hai mươi dấu, nửa đầu truyện', 'Mỗi chặng một dấu trên bản đồ'), ([M + 'hanh-trinh-b/bang.png'], 'Hai mươi dấu, nửa sau truyện', 'Mỗi chặng một dấu trên bản đồ')]: them('Đồ của hành trình', t, y, a)
them('Đồ học thuật', 'Mười hai ấn và bốn thế tay', 'Bài học kết ấn', [M + 'an/bang.png'])
them('Thú', 'Mèo', 'Thú đi theo', [S + 'cat.png']); them('Thú', 'Sói băng', 'Quái rừng tuyết. Vẽ thêm dáng', b('06', 4))
for t, a in [('Bốn đầu tóc', r(5, 8)), ('Bốn áo', r(9, 12)), ('Bốn tay', r(13, 16)), ('Bốn quần', r(17, 20)), ('Bốn giày', r(21, 24))]: them('Mảnh thay đồ', t, 'Ghép lên người, thay được từng món', b('07', *a))
PN = T + 'san-tap/png/'
for t, y, a in [('Bảng tên', '', ['ten']), ('Thanh máu, chakra', '', ['mang', 'mau', 'chakra']), ('Bảng nhiệm vụ', '', ['nhiem-vu']), ('Máu quái, mũi tên chọn', '', ['dich', 'mau-dich', 'muc-tieu']), ('Dấu của mình', 'Phân biệt mình với bóng', ['minh']), ('Cần gạt', '', ['can', 'num']), ('Nút đánh', 'Thường, nhấn, chờ hồi', ['danh-*']), ('Nút nhảy', 'Thường, nhấn, chờ hồi', ['nhay-*']), ('Nút né', 'Thường, nhấn, chờ hồi', ['ne-*']), ('Nút cơm nắm', 'Thường, nhấn, chờ hồi', ['com-*']), ('Nút nói', 'Thường, nhấn, chờ hồi', ['noi-*']), ('Nút túi', 'Thường, nhấn, chờ hồi', ['tui-*']), ('Ô thuật trống', '', ['o-trong'])]: them('Thanh và nút rời', t, y or 'Màn hình chơi', [PN + x + '.png' for x in a])
da = {t for i in LOAI for bn in i[2] for a in bn[2] for t in ([a[0]] if isinstance(a, tuple) else tim(a))}
HE = {'hoa': 'Hỏa', 'phong': 'Phong', 'loi': 'Lôi', 'tho': 'Thổ', 'thuy': 'Thủy'}; NH = {'co-ban': 'Cơ bản', 'di-chuyen': 'Di chuyển', 'the-thuat': 'Thể thuật', 'nhan-cu': 'Nhẫn cụ', 'ao-thuat': 'Ảo thuật', 'y-thuat': 'Y thuật', 'phong-an': 'Phong ấn', 'truyen': 'Dấu thuật'}
DOI = {'Hỏa Độn': 'Hỏa', 'Phong Độn': 'Phong', 'Lôi Độn': 'Lôi', 'Thổ Độn': 'Thổ', 'Thủy Độn': 'Thủy', 'Chakra': 'Cơ bản', 'Học viện': 'Học viện và báo đòn', 'Báo đòn': 'Học viện và báo đòn', 'Hành trình': 'Theo chặng truyện', 'Vật liệu': 'Khiên, giáp, vật chắn', 'Địa hình': 'Khiên, giáp, vật chắn'}
for k, (ten, g, he, toc, nh) in hu.items():
    f = E + k + '.png'
    if f in da: continue
    if g == 'Thuật riêng': n, y = ('Triệu hồi', 'Lúc gọi thú') if 'trieu-hoi' in k else ('Thuật gia tộc', 'Thuật ' + ten) if toc else (HE.get(he) or NH.get(nh) or 'Cầu xoáy các hệ' if 'cau-xoay' not in k else 'Dấu thuật', 'Thuật ' + ten)
    else: n, y = DOI.get(g, g), {'Báo đòn': 'Báo trước để kịp né', 'Trạng thái': 'Hiện trên đầu khi dính'}.get(g, ten)
    them('Hiệu ứng · ' + n, ten.split(' · ')[-1] if 'trieu-hoi' in k else ten, y, [f], d=True)
for f in con['Hiệu ứng khác']:
    if f not in dem and '/sheets/' in f:
        k = pathlib.Path(f).stem; t = {'paper-aqua': 'Giấy ướt', 'paper-dust': 'Giấy vụn', 'paper-flame': 'Giấy cháy', 'paper-storm': 'Giấy nhăn', 'paper-wind': 'Giấy đứt', 'shadow': 'Quầng bóng', 'slash': 'Vệt chém'}.get(k, k)
        them('Hiệu ứng · Học viện và báo đòn' if 'paper' in k else 'Hiệu ứng · Thể thuật', t, 'Thử hệ chakra' if 'paper' in k else 'Đòn đánh', [f], d=True)
D = T + 'toan-game/dan/'
def hg(f):
    w, c = Image.open(KHO / f).size; n = round(c / (w / 4)); return o(f, 4, n, *[i * 4 for i in range(n)])
def lai(t, y, anh): them('_ve', t, y, anh)
lai('Mười tám huy hiệu gia tộc', 'Vẽ lại sắc nét', [D + 'huy-hieu.png']); lai('Thầy các làng', 'Cả bộ', hg(D + 'thay.png')); lai('Thầy cấp cao', 'Cả bộ', hg(D + 'thay-cao.png')); lai('Địch là người', 'Cả bộ', hg(D + 'dich.png'))
w, c = Image.open(KHO / (D + 'nghe.png')).size; h = round(c / (w / 4)); lai('Người làm nghề', 'Cả bộ', o(D + 'nghe.png', 4, h, *[i * 4 for i in range(h)]))
lai('Băng trán nam, nữ', 'Theo mặt Hạ Phong bạn chọn', [T + 'toan-game/nguoi-choi/bang-nam.png', T + 'toan-game/nguoi-choi/bang-nu.png'])
anh = [[pathlib.Path(f).stem, 'kho/' + f] for f in con['Ảnh chụp màn hình và bảng xem']]
dem.update(con['Ảnh chụp màn hình và bảng xem'])
lap = [f for k in con for f in con[k] if f not in dem and f not in da]
with ThreadPoolExecutor(8) as ex: list(ex.map(lambda v: v[0](*v[1]), viec))
ve = nhom.pop('_ve')
(RA / 'khac.js').write_text('window.KHAC=' + json.dumps(list(nhom.items()), ensure_ascii=False) + ';window.VETHEM=' + json.dumps(ve, ensure_ascii=False) + ';', encoding='utf-8')
print(sum(map(len, nhom.values())), 'mục', {k: len(v) for k, v in nhom.items()}); print('coi là bản lặp', len(lap), [f for f in lap if '/frames/' not in f and '/icons32/' not in f and '/atlas/' not in f])
