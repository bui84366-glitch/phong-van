// Kiểm thú triệu hồi và vĩ thú. Chạy: node --test game/kiem-thu/thu.test.js
const { test } = require('node:test'), a = require('node:assert');
const T = require('../luat/thu.js');

test('tám loài, loài nào cũng có quê, bài thử, bốn kỹ năng và nguồn phim', () => {
  a.equal(Object.keys(T.THU).length, 8);
  for (const [id, t] of Object.entries(T.THU)) { a.equal(t.kyNang.length, 4, id); for (const k of ['ten', 'que', 'dauDan', 'thu', 'phim']) a.ok(t[k], id + ' ' + k); }
});
test('tám loài mạnh ngang nhau để ký loài nào cũng không thiệt', () => {
  const d = Object.entries(T.THU).map(([id, t]) => [id, T.diemThu(t)]), tb = d.reduce((x, y) => x + y[1], 0) / 8;
  for (const [id, x] of d) a.ok(Math.abs(x / tb - 1) <= .1, `${id} ${x} so với ${tb}`);
});
test('ký giao ước đúng một loài cả đời, từ chặng P03, phải qua bài thử', () => {
  const S = { sm: 60e3, thuat: {} };
  a.equal(T.ky({ sm: 30e3, thuat: {} }, 'coc', true).ok, false); a.equal(T.ky(S, 'coc', false).ok, false); a.equal(T.ky(S, 'coc', true).ok, true); a.equal(S.thu.loai, 'coc');
  a.equal(T.ky(S, 'ran', true).ok, false); a.equal(S.thu.loai, 'coc'); a.ok(S.thuat['trieu-hoi']);
});
test('thú có sức mạnh riêng, mở thêm kỹ năng khi đủ mốc như đệ tử NRO', () => {
  a.deepEqual([2e3, 300e3, 4e6, 110e6].map(T.soKyNang), [1, 2, 3, 4]);
});
test('bốn chế độ như đệ tử, chỉ khi cùng đánh mới được chia nửa điểm', () => {
  a.deepEqual(Object.keys(T.CHE_DO), ['di-theo', 'che-cho', 'cung-danh', 've-xu']);
  a.equal(T.chiaDiem(100, 'cung-danh'), 50); a.equal(T.chiaDiem(100, 'di-theo'), 10); a.equal(T.chiaDiem(100, 've-xu'), 0);
});
test('thú gục thì hai phút sau gọi lại được, hợp sức một phút rồi nghỉ năm phút', () => {
  const S = { sm: 60e3, thuat: {} }; T.ky(S, 'coc', true); T.guc(S, 100); a.equal(T.goiDuoc(S, 200), false); a.equal(T.goiDuoc(S, 220), true);
  a.equal(T.hopSuc(S, 300), true); a.equal(T.dangHop(S, 359), true); a.equal(T.dangHop(S, 361), false); a.equal(T.hopSuc(S, 400), false); a.equal(T.hopSuc(S, 661), true);
});
test('chín vĩ thú từ một tới chín đuôi, con nào cũng có cách trấn riêng', () => {
  const v = Object.values(T.VI_THU); a.deepEqual(v.map(x => x.duoi), [1, 2, 3, 4, 5, 6, 7, 8, 9]); a.equal(new Set(v.map(x => x.cach)).size, 9);
});
test('người đánh cú cuối mang vĩ thú ba ngày, mỗi con chỉ một người mang', () => {
  const G = {}; a.equal(T.tran(G, 9, 'An', 0).ok, true); a.equal(T.tran(G, 9, 'Bình', 10).ok, false); a.equal(T.aiMang(G, 9, 71), 'An'); a.equal(T.aiMang(G, 9, 73), null); a.equal(T.tran(G, 9, 'Bình', 100).ok, true);
  a.equal(T.tran(G, 8, 'Bình', 101).ok, false, 'một người chỉ mang một con');
});
