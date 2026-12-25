"""Gom ảnh trong kho thành từng loại, vẽ ảnh xem trước và ghi loai.js. Chỉ đọc kho, không sửa hay xoá ảnh nào."""
import fnmatch, json, pathlib, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
KHO = pathlib.Path(sys.argv[1]); RA = pathlib.Path(__file__).parent; XEM = RA / 'xem'
TAT = [f for f in subprocess.run(['git', '-C', str(KHO), 'ls-files', '-z'], capture_output=True).stdout.decode().split('\0')
       if f.lower().endswith(('.png', '.jpg', '.gif', '.svg'))]
T, B, A, M = 'tai-nguyen/', 'bo-tai-nguyen/', 'tai-nguyen/anh-phong-van-25-12/', 'tai-nguyen/mau-2/'
S, H, E = B + 'hinh/sprites/', B + 'hieu-ung/sheets/', T + 'hieu-ung/sheets/'
SC, G, P = B + 'hinh/scenes/', T + 'bang-goc/', T + 'san-tap/phan-than/'
def o(tep, cot, hang, *so): return [(tep, cot, hang, s) for s in so]
def b(ma, *so): return [f'{A}{ma}-{s:03d}-*' for s in so]
def r(a, z): return range(a, z + 1)
DD, GY = 'Đang có trong bản trưa', 'Claude gợi ý'
# (nhóm lớn, tên loại, [(tên bản, ghi chú, danh sách ảnh)])
LOAI = [
('Nhân vật', 'Hạ Phong · nhân vật chính', [
 ('Bộ trưa nay, theo mẫu 2', GY, [M + x + '.png' for x in 'dung chay-a dam da nem nhay ket-an'.split()] + [M + 'ha-phong/bang.png']),
 ('Bộ học viên 16 dáng', '', [T + f'nhan-vat/hoc-vien/{x}.png' for x in 'dung chay-a dam da nem nhay ket-an viet-bai'.split()]),
 ('Bộ nét mịn', '', [S + x + '.png' for x in 'idle run-a run-b jump strike seal down'.split()]),
 ('Bộ nét mịn 16 dáng', '', [B + 'atlas/src/art/trainee.png']),
 ('Kiểu tranh phẳng', '', b('06', 7)),
 ('Bản chơi thử đầu tiên', '', o('ban-thu/assets/hero.png', 4, 3, 0, 1, 2, 3, 4, 5)),
 ('Kiểu nét đậm, băng cam', 'Từ Trạm Gió', [T + 'tram-gio-23-12/nhan-vat.png', T + 'tram-gio-23-12/ghep-thu-nam.png'])]),
('Nhân vật', 'Nhân vật nữ', [
 ('Nữ 16 dáng', GY, [T + 'toan-game/nguoi-choi/nu.png']), ('Nữ kiếm khách tóc tím', '', b('06', 1)), ('Nữ tranh phẳng', '', b('06', 8))]),
('Nhân vật', 'Thầy Bạch Mộc', [
 ('Bộ trưa nay, áo xanh ngọc', GY, [M + 'thay.png', M + 'bach-moc/bang.png']), ('Bộ 8 dáng, áo xanh sẫm', '', b('04', *r(17, 24))),
 ('Bảng gốc 8 dáng', '', o(G + 'hai-thay.png', 4, 4, *range(8))), ('Nét mịn', '', [S + 'teacher.png']), ('Chỉ tay', '', b('06', 16)), ('Tranh phẳng', '', b('06', 9))]),
('Nhân vật', 'Thầy tóc bạc, khăn xanh', [('Bộ 8 dáng', GY, b('04', *r(25, 32))), ('Bảng gốc 8 dáng', '', o(G + 'hai-thay.png', 4, 4, *range(8, 16)))]),
('Nhân vật', 'Bạn cùng lớp', [
 ('Bốn bạn, 20 dáng', GY, b('04', *r(33, 52))), ('Bảng gốc 16 dáng', '', [G + 'ban-cung-lop.png']), ('Hai bạn cầm cờ, cầm đèn', '', b('06', 13, 14, 15, 17, 18)),
 ('Bốn bạn tranh phẳng', '', [T + 'gemini-24-12/nhan-vat-bon-ban.png']), ('Bộ nhỏ toàn game', '', o(T + 'toan-game/dan/ban.png', 4, 12, *range(0, 48, 4)))]),
('Nhân vật', 'Dân làng', [('Mười sáu người làng', GY, [G + 'dan-lang.png']), ('Cô bán quả', '', [S + 'vendor.png']), ('Người làng cỡ nhỏ', '', [T + 'toan-game/dan/truong-lang.png', T + 'toan-game/dan/giup-do.png'])]),
('Nhân vật', 'Nhân vật gia tộc', [
 ('Bảng bốn gia tộc', GY, [G + 'gia-toc-1.png']), ('Cô gái lồng đèn, báo bóng', '', [T + 'chatgpt-24-12/moon-lantern-girl-and-shadow-tiger.png']),
 ('Gậy tre lồng đèn', '', [T + 'chatgpt-24-12/bamboo-staff-moon-lantern-sprites.png']), ('Cậu bé và chim hạc', '', [T + 'chatgpt-24-12/four-pixel-poses-boy-and-crane.png'])]),
('Nhân vật', 'Mảnh ghép tóc, áo, giày', [
 ('Bộ trưa nay: sáu kiểu tóc, sáu áo', GY, [M + 'toc/bang.png', M + 'than/bang.png']), ('Bộ bốn đầu, bốn áo', '', [A + '07-001-*']),
 ('Tóc và phụ kiện nhỏ', '', [T + 'toan-game/dan/dau-toc.png', T + 'toan-game/nguoi-choi/phu-kien.png']), ('Mảnh nét đậm', 'Từ Trạm Gió', [T + 'tram-gio-23-12/bo-phan-nam.png', T + 'tram-gio-23-12/bo-phan-nu.png'])]),
('Quái và trùm', 'Mộc nhân', [
 ('Bản trưa nay, theo mẫu 2', GY, [M + 'moc.png']), ('Bốn dáng: đứng, lắc, vỡ', '', b('05', *r(25, 28))), ('Mộc nhân xoay', '', b('05', *r(41, 44))),
 ('Nét mịn', '', [S + 'dummy.png']), ('Nét mịn, nơ sau', '', b('06', 28)), ('Bảng gốc', '', o(G + 'do-tap.png', 4, 4, 0, 1, 2, 3))]),
('Quái và trùm', 'Cáo', [
 ('Bốn dáng, lông cam sẫm', GY, b('05', *r(13, 16))), ('Bảng gốc, đuôi lửa', DD, o(G + 'bon-ke-dich.png', 4, 4, 0, 1, 2, 3)), ('Nét mịn, ngồi', '', [S + 'fox.png']), ('Quàng khăn đỏ', '', b('06', 2))]),
('Quái và trùm', 'Lợn rừng', [('Lợn nâu bốn dáng', GY, b('05', *r(9, 12))), ('Lợn nanh tím bốn dáng', '', b('05', *r(17, 20))), ('Lợn đeo khuyên', '', b('06', 3))]),
('Quái và trùm', 'Kẻ xấu che mặt, áo choàng', [
 ('Trùm mũ tím bốn dáng', DD, o(G + 'bon-ke-dich.png', 4, 4, 4, 5, 6, 7)), ('Trùm mũ nét mịn', '', [S + 'rogue.png']), ('Hắc Vân tám dáng', GY, b('05', *r(1, 8))),
 ('Áo choàng lửa tím', '', b('06', 6)), ('Mặt nạ côn trùng', '', b('06', 10, 11, 12)), ('Mặt nạ cú', '', b('06', 22, 23, 24))]),
('Quái và trùm', 'Trùm to mặc giáp', [
 ('Quỷ giáp đỏ bốn dáng', '', o(G + 'bon-ke-dich.png', 4, 4, 8, 9, 10, 11)), ('Quỷ nét mịn', '', [S + 'oni.png']), ('Giáp đá có lõi sáng', GY, b('06', 19, 20, 21))]),
('Quái và trùm', 'Quái bay', [
 ('Ma trơi bốn dáng', '', o(G + 'bon-ke-dich.png', 4, 4, 12, 13, 14, 15)), ('Ma trơi nét mịn', '', [S + 'wisp.png']), ('Dơi đêm bốn dáng', GY, b('05', *r(21, 24))), ('Quạ lửa tím', '', b('06', 5))]),
('Quái và trùm', 'Thú triệu hồi', [('Tám con, đi và đánh', GY, [M + 'trieu-hoi/bang.png']), ('Tám con, đỡ và trúng đòn', '', [M + 'bao-ve/bang.png']), ('Tám con, chỉ đứng', '', [T + 'san-tap/thu/thu.png'])]),
('Cảnh nền', 'Sân học viện', [
 ('Sân đang dùng', GY, [SC + 'academy.png']), ('Sân nhìn ngang có cầu', '', [T + 'canh/san-hoc-vien.png']), ('Sân buổi lễ', '', [T + 'canh/san-le.png']), ('Sân gió', '', b('01', 1)),
 ('Sân nhiều bậc', '', b('02', 5)), ('Sân tập trên núi', '', [T + 'gemini-24-12/canh-san-tap-nui.png'])]),
('Cảnh nền', 'Phòng học', [('Phòng tường đỏ', GY, [T + 'canh/phong-hoc.png']), ('Phòng gỗ sáng', '', [T + 'gemini-24-12/canh-lop-hoc.png']), ('Phòng tường đỏ, sàn vàng', '', [T + 'chatgpt-24-12/phong-van-academy-golden-walkway.png'])]),
('Cảnh nền', 'Làng', [
 ('Làng hoa anh đào, nét mới', GY, [SC + 'village.png']), ('Làng bản đầu', '', ['ban-thu/assets/village.png']), ('Làng cổng đỏ', '', [T + 'thu-nghiem/lang-hoa-anh-dao.png']), ('Làng trên cây', 'Từ Trạm Gió', [T + 'tram-gio-23-12/canh-lang.png'])]),
('Cảnh nền', 'Rừng và thác', [
 ('Rừng tre, thác nước', GY, [SC + 'forest.png']), ('Sân tập ven sông', '', [T + 'canh/san-tap-song.png']), ('Rừng nhiều bậc', '', [T + 'gemini-24-12/canh-rung-nhieu-bac.png']),
 ('Sân tập trong rừng', '', [T + 'gemini-24-12/canh-san-tap-rung.png']), ('Rừng tre có người', '', [T + 'thu-nghiem/ho-tong-rung-truc.png']), ('Rừng tre bản đầu', '', o('ban-thu/assets/land.png', 1, 2, 0))]),
('Cảnh nền', 'Cảnh đêm', [
 ('Cổng đỏ, trăng vàng', GY, [SC + 'moon.png']), ('Rừng đêm xanh', '', b('02', 6)), ('Thành trăng đỏ', '', b('01', 6)), ('Đêm bản đầu', '', o('ban-thu/assets/moon.png', 1, 2, 0)), ('Trăng đỏ bản đầu', '', o('ban-thu/assets/moon.png', 1, 2, 1))]),
('Cảnh nền', 'Làng sa mạc', [('Làng có đường đá', GY, b('01', 2)), ('Làng cối xay', '', [T + 'canh/lang-sa-mac.png']), ('Hẻm bão cát', '', [M + 'ban-do/hem-bao-cat.png'])]),
('Cảnh nền', 'Vùng nước và sương', [('Bến dựng cầu', GY, [M + 'ban-do/cau-suong.png']), ('Làng trong sương', '', b('01', 3)), ('Thành phố mưa', '', [T + 'canh/thanh-pho-mua.png'])]),
('Đồ vật và nút', 'Nút và khung trên màn hình', [
 ('Sân học viện B18', 'Đã duyệt', ['game/anh-mau/san-nam-nguoi-b18.png'])]),
('Đồ vật và nút', 'Biểu tượng thuật và đồ', [
 ('Mười sáu biểu tượng nét mịn', GY, [B + f'hinh/icons/{x}.png' for x in 'clone fire dash secret kunai star sword scroll'.split()]),
 ('Biểu tượng của 128 thuật', '', [T + 'toan-game/bieu-tuong/thuat.png']), ('Nút thuật viền xanh', '', [T + f'san-tap/png/{x}-thuong.png' for x in 'phan-than phan-than-bong the-than bien-than phi-tieu la hop-kich doi-cho'.split()]),
 ('Bộ thêm: ngọc, giày, sóng', '', [B + 'atlas/src/art/items.png'])]),
('Đồ vật và nút', 'Bia tập', [('Bốn bia', GY, b('05', *r(29, 32))), ('Bia nét mịn', '', b('06', 26, 27)), ('Bia đổ', '', b('05', 47)), ('Bảng gốc', '', o(G + 'do-tap.png', 4, 4, 4, 5, 6, 7))]),
('Đồ vật và nút', 'Kunai và phi tiêu', [('Biểu tượng nét mịn', GY, [B + 'hinh/icons/kunai.png', B + 'hinh/icons/star.png']), ('Kunai nhỏ', '', b('05', 45)), ('Phi tiêu nhỏ', DD, [T + 'nhan-vat/hoc-vien/phi-tieu.png'])]),
('Đồ vật và nút', 'Giấy thử hệ và đồ học viện', [
 ('Bảng 16 món', GY, [G + 'bieu-tuong-hoc-vien.png']), ('Bảng 9 món', '', [T + 'gemini-24-12/giay-thu-phi-tieu-bang-vai.png']), ('Giấy hệ Thủy và nhóm bạn', '', [T + 'ban-sua/giay-thuy-va-nhom-tap.png'])]),
]
for ten, ds in [
 ('Hiện phân thân', [('Khói trắng', GY, P + 'hien-bong'), ('Bóng xanh', '', P + 'hien-ao'), ('Vệt xanh', DD, E + 'phan-than'), ('Vệt tím', '', H + 'clone'), ('Bóng người', '', E + 'r-phan-than-bong')]),
 ('Tan trong khói', [('Vòng khói', GY, P + 'tan-bong'), ('Khói gục', DD, E + 'khoi-guc'), ('Vòng xanh nhạt', '', P + 'tan-ao')]),
 ('Thế thân, đổi chỗ', [('Khói và khúc gỗ', DD, E + 'the-than'), ('Khúc gỗ nét mịn', GY, H + 'substitute'), ('Hai mũi tên xoay', '', P + 'doi-cho')]),
 ('Biến thân', [('Khói biến thân', DD, E + 'bien-than'), ('Khói nét mịn', GY, H + 'transform')]),
 ('Cầu lửa', [('Cầu lửa nét mịn', GY, H + 'fire'), ('Hỏa cầu', DD, E + 'hoa-cau'), ('Cầu lửa thuật', '', E + 'r-cau-lua')]),
 ('Lao tới', [('Vệt cam', GY, P + 'lao'), ('Vệt lao', DD, E + 'vet-lao'), ('Gió xanh', '', H + 'dash')]),
 ('Trúng đòn', [('Tia đấm', DD, E + 'dam'), ('Tia đá', DD, E + 'da'), ('Va đập', DD, E + 'va-dap'), ('Nổ cam', GY, P + 'cham-cuoi'), ('Nổ nét mịn', '', H + 'burst'), ('Đốm sáng', '', H + 'hit')]),
 ('Hồi máu', [('Dấu cộng xanh', DD, E + 'hoi'), ('Vòng xanh nét mịn', GY, H + 'heal')]),
 ('Tụ chakra', [('Vòng xanh', GY, H + 'charge'), ('Kết ấn', DD, E + 'ket-an'), ('Tụ tay', DD, E + 'tu-tay'), ('Toả quanh thân', DD, E + 'toa-than')]),
 ('Phi tiêu và kunai bay', [('Kunai nét mịn', GY, H + 'kunai'), ('Phi tiêu nét mịn', GY, H + 'star'), ('Kunai', '', E + 'r-kunai'), ('Phi tiêu', '', E + 'r-phi-tieu')]),
 ('Nước', [('Sóng nét mịn', GY, H + 'water'), ('Thủy cầu', '', E + 'thuy-cau'), ('Sóng dài', '', E + 'thuy-duong'), ('Vùng nước', '', E + 'thuy-vung')]),
 ('Gió', [('Gió nét mịn', GY, H + 'wind'), ('Phong cầu', '', E + 'phong-cau'), ('Gió dài', '', E + 'phong-duong'), ('Vùng gió', '', E + 'phong-vung')]),
 ('Đất', [('Đất nét mịn', GY, H + 'earth'), ('Thổ cầu', '', E + 'tho-cau'), ('Đất dài', '', E + 'tho-duong'), ('Vùng đất', '', E + 'tho-vung')]),
 ('Sét', [('Sét nét mịn', GY, H + 'bolt'), ('Lôi cầu', '', E + 'loi-cau'), ('Sét dài', '', E + 'loi-duong'), ('Vùng sét', '', E + 'loi-vung')])]:
    LOAI.append(('Hiệu ứng', ten, [(t, n, [f + '.png']) for t, n, f in ds]))

THAY = json.loads((RA / 'mau-da-chot.json').read_text(encoding='utf-8'))
XEM.mkdir(exist_ok=True)
def tim(m):
    cu = fnmatch.filter(THAY, m)
    if cu:
        return sorted({f for key in cu for f in THAY[key]} | set(fnmatch.filter(TAT, m)))
    k = fnmatch.filter(TAT, m)
    assert k, 'không thấy ' + m
    return k
def mo(x):
    if isinstance(x, tuple):
        tep, cot, hang, i = x
        h = Image.open(KHO / tep).convert('RGBA'); w, c = h.width / cot, h.height / hang
        return h.crop((round(i % cot * w), round(i // cot * c), round((i % cot + 1) * w), round((i // cot + 1) * c)))
    return Image.open(KHO / x).convert('RGBA')
def gon(h):
    k = h.getchannel('A').point(lambda a: 255 * (a > 24)).getbbox()
    return h.crop(k) if k else h
def dong(tep, ra):
    h = Image.open(KHO / tep).convert('RGBA'); w, c = h.width // 4, h.height // 3
    ds = []
    for i in range(12):
        n = Image.new('RGBA', (256, 256), (74, 104, 134, 255)); k = h.crop((i % 4 * w, i // 4 * c, (i % 4 + 1) * w, (i // 4 + 1) * c)).resize((256, 256), Image.LANCZOS)
        n.alpha_composite(k); ds.append(n.convert('RGB'))
    ds[0].save(ra, save_all=True, append_images=ds[1:], duration=80, loop=0, quality=80)
def tinh(ds, ra):
    hs = [gon(mo(x)) for x in ds]
    if len(hs) == 1:
        h = hs[0]; k = min(900 / h.width, 600 / h.height, 3); h.resize((max(1, round(h.width * k)), max(1, round(h.height * k))), Image.LANCZOS).save(ra, quality=88); return
    cao = 190; hs = [h.resize((max(1, round(h.width * min(cao / h.height, 400 / h.width))), max(1, round(h.height * min(cao / h.height, 400 / h.width)))), Image.LANCZOS) for h in hs]
    rong = 900 if len(hs) > 4 else 760; dong_, x = [[]], 0
    for h in hs:
        if x + h.width > rong and dong_[-1]: dong_.append([]); x = 0
        dong_[-1].append(h); x += h.width + 14
    w = max(sum(h.width + 14 for h in d) for d in dong_); im = Image.new('RGBA', (w, len(dong_) * (cao + 12)))
    for j, d in enumerate(dong_):
        x = (w - sum(h.width + 14 for h in d)) // 2 + 7
        for h in d: im.paste(h, (x, j * (cao + 12) + cao - h.height), h); x += h.width + 14
    im.save(ra, quality=88)
viec, ra, co = [], [], set()
for i, (nhom, ten, ban) in enumerate(LOAI, 1):
    ds = []
    for j, (tb, ghi, anh) in enumerate(ban, 1):
        that = [y for x in anh for y in ([x] if isinstance(x, tuple) else tim(x))]
        tep = sorted({x[0] if isinstance(x, tuple) else x for x in that}); assert all(t in TAT for t in tep), tep
        co.update(tep); xem = XEM / f'{i:02d}-{j}.webp'
        viec.append((dong, (that[0], xem)) if nhom == 'Hiệu ứng' else (tinh, (that, xem)))
        ds.append({'ten': tb, 'ghi': ghi, 'tep': tep, 'xem': '../../../' + tep[0] if tep == ['game/anh-mau/san-nam-nguoi-b18.png'] else f'xem/{xem.name}'})
    ra.append({'nhom': nhom, 'ten': ten, 'ban': ds})
def phan(f):
    if '/hieu-ung/frames/' in f: return 'Khung lẻ của hiệu ứng (đã có trong bảng ghép)'
    if '/icons32/' in f or '/atlas/' in f or 'Bang-ghep' in f or 'Bang-goc' in f or 'atlas-trang-bi' in f: return 'Bản thu nhỏ và bản đóng gói của ảnh khác'
    if 'anh-chup' in f or 'Man-hinh' in f or 'to-xem-nhanh' in f or f in (B + 'Hoc-vien.png', B + 'Phong-Van.gif', B + 'XEM-NHANH.png') or 'ban-sua' in f or 'anh-mau' in f or 'anh-dung-lai' in f or f.endswith(('phan-than.gif', 'so-dang.png')): return 'Ảnh chụp màn hình và bảng xem'
    if '/doi-thu/' in f: return 'Quái và trùm từng chặng'
    if '/hieu-ung/' in f: return 'Hiệu ứng khác'
    if '/toan-game/dan' in f or 'chatgpt-24-12' in f or 'thu-nghiem' in f or G in f or 'nguoi-choi' in f: return 'Bảng nhân vật khác'
    if 'san-tap/png' in f: return 'Nút và thanh lẻ'
    return 'Đồ vật, dáng và cảnh khác'
con = {}
for f in TAT:
    if f not in co: con.setdefault(phan(f), []).append(f)
uu = ['Quái và trùm từng chặng', 'Bảng nhân vật khác', 'Đồ vật, dáng và cảnh khác', 'Nút và thanh lẻ', 'Hiệu ứng khác', 'Ảnh chụp màn hình và bảng xem', 'Bản thu nhỏ và bản đóng gói của ảnh khác', 'Khung lẻ của hiệu ứng (đã có trong bảng ghép)']
assert set(con) <= set(uu), set(con) - set(uu)
TO = {}
for f in con.get('Quái và trùm từng chặng', []):
    w, c = Image.open(KHO / f).size; cot = 4 if '/quai-' in f else 8; hang = round(c / (w / cot))
    ra_ = XEM / (pathlib.Path(f).stem + '.webp'); TO[f] = f'xem/{ra_.name}'
    viec.append((tinh, (o(f, cot, hang, *[h * cot + k for h in range(hang) for k in ((0, 2) if cot == 4 else (0, 5))]), ra_)))
with ThreadPoolExecutor(8) as ex: list(ex.map(lambda v: v[0](*v[1]), viec))
(RA / 'loai.js').write_text('window.LOAI=' + json.dumps(ra, ensure_ascii=False) + ';\nwindow.CON=' + json.dumps([[k, con[k]] for k in uu if k in con], ensure_ascii=False) + ';\nwindow.TO=' + json.dumps(TO) + ';\n', encoding='utf-8')
print(len(TAT), 'ảnh |', len(LOAI), 'loại |', sum(len(x['ban']) for x in ra), 'bản, dùng', len(co), 'tệp | còn lại', {k: len(v) for k, v in con.items()})
