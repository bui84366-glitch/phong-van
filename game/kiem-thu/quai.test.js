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
