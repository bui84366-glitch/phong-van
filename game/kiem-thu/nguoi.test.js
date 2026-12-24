// Kiểm nhân vật: vai như phim nhưng tên riêng, làng nào cũng đủ người để chơi.
const { test } = require('node:test'), a = require('node:assert');
const N = require('../luat/nguoi.js'), L = require('../luat/lang.js');
const ds = Object.entries(N.NGUOI);

test('ai cũng có tên riêng, vai, tập phim, và không ai trùng tên ai', () => {
  a.ok(ds.length >= 50); a.equal(new Set(ds.map(([, n]) => n.ten)).size, ds.length);
  for (const [id, n] of ds) a.ok(n.ten && n.vai && /^[NS]\d+$/.test(n.phim) && (L.LANG[n.o] || N.NOI_KHAC[n.o]), id);
});
test('tên người là tên riêng, không lấy tên trong phim', () => {
  const phim = /naruto|sasuke|sakura|kakashi|itachi|jiraiya|tsunade|orochimaru|kabuto|gaara|temari|kankur|shikamaru|asuma|neji|hinata|kiba|shino|choji|iruka|mizuki|konohamaru|zabuza|haku|minato|hiruzen|konan|nagato|obito|madara|kisame|sasori|deidara|hidan|kakuzu|danz|yamato|teuchi|chiyo/i;
  for (const [id, n] of ds) a.ok(!phim.test(n.ten + ' ' + id), id);
});
test('làng nào cũng có hai thầy, một trưởng làng, một người dạy thuật cao và đủ sáu nghề trong làng', () => {
  for (const l in L.LANG) {
    const o = N.trongLang(l), vai = v => o.filter(n => n.nhom === v).length;
    a.ok(vai('thay') >= 2, l + ' thầy'); a.equal(vai('truong-lang'), 1, l + ' trưởng làng'); a.ok(vai('thay-cao') >= 1, l + ' thầy cao');
    for (const g of Object.keys(N.NGHE)) a.ok(o.some(n => n.nghe === g), l + ' thiếu ' + N.NGHE[g].ten);
  }
});
test('hai thầy của mỗi làng khớp với tên ghi trong dữ liệu làng', () => {
  for (const [l, x] of Object.entries(L.LANG)) a.deepEqual(N.trongLang(l).filter(n => n.nhom === 'thay').map(n => n.ten).sort(), [...x.thay].sort());
});
test('lớp học nào cũng có bốn bạn cùng lứa và hai người bạn của truyện', () => {
  for (const l in L.LANG) a.equal(N.banCungLop(l).length, 4, l);
  a.ok(N.NGUOI['nhat-minh'].nhom === 'ban' && N.NGUOI['lanh-phong'].nhom === 'ban');
});
