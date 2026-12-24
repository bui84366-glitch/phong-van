// Kiểm quái và boss. Chạy: node --test game/kiem-thu/quai.test.js
const { test } = require('node:test'), a = require('node:assert');
const Q = require('../luat/quai.js'), M = require('../luat/suc-manh.js'), T = require('../luat/thuat.js');

test('chặng nào cũng có ba quái thường, một tinh anh, một đầu đàn, một quái đêm và boss', () => {
  for (const c of M.CHANG) {
    const q = Q.cuaChang(c.id); a.equal(q.filter(x => x.bac === 'thuong' && !x.dem).length, 3, c.id);
    for (const b of ['tinh-anh', 'dau-dan']) a.equal(q.filter(x => x.bac === b).length, 1, c.id + ' ' + b);
    a.equal(q.filter(x => x.dem).length, 1, c.id + ' đêm'); a.ok(Q.bossCua(c.id).length >= 1, c.id + ' boss');
  }
});
test('quái nào cũng có tên riêng, cách đánh và nguồn', () => {
  const ten = Object.values(Q.QUAI).map(q => q.ten); a.equal(new Set(ten).size, ten.length);
  for (const [id, q] of Object.entries(Q.QUAI)) { a.ok(Q.KIEU[q.kieu], id + ' ' + q.kieu); a.ok(Q.LOAI[q.loai], id); a.ok(!q.he || T.HE[q.he], id); a.ok(q.phim, id); }
});
test('hai chặng liền nhau không lặp lại cùng ba kiểu đánh', () => {
  const k = id => Q.cuaChang(id).filter(x => x.bac === 'thuong' && !x.dem).map(x => x.kieu).sort().join();
  for (let i = 1; i < 22; i++) a.notEqual(k(M.CHANG[i].id), k(M.CHANG[i - 1].id), M.CHANG[i].id);
});
test('boss nào cũng có mánh riêng của phim, có giờ nghỉ vài tiếng như NRO', () => {
  for (const [id, b] of Object.entries(Q.BOSS)) {
    a.ok(Q.MANH[b.manh], id + ' mánh ' + b.manh); a.ok(b.cach.length > 20, id); a.ok(b.nghi[0] >= 1 && b.nghi[1] <= 12 && b.nghi[0] < b.nghi[1], id); a.ok(b.noi.length >= 2, id + ' phải có nhiều chỗ ra để không đoán trước');
  }
});
test('mười người Akatsuki, mỗi người một chiếc nhẫn', () => {
  const d = Object.values(Q.BOSS).filter(b => b.nhan); a.equal(d.length, 10); a.equal(new Set(d.map(b => b.nhan)).size, 10);
});
test('bảy kiếm khách, mỗi người một thanh kiếm', () => {
  const d = Object.values(Q.BOSS).filter(b => b.kiem); a.equal(d.length, 7); a.equal(new Set(d.map(b => b.kiem)).size, 7);
});
test('boss tính cho nhiều người đánh: dai hơn trùm một người, đòn nặng không giết ngay người đủ máu', () => {
  for (const id in Q.BOSS) { const s = Q.sucBoss(id), m = M.chuan(Q.BOSS[id].sm); a.ok(s.hp >= M.quai(Q.BOSS[id].sm, 'trum').hp * 3, id); a.ok(s.nang < m.hp, id); a.ok(s.nang >= m.hp * .3, id); }
});
test('giờ boss ra khó đoán nhưng tính lại vẫn như cũ, để máy chủ và người chơi khớp nhau', () => {
  const x = Q.lichBoss('xa-nhan', 1, 0, 24); a.deepEqual(x, Q.lichBoss('xa-nhan', 1, 0, 24)); a.notDeepEqual(x, Q.lichBoss('xa-nhan', 2, 0, 24));
  const [lo, hi] = Q.BOSS['xa-nhan'].nghi; a.ok(x.length >= Math.floor(24 / hi) - 1 && x.length <= Math.ceil(24 / lo) + 1, x.length + ' lần');
  for (let i = 1; i < x.length; i++) a.ok(x[i].gio - x[i - 1].gio >= lo - 1e-9 && x[i].gio - x[i - 1].gio <= hi + 1e-9);
});
test('cú cuối lấy hết đồ, ai góp đủ sức cũng được tính nhiệm vụ', () => {
  const k = Q.chiaThuong([{ ten: 'A', dau: 900 }, { ten: 'B', dau: 90 }, { ten: 'C', dau: 10 }], 'B');
  a.equal(k.doVe, 'B'); a.deepEqual(k.tinhViec, ['A', 'B']);
});
test('không có đóng góp thì không có đồ hay tiến độ', () => {
  for (const ds of [[], [{ ten: 'A', dau: 0 }, { ten: 'B', dau: 0 }]])
    a.deepEqual(Q.chiaThuong(ds, 'A'), { doVe: null, tinhViec: [] });
});
test('xem từng đoạn khớp lịch nhiều ngày, trùm nghỉ đủ qua nửa đêm', () => {
  for (const [id, b] of Object.entries(Q.BOSS)) for (let khu = 1; khu <= Q.KHU; khu++) {
    const ds = Q.lichBoss(id, khu, 0, 72);
    a.deepEqual(ds, [...Q.lichBoss(id, khu, 0, 24), ...Q.lichBoss(id, khu, 24, 48)]);
    a.deepEqual(Q.lichBoss(id, khu, 23.5, 12), ds.filter(x => x.gio >= 23.5 && x.gio < 35.5));
    for (let i = 1; i < ds.length; i++) {
      const nghi = ds[i].gio - ds[i - 1].gio;
      a.ok(nghi >= b.nghi[0] - 1e-9 && (b.dem || nghi <= b.nghi[1] + 1e-9), id + ' ' + nghi);
    }
  }
  const lan = Q.lichBoss('trom-cuon', 3, 24, 24)[0];
  a.deepEqual(Q.dangRa('trom-cuon', 3, lan.gio), lan);
});

// Phần thêm sau lần soát lại ngày 25/12/2026.
const L = require('../luat/lang.js');
test('trận không hạ được thì không giữ báu vật, vì sẽ chẳng ai lấy nổi', () => {
  for (const [id, b] of Object.entries(Q.BOSS)) if (b.manh === 'cam-cu') a.ok(!b.nhan && !b.kiem && !b.tim, id);
});
test('năm mươi người đánh đều tay thì ai cũng được tính nhiệm vụ', () => {
  const ds = Array.from({ length: 50 }, (_, i) => ({ ten: 'n' + i, dau: 20 })); a.equal(Q.chiaThuong(ds, 'n0').tinhViec.length, 50);
  a.equal(Q.chiaThuong([...ds, { ten: 'dung-xem', dau: 1 }], 'n0').tinhViec.includes('dung-xem'), false);
});
test('càng đông người thì boss càng dai, ai cũng phải đánh ít nhất một trăm đòn', () => {
  for (const id of ['kiem-suong', 'manh-nhat']) { const sd = M.chuan(Q.BOSS[id].sm).sd; for (const n of [8, 20, 40]) a.ok(Q.sucBoss(id, n).hp / sd / n >= 100, id + ' ' + n); a.equal(Q.sucBoss(id, 1).hp, Q.sucBoss(id, 4).hp); }
});
test('mỗi ngày chơi một giờ thì đợi boss trong truyện trung bình không quá ba ngày', () => {
  for (const [id, b] of Object.entries(Q.BOSS)) if (!b.dem) {
    let gap = 0; const N = 400;
    for (let d = 0; d < N; d++) { let co = false; for (let k = 0; k < Q.KHU && !co; k++) for (let p = 0; p <= 60 && !co; p += 10) co = !!Q.dangRa(id, k, d * 24 + 20 + p / 60); if (co) gap++; }
    a.ok(N / gap <= 3, id + ' ' + (N / gap).toFixed(1) + ' ngày');
  }
});
test('boss đêm chỉ ra từ 18 giờ tới 6 giờ và không nằm trong bước truyện bắt buộc', () => {
  const d = Object.entries(Q.BOSS).filter(([, b]) => b.dem); a.ok(d.length >= 5);
  for (const [id, b] of d) { const x = Q.lichBoss(id, 1, 0, 24); a.ok(x.length >= 1, id); for (const l of x) a.ok(l.gio >= 18 || l.gio < 6, id + ' ' + l.gio); a.ok(!Q.bossCua(b.chang).some(y => y.id === id), id); }
});
test('người mạnh hơn boss quá năm lần thì đánh nhẹ đi và không lấy đồ, để boss cho người đúng chặng', () => {
  const sm = Q.BOSS['kiem-suong'].sm; a.equal(Q.quaManh(sm * 4, 'kiem-suong'), false); a.equal(Q.quaManh(sm * 6, 'kiem-suong'), true);
});
test('người anh mắt đỏ đủ sức đấu trước hạn cửa bốn của đường Sharingan', () => { a.ok(Q.BOSS['nguoi-anh'].sm <= 3.9e6); });
test('giờ boss trên máy chủ có chìa bí mật nên không ai tính trước được', () => {
  a.notDeepEqual(Q.lichBoss('bat-tu', 1, 0, 48, 'chia-a'), Q.lichBoss('bat-tu', 1, 0, 48, 'chia-b'));
});
test('chuyến đi đầu tiên của làng nào cũng có boss, vì ba chương đầu đi riêng', () => {
  for (const l in L.LANG) { const b = Q.bossCua('P01', l); a.ok(b.length >= 1 && b.every(x => x.lang.includes(l)), l); }
});
test('quái phim không có thì ghi rõ là thêm vào', () => {
  a.equal(Q.QUAI['lon-rung'].them, true); a.equal(Q.QUAI['anh-em-vuot'].them, false); const t = Object.values(Q.QUAI); a.ok(t.filter(q => q.them).length / t.length < .35);
});
