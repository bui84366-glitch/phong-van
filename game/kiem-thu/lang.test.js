// Kiểm năm làng và mười tám gia tộc. Chạy: node --test game/kiem-thu/lang.test.js
const { test } = require('node:test'), a = require('node:assert');
const L = require('../luat/lang.js');

test('năm làng tên như phim, mỗi làng có danh hiệu người đứng đầu', () => {
  a.deepEqual(Object.values(L.LANG).map(x => x.ten), ['Làng Lá', 'Làng Cát', 'Làng Sương Mù', 'Làng Mây', 'Làng Đá']);
  a.deepEqual(Object.values(L.LANG).map(x => x.dung), ['Hokage', 'Kazekage', 'Mizukage', 'Raikage', 'Tsuchikage']);
});
test('Làng Lá có sáu gia tộc như phim, bốn làng kia mỗi làng ba', () => {
  a.deepEqual(L.tocCua('la').map(t => t.ten), ['Hyūga', 'Nara', 'Akimichi', 'Inuzuka', 'Yamanaka', 'Aburame']);
  for (const l of ['cat', 'suong', 'may', 'da']) a.equal(L.tocCua(l).length, 3, l);
  a.equal(Object.keys(L.TOC).length, 18);
});
test('gia tộc nào cũng có cái lợi, cái giá, dấu nhận ra, ba thuật và nguồn trong phim', () => {
  for (const [id, t] of Object.entries(L.TOC)) {
    a.ok(L.LANG[t.lang], id); a.ok(['huyet-ke', 'bi-thuat', 'ky-nang'].includes(t.loai), id);
    a.ok(L.VAI[t.vai], id + ' vai ' + t.vai); a.equal(t.thuat.length, 3, id);
    for (const k of ['ten', 'mota', 'dau', 'loi', 'gia', 'phim']) a.ok(t[k] && t[k].length > 3, id + ' thiếu ' + k);
  }
});
test('làng nào cũng có người đánh gần, người đánh xa hoặc giữ chân', () => {
  for (const l in L.LANG) { const v = L.tocCua(l).map(t => t.vai); a.ok(v.some(x => ['danh-gan', 'chiu-don'].includes(x)), l); a.ok(v.some(x => ['danh-xa', 'giu-chan'].includes(x)), l); }
});
test('cái lợi của mọi gia tộc ngang nhau, quy ra điểm lệch không quá một phần năm', () => {
  const d = Object.entries(L.TOC).map(([id, t]) => [id, L.diemLoi(t)]), tb = d.reduce((x, y) => x + y[1], 0) / d.length;
  for (const [id, x] of d) a.ok(Math.abs(x / tb - 1) <= .2, `${id} ${x} so với ${tb.toFixed(1)}`);
});
test('Uchiha không chọn được lúc tạo nhân vật vì đã bị diệt tộc', () => {
  a.ok(!L.TOC.uchiha); a.ok(L.TOC_TRUYEN.uchiha.vi.length > 10);
});
test('không để gia tộc nói trước hệ chakra', () => {
  for (const t of Object.values(L.TOC)) a.equal(t.he, undefined);
});
