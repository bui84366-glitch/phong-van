// Chạy: node game/kiem-thu/luat.test.js
const A = require('node:assert'), L = require('../luat/luat.js'), T = require('../luat/tran.js');
const moi = (r = () => .5) => L.taoMoi({ lang: 'dao', toc: 'hoa-vu', ten: 'Hạ Phong' }, r);
// Xuất thân và thiên hướng
A.throws(() => L.taoMoi({ lang: 'truc', toc: 'hoa-vu', ten: 'An An' }));
A.throws(() => L.taoMoi({ lang: 'dao', toc: 'hoa-vu', ten: ' ' }));
A.deepEqual([0, .2, .4, .6, .99].map(x => moi(() => x).kin), L.HE);
let lan = 0; const S = moi(() => (lan++, .1)); const kin = S.kin; A.equal(lan, 1);
A.ok(!JSON.stringify(L.mucTieu(S)).includes(kin));
// Học lần lượt, xong bài không tự lên hạng
A.equal(L.traBai(S), false); A.equal(L.vaoThi(S), false);
L.BAN.forEach(b => L.suKien(S, 'gap', b)); L.suKien(S, 'gap', L.BAN[0]); A.ok(L.traBai(S));
for (let i = 0; i < 5; i++) L.suKien(S, 'ha-moc'); A.equal(L.duDieuKien(S), false); L.luyen(S, 300); A.ok(L.cong(S, 'sd')); A.ok(L.traBai(S));
L.suKien(S, 'la', false); A.equal(L.traBai(S), false); L.suKien(S, 'la', true); A.ok(L.traBai(S));
L.suKien(S, 'bia', 6); A.equal(L.traBai(S), false); L.suKien(S, 'bia', 7); A.ok(L.traBai(S));
L.suKien(S, 'dung', 'phan'); A.equal(S.td.phan, undefined);
for (const k in L.THUAT) { L.suKien(S, 'hoc', k); L.suKien(S, 'dung', k); } A.ok(L.traBai(S));
L.suKien(S, 'thang-dau'); A.ok(L.traBai(S)); A.equal(S.hang, 'hoc-vien');
// Thi: trượt từng phần vẫn là học viên, không nhảy cóc
for (let truot = 0; truot < 3; truot++) {
  A.ok(L.vaoThi(S)); A.equal(L.chamThi(S, 'phan', true), 'sai-luot');
  for (let i = 0; i < truot; i++) A.equal(L.chamThi(S, L.PHAN_THI[i], true), 'tiep');
  A.equal(L.chamThi(S, L.PHAN_THI[truot], false), 'truot'); A.equal(S.hang, 'hoc-vien'); A.equal(L.traBai(S), false);
}
L.vaoThi(S); L.chamThi(S, 'nem', true); const giua = L.doc(JSON.stringify(S)); A.equal(giua.thi, null); A.equal(giua.hang, 'hoc-vien');
L.chamThi(S, 'dau', true); A.equal(L.chamThi(S, 'phan', true), 'do'); A.equal(S.hang, 'ha-nhan'); A.ok(L.traBai(S));
A.equal(L.vaoThi(S), false); L.suKien(S, 'ha-trum'); A.ok(L.traBai(S)); A.ok(L.traBai(S)); A.ok(S.xong); A.equal(S.kin, kin);
A.deepEqual(L.doc(JSON.stringify(S)), S); A.equal(L.doc('hỏng'), null); A.equal(L.doc('{"ban":1}'), null);
A.ok(L.dungAn('phan', ['mui', 'ty', 'dan'])); A.ok(!L.dungAn('phan', ['ty', 'mui', 'dan']));
// Trận đấu
const cs = L.chiSo(moi()), chay = (w, n, f) => { const r = []; for (let i = 0; i < n; i++) r.push(...T.buoc(w, f(i, w) || {}, L.THUAT)); return r; };
let w = T.tao('san', cs, { x: 700 }), ev = chay(w, 400, () => ({ giu: true })); A.ok(ev.some(e => e.k === 'ha' && e.loai === 'moc'));
// Phân thân nhử địch và không gây sát thương
w = T.tao('dau', cs, { x: 300 }); ev = chay(w, 200, i => ({ thuat: i === 0 ? 'phan' : null })); A.ok(!ev.some(e => e.k === 'trung'));
w = T.tao('dau', cs, { x: 300 }); w.e[0].x = 520; ev = chay(w, 90, i => ({ thuat: i === 0 ? 'phan' : null })); A.ok(ev.some(e => e.k === 'tan'));
// Thế thân: đúng lúc thì không mất máu, bấm quá sớm thì vẫn trúng
const the = tre => { const w = T.tao('san', cs, { x: 1070 }); let bam = false, bao = -1; const r = chay(w, 150, i => { if (w.e[2].st === 'bao' && bao < 0) bao = i; if (!bam && (tre < 0 || (bao >= 0 && i >= bao + tre))) { bam = true; return { thuat: 'the' }; } }); return [r, w]; };
let [r1, w1] = the(20); A.ok(r1.some(e => e.k === 'the')); A.equal(w1.p.hp, cs.hp);
let [r2, w2] = the(-1); A.ok(r2.some(e => e.k === 'bi-danh')); A.ok(w2.p.hp < cs.hp);
// Biến thân thì địch không đánh, thua trận thì báo thua
w = T.tao('dau', cs, { x: 850 }); chay(w, 200, i => ({ thuat: i === 0 ? 'bien' : null })); A.equal(w.p.hp, cs.hp);
w = T.tao('dau', cs, { x: 850 }); chay(w, 3000, () => ({})); A.equal(w.het, 'thua');
// Nhảy lên hiên
w = T.tao('san', cs, { x: 330 }); chay(w, 60, i => ({ nhay: i === 0 })); A.equal(w.p.y, 628);
// Người biết né và dùng thế thân thắng được trùm
w = T.tao('dem', cs, { x: 300 }); chay(w, 60 * 180, () => { const g = w.e.find(e => e.st === 'bao' && Math.abs(e.x - w.p.x) < 130 && e.ts < .2), q = w.d.find(q => !q.ta && Math.abs(q.x - w.p.x) < 140);
  if (w.p.hp < 45) T.anCom(w); return g ? { ne: true, x: -Math.sign(g.x - w.p.x) || 1, thuat: w.p.neCd ? 'the' : null } : q ? { nhay: true } : { giu: true }; });
A.equal(w.het, 'thang');
console.log('PASS LUẬT — tạo nhân vật, 9 nhiệm vụ, thi trượt và đỗ, lưu, trận đấu');
