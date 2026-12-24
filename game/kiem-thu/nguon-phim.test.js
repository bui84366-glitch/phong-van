// Kiểm nguồn phim: số tập phải có thật, ghi từ nhỏ tới lớn. Đúng nội dung tập thì phải đối chiếu bảng tóm tắt bằng mắt.
const { test } = require('node:test'), a = require('node:assert');
const L = require('../luat/lang.js'), Q = require('../luat/quai.js'), T = require('../luat/thu.js'), H = require('../luat/hang.js');
const TAP = { N: 220, S: 500 };
function doc(phim) {
  return phim.split(',').map(p => p.trim()).map(p => {
    const m = /^([NS])(\d+)(?:–(\d+))?$/.exec(p); a.ok(m, 'viết sai kiểu: ' + p);
    const tu = +m[2], den = +(m[3] || m[2]); a.ok(tu >= 1 && den <= TAP[m[1]] && tu <= den, 'không có tập ' + p); return [m[1], tu, den];
  });
}
const BANG = { quái: Q.QUAI, boss: Q.BOSS, 'gia tộc': L.TOC, thú: T.THU, 'vĩ thú': T.VI_THU, 'biến hình': H.BIEN_HINH, 'cứu người': H.CUU };
for (const [ten, bang] of Object.entries(BANG)) test('nguồn phim của ' + ten + ' ghi đúng số tập', () => {
  for (const [id, x] of Object.entries(bang)) { a.ok(x.phim, id + ' thiếu nguồn'); doc(x.phim); }
});
test('hai quái không trùng tên và trùng cả kiểu đánh trong cùng một chặng', () => {
  const co = new Set(); for (const [id, q] of Object.entries(Q.QUAI)) { const k = q.chang + '|' + q.ten; a.ok(!co.has(k), id); co.add(k); }
});
