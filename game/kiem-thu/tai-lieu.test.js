// Bảng trong tài liệu phải khớp với luật. Lệch thì chạy: node game/kiem-thu/bang.js
const { test } = require('node:test'), a = require('node:assert'), fs = require('node:fs'), path = require('node:path');
const B = require('./bang.js'), Q = require('../luat/quai.js');

test('bảng trong tài liệu khớp với luật', () => {
  for (const [ten, { tep, lam }] of Object.entries(B.BANG)) {
    const chu = fs.readFileSync(path.join(__dirname, '..', tep), 'utf8').replace(/\r/g, '');
    a.equal(B.lay(chu, ten), lam(), tep + ': bảng ' + ten + ' đã cũ, chạy node game/kiem-thu/bang.js');
  }
});
test('bảng chặng có đủ mọi quái và mọi trùm', () => {
  const t = B.BANG.chang.lam(); for (const x of [...Object.values(Q.QUAI), ...Object.values(Q.BOSS)]) a.ok(t.includes(x.ten), x.ten);
});
