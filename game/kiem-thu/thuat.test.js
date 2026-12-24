// Kiểm bộ thuật. Chạy: node --test game/kiem-thu/thuat.test.js
const { test } = require('node:test'), a = require('node:assert');
const T = require('../luat/thuat.js'), L = require('../luat/lang.js'), M = require('../luat/suc-manh.js');
const ds = Object.entries(T.THUAT);

test('có ít nhất 120 thuật, tên tiếng Việt không trùng nhau', () => {
  a.ok(ds.length >= 120, 'đang là ' + ds.length);
  a.equal(new Set(ds.map(([, t]) => t.ten)).size, ds.length);
});
test('thuật nào cũng có nhóm, kiểu, chặng mở, giá và nguồn trong phim', () => {
  for (const [id, t] of ds) {
    a.ok(T.NHOM[t.nhom], id); a.ok(T.KIEU[t.kieu], id + ' kiểu ' + t.kieu); a.ok(M.CHANG.some(c => c.id === t.mo), id + ' chặng ' + t.mo);
    a.ok(/^[NS]\d+/.test(t.phim), id + ' phim ' + t.phim); a.ok(!t.hieu || T.HIEU[t.hieu], id + ' hiệu ' + t.hieu);
    for (const x of t.an) a.ok(T.AN[x], id + ' ấn ' + x);
  }
});
test('ba thuật thi tốt nghiệp dùng đúng ấn như phim', () => {
  const an = id => T.THUAT[id].an.map(x => T.AN[x]).join(' ');
  a.equal(an('phan-than'), 'Mùi Tỵ Dần'); a.equal(an('bien-than'), 'Tuất Hợi Mùi'); a.equal(an('the-than'), 'Dần Hợi Sửu Tuất Tỵ'); a.equal(an('trieu-hoi'), 'Hợi Tuất Dậu Thân Mùi');
});
test('học viên chỉ học thuật bậc E', () => {
  for (const [id, t] of ds) if (t.mo === 'HV') a.equal(t.hang, 'E', id);
});
test('ba thuật của mỗi gia tộc có thật, mở sớm, giữa và muộn', () => {
  for (const [k, toc] of Object.entries(L.TOC)) {
    const mo = toc.thuat.map(id => { a.ok(T.THUAT[id], k + ' thiếu ' + id); a.equal(T.THUAT[id].toc, k, id); return M.CHANG.findIndex(c => c.id === T.THUAT[id].mo); });
    a.ok(mo[0] <= 2 && mo[1] > mo[0] && mo[2] > mo[1] && mo[2] >= 14, k + ' ' + mo);
  }
});
test('mỗi hệ có năm thuật, mở cùng chặng với bốn hệ kia', () => {
  const mo = h => ds.filter(([, t]) => t.he === h && t.nhom === h).map(([, t]) => t.mo).join(' ');
  for (const h of Object.keys(T.HE)) { a.equal(mo(h).split(' ').length, 5, h); a.equal(mo(h), mo('hoa'), h); }
});
test('vòng khắc nhau của năm hệ như phim', () => {
  a.equal(T.khac('hoa', 'phong'), 1.3); a.equal(T.khac('phong', 'loi'), 1.3); a.equal(T.khac('loi', 'tho'), 1.3); a.equal(T.khac('tho', 'thuy'), 1.3); a.equal(T.khac('thuy', 'hoa'), 1.3);
  a.equal(T.khac('phong', 'hoa'), .75); a.equal(T.khac('hoa', 'loi'), 1); a.equal(T.khac('hoa', null), 1);
});
test('thuật chờ lâu hơn và tốn chakra hơn thì mạnh hơn, đánh cả vùng thì nhẹ hơn đánh một người', () => {
  const s = (kieu, ck, hoi, hieu = '') => T.suc({ kieu, ck, hoi, hieu });
  a.ok(s('danh', 8, 12) > s('danh', 5, 8)); a.ok(s('danh', 10, 8) > s('danh', 5, 8)); a.ok(s('vung', 8, 12) < s('danh', 8, 12)); a.ok(s('danh', 8, 12, 'choang') < s('danh', 8, 12));
});
test('thuật có bảy cấp như NRO, chỉ cần đủ sức mạnh và tốn tiềm năng', () => {
  let truoc = { sm: -1, tn: 0, suc: 0 };
  for (let c = 1; c <= 7; c++) { const g = T.cap('cau-lua', c); a.ok(g.sm >= truoc.sm && g.tn > truoc.tn && g.suc > truoc.suc, 'cấp ' + c); truoc = g; }
  a.equal(T.cap('cau-lua', 8), null); a.equal(T.cap('phan-than', 1).sm, 0);
});
test('nuôi năm thuật theo kịp chặng tốn không quá một phần ba tiềm năng kiếm được', () => {
  const nam = ['cau-lua', 'the-than', 'cau-xoay', 'nhu-quyen', 'loc-la']; let sm = M.DAU;
  for (const c of M.CHANG) {
    let tn = 0; for (const id of nam) for (let k = 1; k <= 7; k++) { const g = T.cap(id, k); if (g.sm >= (sm === M.DAU ? 0 : sm) && g.sm < c.sm) tn += g.tn; }
    a.ok(tn <= (c.sm - sm) / 3, c.id + ' tốn ' + tn + ' trên ' + (c.sm - sm)); sm = c.sm;
  }
});
test('học được thuật khi đủ chặng, đúng tộc và đúng hệ', () => {
  const S = { sm: 40e3, toc: 'nara', he: ['hoa'] };
  a.equal(T.hocDuoc(S, 'cau-lua').ok, true); a.equal(T.hocDuoc(S, 'gio-lon').ok, false); a.equal(T.hocDuoc(S, 'nhu-quyen').ok, false); a.equal(T.hocDuoc(S, 'bong-troi').ok, true); a.equal(T.hocDuoc(S, 'cau-xoay-he').ok, false);
  a.match(T.hocDuoc(S, 'gio-lon').vi, /Phong/);
});
test('mang năm thuật, không đổi được khi đang đánh', () => {
  a.equal(T.O_THUAT, 5); a.equal(T.doiO({ o: ['a'], dangDanh: true }, 0, 'b'), false);
  const S = { o: ['phan-than', null, null, null, null], thuat: { 'phan-than': 1, 'the-than': 2 } }; a.equal(T.doiO(S, 1, 'the-than'), true); a.equal(S.o[1], 'the-than'); a.equal(T.doiO(S, 2, 'the-than'), true); a.equal(S.o[1], null); a.equal(T.doiO(S, 5, 'phan-than'), false); a.equal(T.doiO(S, 0, 'cau-lua'), false);
});
test('cấp và ô chỉ nhận số nguyên trong khoảng cho phép, từ chối không làm mất chiêu', () => {
  const id = 'phan-than', o = [id, null, null, null, null], S = { o: o.slice(), thuat: { [id]: 1 } };
  for (const n of [undefined, null, NaN, Infinity, -1, .5, '1', 8]) {
    a.equal(T.cap(id, n), null); a.equal(T.doiO(S, n, id), false);
    a.equal(T.doiO({ ...S, thuat: { [id]: n } }, 2, id), false);
  }
  for (const ten of ['khong-co', 'constructor']) {
    a.equal(T.cap(ten, 1), null); a.equal(T.hocDuoc(S, ten).ok, false);
    a.equal(T.doiO({ ...S, thuat: { [ten]: 1 } }, 2, ten), false);
  }
  a.deepEqual(S.o, o);
});
