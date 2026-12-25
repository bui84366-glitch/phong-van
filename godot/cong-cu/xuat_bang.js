// Xuất bảng số và băng ghi trận mẫu từ bộ luật JS sang Godot.
// Chạy từ gốc kho: node godot/cong-cu/xuat_bang.js
const fs = require('node:fs'), path = require('node:path'), goc = path.resolve(__dirname, '../..');
const lay = ten => require(path.join(goc, 'game/luat', ten));
const M = lay('suc-manh.js'), T = lay('thuat.js'), Q = lay('quai.js'), D = lay('di-chuyen.js'), Tr = lay('tran.js');
const ghi = (ten, dl) => { const f = path.join(goc, 'godot', ten); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, dl + '\n'); console.log(ten, Math.round(fs.statSync(f).size / 1024) + ' KB'); };
const dong = o => '{\n' + Object.entries(o).map(([k, v]) => JSON.stringify(k) + ': ' + (Array.isArray(v) ? '[\n' + v.map(x => JSON.stringify(x)).join(',\n') + '\n]' : typeof v === 'object' ? '{\n' + Object.entries(v).map(([a, b]) => JSON.stringify(a) + ': ' + JSON.stringify(b)).join(',\n') + '\n}' : JSON.stringify(v))).join(',\n') + '\n}';

ghi('du-lieu/bang.json', dong({ dau: M.DAU, chang: M.CHANG, chi_so: M.CHI_SO, bac: M.BAC, he: T.HE, kieu: T.KIEU, thuat: T.THUAT,
  quai: Q.QUAI, boss: Object.fromEntries(Object.entries(Q.BOSS).map(([k, b]) => [k, { ten: b.ten, chang: b.chang, sm: b.sm }])) }));

// ---- Bảng đối chiếu công thức
const sm = [1000, 1500, 7777, 20e3, 32e3, 110e3, 170e3, 1.3e6, 62e6, 1e9];
const congThuc = {
  chuan: sm.map(s => [s, M.chuan(s)]), quai: sm.flatMap(s => Object.keys(M.BAC).map(b => [s, b, M.quai(s, b)])), diem: M.CHANG.map(c => [c.id, M.diem(c.id)]),
  boss: Object.keys(Q.BOSS).map(b => [b, Q.sucBoss(b, 8)]), suc: Object.entries(T.THUAT).map(([id, t]) => [id, T.suc(t), [1, 4, 7].map(c => T.cap(id, c))]),
  hat: ['1', '5', 'phong-van'].map(h => { const r = Q.hat(h); return [h, Array.from({ length: 6 }, r)]; })
};

// ---- Băng ghi: chạy trận bằng luật JS, giữ lệnh bấm, mốc trạng thái và mọi sự kiện.
const RUNG = { rong: 2400, cao: 1200, bac: [{ a: 0, b: 1100, y: 1000, day: true }, { a: 950, b: 1900, y: 790, day: true }, { a: 1500, b: 2400, y: 1000, day: true }, { a: 300, b: 620, y: 830 }, { a: 1150, b: 1400, y: 600 }],
  vach: [{ x: 1100, chan: 1, tren: 790, duoi: 1000 }, { x: 1500, chan: -1, tren: 790, duoi: 1000 }], cay: [{ a: 420, b: 500, tren: 830, duoi: 1000 }], nuoc: [{ a: 1100, b: 1500, y: 1010, day: 1160 }] };
const PHANG = { rong: 2400, cao: 1200, bac: [{ a: 0, b: 2400, y: 1000, day: true }, { a: 1500, b: 1800, y: 820 }], vach: [], cay: [], nuoc: [] };
const THUAT = Object.keys(T.THUAT).filter(id => T.THUAT[id].kieu !== 'goi' && T.THUAT[id].kieu !== 'bi-dong');
const ngau = h => { let s = h; return n => { s = (s * 1103515245 + 12345) % 2147483648; return Math.floor(s / 2147483648 * n); }; };
const so = x => typeof x === 'number' ? Math.round(x * 1e4) / 1e4 : x;
const ma = id => id === 'toi' ? 0 : id == null ? -1 : id;

function ghiBang({ ten, san, tao, quai = [], boss = [], giay, bam }) {
  const w = Tr.tao({ san, ...tao }), moc = [], ev = [], T1 = Math.round(giay * 60);
  for (const o of quai) Tr.them(w, o);
  for (const b of boss) Tr.themBoss(w, ...b);
  let giu = {}, k = 0;
  for (let n = 0; n < T1; n++) {
    let i = giu;
    if (bam[k] && bam[k][0] === n) { giu = bam[k][1]; i = { ...giu, ...(bam[k][2] || {}) }; k++; }
    for (const e of Tr.buoc(w, i)) ev.push([n, e.k, ma(e.ai), so(e.x), so(e.y), e.sat == null ? 0 : so(e.sat), e.id || '']);
    if (w.p.hp <= 0) Tr.dungDay(w);
    if (n % 30 === 29) moc.push([n, ['x', 'y', 'vx', 'vy', 'hp', 'ck', 'diem', 'bat'].map(f => so(w.p[f] || 0)), w.q.map(q => [q.id, so(q.x), so(q.y), q.hp, q.tt, so(q.ts), ma(q.giu)]), w.d.length, w.v.length]);
  }
  return { ten, san: san === RUNG ? 'rung' : 'phang', tao, quai, boss, bam, moc, ev, giay };
}
const bang = [], duThuat = Object.fromEntries(THUAT.map(id => [id, 3]));
for (const kieu of Object.keys(D.DI)) bang.push(ghiBang({ ten: 'đứng đánh ' + kieu, san: PHANG, giay: 9, tao: { sm: 20e3, x: 700, y: 1000, hat: 3 },
  quai: [{ kieu, sm: 20e3, bac: 'tinh-anh', x: 1000, y: 1000, du: true }, { kieu: 'vo', sm: 8e3, bac: 'thuong', x: 1350, y: 1000, mocLai: true }], bam: [[0, {}], [90, { giu: true }], [330, { x: -1 }, { ne: true }], [380, { giu: true }]] }));
for (let h = 1; h <= 14; h++) {
  const r = ngau(h * 7919), san = h % 2 ? RUNG : PHANG, bam = [], kieu = Object.keys(D.DI);
  const o = Array.from({ length: 5 }, () => THUAT[r(THUAT.length)]);
  for (let n = 0; n < 900; n += 6 + r(40)) {
    const giu = {}, x = r(3) - 1, lenh = r(10), an = {};
    if (x && lenh < 6) giu.x = x;
    if (r(3) === 0) giu.giuNhay = true;
    if (r(4) === 0) giu.len = true;
    if (r(9) === 0) giu.xuong = true;
    if (!giu.x && r(2)) giu.giu = true;
    if (r(12) === 0) giu.nap = true;
    if (r(3) === 0) an.nhay = true;
    if (r(7) === 0) an.ne = true;
    if (r(3) === 0) an.o = r(5);
    if (r(8) === 0) an.doi = true;
    if (r(15) === 0) an.com = true;
    if (r(6) === 0) an.danh = true;
    bam.push([n, giu, an]);
  }
  bang.push(ghiBang({ ten: 'bấm loạn ' + h, san, giay: 15, bam, tao: { sm: [20e3, 110e3, 1.3e6][r(3)], x: 600, y: 1000, hat: h, o, thuat: { ...duThuat, 'chay-cay': 1, 'chay-nuoc': 1 }, he: ['hoa', 'thuy'] },
    quai: Array.from({ length: 4 }, (_, j) => { const k = kieu[r(kieu.length)], x = san === RUNG ? [250, 800, 1750, 2150][j] : 300 + 500 * j; return { kieu: k, sm: [20e3, 110e3][r(2)], bac: ['thuong', 'tinh-anh', 'dau-dan'][r(3)], x, y: 1000, du: !!r(2), he: ['hoa', 'phong', null][r(3)], mocLai: !r(2) }; }),
    boss: h % 3 === 0 ? [[['hac-van', 'kiem-suong', 'xa-nhan'][r(3)], san === RUNG ? 1300 : 1200, san === RUNG ? 790 : 1000]] : [] }));
}
ghi('thu/bang-ghi.json', '{"congThuc":' + JSON.stringify(congThuc) + ',\n"san":' + JSON.stringify({ rung: RUNG, phang: PHANG }) + ',\n"bang":[\n' + bang.map(b => JSON.stringify(b)).join(',\n') + '\n]}');
console.log(bang.length + ' băng ghi, ' + bang.reduce((a, b) => a + b.ev.length, 0) + ' sự kiện, ' + bang.reduce((a, b) => a + b.moc.length, 0) + ' mốc');
