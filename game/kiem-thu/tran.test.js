// Trận đấu: ra đòn, kết ấn, thuật, quái và boss đánh trả. Chạy: node --test --test-isolation=none "game/kiem-thu/*.test.js"
const {test} = require('node:test'), a = require('node:assert/strict');
const Tr = require('../luat/tran.js'), T = require('../luat/thuat.js'), Q = require('../luat/quai.js'), M = require('../luat/suc-manh.js'), D = require('../luat/di-chuyen.js');

const SAN = { rong: 2400, cao: 1200, bac: [{ a: 0, b: 2400, y: 1000, day: true }, { a: 1500, b: 1800, y: 820 }], vach: [], cay: [], nuoc: [] };
const DU = Object.fromEntries(Object.keys(T.THUAT).map(id => [id, 1]));
const the = (o = {}) => Tr.tao({ san: SAN, sm: 10e3, x: 500, y: 1000, thuat: DU, o: ['the-than', 'phan-than', 'bien-than', 'cau-lua', 'loc-la'], he: ['hoa'], hat: 5, ...o });
const chay = (w, giay, i = {}, khi) => { const ev = []; for (let n = 0, het = Math.round(giay * 60); n < het; n++) { const v = Tr.buoc(w, typeof i === 'function' ? i(n / 60, n, w) : i); for (const e of v) ev.push({ ...e, t: n / 60 }); if (khi && khi(w, n / 60, v)) break; } return ev; };
const mot = (o) => (t, n) => n === 0 ? o : {};
const thu = (w, kieu, x, them = {}) => Tr.them(w, { kieu, sm: 10e3, bac: 'thuong', x, y: 1000, ...them });

test('giữ nút là chạy tới rồi đánh liên tục, quái thường gục sau bốn năm đòn', () => {
  const w = the(), q = thu(w, 'vo', 800), ev = chay(w, 6, { giu: true }, w => q.hp <= 0); const trung = ev.filter(e => e.k === 'trung'); a.ok(q.hp <= 0, 'còn ' + q.hp); a.ok(trung.length >= 3 && trung.length <= 5, trung.length + ' đòn'); a.ok(ev.some(e => e.k === 'ha')); a.ok(Math.abs(w.p.x - 800) < 160);
});
test('bấm một cái chỉ ra một đòn, đổi ý thì tự chạy dừng lại', () => {
  const w = the(), q = thu(w, 'dung', 700, { bac: 'dau-dan' }); let ev = chay(w, 2.5, mot({ danh: true })); a.equal(ev.filter(e => e.k === 'trung').length, 1);
  const w2 = the(); thu(w2, 'dung', 850, { bac: 'dau-dan' }); chay(w2, .3, mot({ danh: true })); a.ok(w2.p.x > 520); ev = chay(w2, 1, { x: -1 }); a.ok(w2.p.x < 500); a.ok(!ev.some(e => e.k === 'trung'));
});
test('đòn thứ ba mạnh gấp rưỡi', () => { const w = the({ x: 640 }); thu(w, 'dung', 700, { bac: 'trum' }); const s = chay(w, 3, { giu: true }).filter(e => e.k === 'trung').map(e => e.sat); a.ok(s.length >= 6); a.equal(s[2], Math.round(s[0] * 1.5)); a.equal(s[1], s[0]); });
test('đổi mục tiêu bằng nút, hoặc chạm vào con quái', () => { const w = the(); const q1 = thu(w, 'dung', 600), q2 = thu(w, 'dung', 700); chay(w, .05, mot({ danh: true })); a.equal(w.p.muc, q1.id); chay(w, .05, mot({ doi: true })); a.equal(w.p.muc, q2.id); chay(w, .05, mot({ chon: q1.id })); a.equal(w.p.muc, q1.id); });
test('bị trúng đòn thì mất máu và có một nhịp không bị đánh tiếp, lướt né thì không sao', () => {
  const w = the({ x: 700 }); const q = thu(w, 'vo', 770, { du: true }); const ev = chay(w, 3, {}, (w, t, v) => v.some(e => e.k === 'bi-danh')); a.ok(ev.some(e => e.k === 'bi-danh')); a.equal(w.p.hp, w.p.hpMax - Math.round(q.sat * .6)); a.ok(w.p.bat > .5);
  const w2 = the({ x: 700 }), q2 = thu(w2, 'khien', 780, { du: true }); let ne = false; const ev2 = chay(w2, 2.2, (t, n, w) => { const can = q2.tt === 'bao' && q2.ts < .06 && !ne; if (can) ne = true; return { ne: can }; }, () => q2.tt === 'nghi'); a.ok(ne); a.equal(w2.p.hp, w2.p.hpMax); a.ok(!ev2.some(e => e.k === 'bi-danh'));
});
test('thế thân đúng lúc: để lại khúc gỗ, hiện ra sau lưng kẻ đánh. Dùng sớm thì phí', () => {
  const w = the({ x: 700 }), q = thu(w, 'khien', 780, { du: true }); let bam = false; const ev = chay(w, 3, () => { const can = q.tt === 'bao' && q.ts < .35 && !bam; if (can) bam = true; return { o: can ? 0 : undefined }; }, () => q.tt === 'nghi');
  const e = ev.find(e => e.k === 'the'); a.ok(e, 'không thế thân'); a.equal(w.p.hp, w.p.hpMax); a.ok(w.p.x > q.x, 'phải ra sau lưng'); a.ok(q.tt === 'nghi' || q.tt === 'choang');
  const w2 = the({ x: 700 }), q2 = thu(w2, 'khien', 780, { du: true }); const ev2 = chay(w2, 2.5, mot({ o: 0 })); a.ok(ev2.some(e => e.k === 'bi-danh'));
});
test('thuật có ấn phải kết xong mới ra, nhiều ấn thì lâu hơn', () => {
  const lau = id => { const w = the({ x: 500, he: ['hoa', 'thuy'], o: [id, null, null, null, null], sm: 1e9 }); thu(w, 'dung', 800, { bac: 'trum', sm: 1e9 }); const ev = chay(w, 2, mot({ o: 0 })); return ev.find(e => e.k === 'ra').t - ev.find(e => e.k === 'an').t; };
  a.ok(T.THUAT['cau-lua'].an.length > T.THUAT['bien-lua'].an.length); a.ok(lau('cau-lua') > lau('bien-lua')); a.ok(lau('cau-lua') <= .6); a.ok(lau('loc-la') < .25);
});
test('đang kết ấn mà bị đánh trúng thì hỏng, không mất chakra', () => {
  const w = the({ x: 700, o: ['cau-lua'] }), q = thu(w, 'khien', 790, { du: true }); let bam = false; const ev = chay(w, 3, () => { const can = q.tt === 'bao' && q.ts < .25 && !bam; if (can) bam = true; return { o: can ? 0 : undefined }; }, (w, t, v) => v.some(e => e.k === 'bi-danh'));
  a.ok(ev.some(e => e.k === 'hong-an')); a.ok(!ev.some(e => e.k === 'ra')); a.equal(Math.round(w.p.ck), w.p.ckMax);
});
test('thiếu chakra hoặc đang hồi thì không ra được', () => {
  const w = the({ o: ['cau-lua'] }); thu(w, 'dung', 700, { bac: 'trum' }); w.p.ck = 0; let ev = chay(w, .3, mot({ o: 0 })); a.ok(ev.some(e => e.k === 'thieu-ck')); a.ok(!ev.some(e => e.k === 'an'));
  w.p.ck = w.p.ckMax; ev = chay(w, 1, mot({ o: 0 })); a.ok(ev.some(e => e.k === 'ra')); a.ok(w.p.ck < w.p.ckMax); a.ok(w.p.hoi['cau-lua'] > 5); ev = chay(w, .2, mot({ o: 0 })); a.ok(ev.some(e => e.k === 'cho-hoi'));
});
test('thuật đánh gần thì tự chạy vào tầm rồi mới ra', () => { const w = the({ x: 400, o: ['loc-la'] }), q = thu(w, 'dung', 850, { bac: 'trum' }); const ev = chay(w, 3, mot({ o: 0 })); a.ok(ev.some(e => e.k === 'ra')); a.ok(q.hp < q.max); a.ok(w.p.x > 700); });
test('hệ khắc hệ', () => {
  const sat = he => { const w = the({ o: ['cau-lua'] }); const q = thu(w, 'dung', 700, { bac: 'trum', he }); const e = chay(w, 1.5, mot({ o: 0 })).find(e => e.k === 'trung' && e.id === 'cau-lua'); return [e.sat, e.khac]; };
  const [gio, k1] = sat('phong'), [thuong, k0] = sat(null), [nuoc, k2] = sat('thuy'); a.ok(Math.abs(gio / thuong - 1.3) < .03); a.ok(Math.abs(nuoc / thuong - .75) < .03); a.deepEqual([k1, k0, k2], [1.3, 1, .75]);
});
test('phân thân thường chỉ nhử địch, phân thân bóng thì đánh được', () => {
  const w = the({ x: 700, o: ['phan-than', 'phan-than-bong'] }), q = thu(w, 'vo', 860, { du: true, bac: 'trum' }); let ev = chay(w, 5, mot({ o: 0 })); a.ok(ev.some(e => e.k === 'hien-phan-than')); a.ok(!ev.some(e => e.k === 'trung')); a.ok(ev.some(e => e.k === 'tan'), 'không bị nhử');
  const w2 = the({ x: 700, o: ['phan-than-bong'] }); thu(w2, 'dung', 800, { bac: 'trum' }); ev = chay(w2, 4, mot({ o: 0 })); a.ok(ev.filter(e => e.k === 'trung' && e.nguon === 'phan-than').length >= 3);
});
test('biến thân làm quái lạc dấu, đòn đánh lén mạnh gấp rưỡi rồi lộ mặt', () => {
  const w = the({ x: 700, o: ['bien-than'] }), q = thu(w, 'vo', 900, { du: true, bac: 'trum' }); chay(w, .6); a.notEqual(q.tt, 'tuan'); chay(w, 3, mot({ o: 0 })); a.ok(w.p.an > 0); a.ok(['ve', 'tuan'].includes(q.tt), q.tt);
  const s = chay(w, 3, { danh: true }, (w, t, v) => v.some(e => e.k === 'trung')).find(e => e.k === 'trung'); a.equal(s.sat, Math.round(w.p.sd * 1.5)); a.equal(w.p.an, 0);
});
test('con cầm khiên: đánh trước mặt thì bật ra, đợi nó đánh xong hoặc vòng ra sau', () => {
  const w = the({ x: 640 }), q = thu(w, 'khien', 700, { bac: 'trum' }); q.h = -1; let ev = chay(w, .3, { giu: true }); const e1 = ev.find(e => e.k === 'trung' || e.k === 'do'); a.equal(e1.k, 'do');
  const w2 = the({ x: 760 }), q2 = thu(w2, 'khien', 700, { bac: 'trum' }); q2.h = -1; ev = chay(w2, .1, { giu: true }); a.equal(ev.find(e => e.k === 'trung' || e.k === 'do').k, 'trung');
});
test('con tách đôi: đánh mạnh thì ra hai con, chỉ tách một lần', () => { const w = the({ x: 640 }); thu(w, 'tach', 700, { bac: 'tinh-anh' }); const ev = chay(w, 12, { giu: true }); a.equal(ev.filter(e => e.k === 'tach').length, 1); a.equal(ev.filter(e => e.k === 'ha').length, 2); });
test('con nổ: gục rồi mới nổ, lùi ra thì không sao, đứng lại thì đau', () => {
  const nam = chayDi => { const w = the({ x: 640 }), q = thu(w, 'no', 700); q.tt = 'choang'; q.ts = 9; let guc = null; const ev = chay(w, 4, t => { if (guc === null && q.hp <= 0) guc = t; return guc === null ? { giu: true } : chayDi ? { x: -1 } : {}; }); a.ok(ev.some(e => e.k === 'sap-no')); a.ok(ev.some(e => e.k === 'no')); return w.p.hp < w.p.hpMax; };
  a.equal(nam(true), false); a.equal(nam(false), true);
});
test('con chui đất thì không đánh trúng được, con bay thì tự đổi sang ném phi tiêu', () => {
  const w = the({ x: 640 }), q = thu(w, 'don-tho', 700, { bac: 'trum' }); q.chui = true; q.tt = 'bao'; q.don = 'don-tho'; q.ts = .3; a.ok(!chay(w, .25, { giu: true }).some(e => e.k === 'trung'));
  const w2 = the({ x: 600 }), b = thu(w2, 'bay', 760, { bac: 'trum' }); const ev = chay(w2, 2, { giu: true }); a.ok(ev.some(e => e.k === 'nem')); a.ok(ev.some(e => e.k === 'trung' && e.nguon === 'nem')); a.ok(b.hp < b.max);
});
test('con hồi máu chữa cho đồng bọn', () => { const w = the({ x: 1200 }), q = thu(w, 'dung', 700, { bac: 'tinh-anh' }), y = thu(w, 'hoi', 800); q.hp = 10; D.choc(y, 'toi'); w.p.x = 1100; chay(w, 3); a.ok(q.hp > 10); });

// ---- Trạng thái
const gay = (hieu, them = {}) => { const w = the({ x: 500 }), q = thu(w, 'vo', 700, { bac: 'trum', ...them }); Tr.gay(w, q, hieu, 20, 1); return { w, q }; };
test('mười một trạng thái đều có tác dụng thật', () => {
  for (const h of ['chay', 'doc']) { const { w, q } = gay(h), hp = q.hp; chay(w, 2); a.ok(q.hp < hp, h); }
  for (const h of ['troi', 'choang', 'lun', 'cham', 'te']) { const { w, q } = gay(h), z = the({ x: 500 }), q0 = thu(z, 'vo', 700, { bac: 'trum' }); D.choc(q, 'toi'); D.choc(q0, 'toi'); w.p.x = z.p.x = 200; w.p.hp = z.p.hp = 1e9; chay(w, .7); chay(z, .7); a.ok(Math.abs(q.x - 700) < Math.abs(q0.x - 700) * .8, h + ': đi ' + Math.abs(q.x - 700) + ' so với ' + Math.abs(q0.x - 700)); }
  { const { w, q } = gay('hat'); chay(w, .4); a.ok(q.x > 780, 'hất tới ' + q.x); }
  { const { w, q } = gay('ao'), k = thu(w, 'dung', 760, { bac: 'trum' }); chay(w, 2.4); a.ok(k.hp < k.max, 'rối trí phải đánh nhầm đồng bọn'); }
  { const w = the({ x: 640 }), q = thu(w, 'khien', 700, { du: true, bac: 'trum' }); let trung = 0; for (let n = 0; n < 60 * 40; n++) { if (n % 120 === 0) Tr.gay(w, q, 'mu', 20, 1); w.p.hp = w.p.hpMax; trung += Tr.buoc(w, {}).filter(e => e.k === 'truot').length; } a.ok(trung >= 3, 'mù mà trượt có ' + trung); }
  { const w = the({ x: 500 }), q = thu(w, 'vo', 700, { bac: 'trum' }); w.p.ck = 10; Tr.gay(w, q, 'hut', 20, 1); a.ok(w.p.ck > 10); }
  a.deepEqual(Object.keys(T.HIEU).sort(), Object.keys(Tr.TRANG_THAI).sort());
});
test('trói hay choáng lúc quái sắp đánh thì ngắt được đòn', () => { const w = the({ x: 640 }), q = thu(w, 'vo', 740, { du: true, bac: 'trum' }); chay(w, 3, {}, () => q.tt === 'bao'); a.equal(q.tt, 'bao'); Tr.gay(w, q, 'choang', 10, 1); a.equal(q.tt, 'choang'); const ev = chay(w, .6); a.ok(!ev.some(e => e.k === 'bi-danh')); });

test('cả 128 thuật bấm được và đều làm được gì đó', () => {
  const kq = {};
  for (const [id, t] of Object.entries(T.THUAT)) {
    if (t.kieu === 'bi-dong') continue;
    const w = the({ sm: 1e9, x: 600, o: [id], he: Object.keys(T.HE), toc: t.toc }), q = thu(w, 'vo', 720, { bac: 'trum', sm: 1e9, du: true }), xa = thu(w, 'ban', 1000, { bac: 'trum', sm: 1e9 }); w.p.hp = w.p.hpMax / 2; w.p.ck = w.p.ckMax * .6; w.p.bat = 99; Tr.dinh(w, 'doc', 9);
    const truoc = JSON.stringify([w.p.hieu, w.p.an, w.p.the, w.p.cuong]), hp = w.p.hp, x = w.p.x, ev = chay(w, 2.2, id === 'don-chakra' ? { o: 0, giuO: 0 } : mot({ o: 0 }));
    const lam = [ev.some(e => e.k === 'trung' && e.id === id) && 'trúng', ev.some(e => e.k === 'dinh') && 'trạng thái', w.p.hp > hp && 'hồi', JSON.stringify([w.p.hieu, w.p.an, w.p.the, w.p.cuong]) !== truoc && 'đổi trạng thái', w.c.length && 'gọi ra', w.b.length && 'tường', Math.abs(w.p.x - x) > 60 && 'đổi chỗ', ev.some(e => e.k === 'nap') && 'nạp'].filter(Boolean);
    a.ok(ev.some(e => e.k === 'ra' || e.k === 'nap'), id + ' không ra'); a.ok(lam.length, id + ' không làm gì'); (kq[t.kieu] ||= new Set()).add(lam[0]);
    if (['danh', 'cau', 'duong', 'vung', 'troi', 'phong'].includes(t.kieu)) a.ok(lam.includes('trúng'), id + ' phải trúng'); if (t.kieu === 'hoi' && id !== 'don-chakra') a.ok(w.p.hp > hp || w.p.ck > w.p.ckMax * .6, id);
  }
  a.equal(Object.keys(kq).length, Object.keys(T.KIEU).length - 1);
});
test('học rồi thì chạy được trên cây, trên nước', () => { const w = the(); a.ok(w.biet.cay && w.biet.nuoc); const z = the({ thuat: {} }); a.ok(!z.biet.cay && !z.biet.nuoc); });
test('nạp chakra: đứng yên giữ nút hồi nhanh hơn để yên', () => { const w = the(); w.p.ck = 0; const ev = chay(w, 1.5, { nap: true }); a.ok(ev.some(e => e.k === 'nap')); a.ok(w.p.ck > w.p.ckMax * .3, 'nạp được ' + w.p.ck); const z = the(); z.p.ck = 0; chay(z, 1.5); a.ok(z.p.ck < z.p.ckMax * .1); });
test('tường chắn được đạn của địch', () => { const w = the({ x: 500, o: ['tuong-dat'], he: ['tho'], sm: 1e6 }); w.d.push({ x: 800, y: 945, vx: -420, vy: 0, ta: false, sat: 50, t: 3 }); w.p.h = 1; const ev = chay(w, 1.6, mot({ o: 0 })); a.equal(w.p.hp, w.p.hpMax); a.ok(ev.some(e => e.k === 'chan')); });
test('cơm nắm hồi máu, phải chờ mới ăn tiếp', () => { const w = the(); w.p.hp = 10; w.p.com = 2; a.ok(Tr.anCom(w)); a.ok(w.p.hp > 10); a.equal(w.p.com, 1); a.equal(Tr.anCom(w), false); });

test('hạ quái được điểm sức mạnh, quái mọc lại chỗ cũ sau vài giây', () => { const w = the({ x: 640 }), q = Tr.themQuai(w, 'cao-rung', 700, 1000); const ev = chay(w, 12, t => t < 4 ? { giu: true } : {}); const e = ev.find(e => e.k === 'ha'); a.equal(e.diem, M.diem('HV').quai); const h = ev.find(e => e.k === 'hien'); a.ok(h && h.t - e.t >= 4 && h.t - e.t <= 9); a.equal(q.hp, q.max); a.ok(Math.abs(q.x - 700) < 120); });
test('gục thì trận dừng lại, đứng dậy được', () => { const w = the({ x: 700 }); thu(w, 'vo', 760, { du: true, sm: 1e6 }); const ev = chay(w, 4); a.ok(ev.some(e => e.k === 'guc')); a.equal(w.p.hp, 0); const x = w.p.x; chay(w, .5, { x: 1, danh: true }); a.equal(w.p.x, x); Tr.dungDay(w); a.ok(w.p.hp > 0); a.ok(w.p.bat > 0); });

// ---- Boss
const boss = (o = {}) => { const w = the({ x: 700, sm: 20e3, ...o }), b = Tr.themBoss(w, 'hac-van', 1000, 1000, 1); return { w, b }; };
test('boss dai và đau đúng theo bảng sức mạnh', () => { const { b } = boss(), s = Q.sucBoss('hac-van', 1); a.equal(b.max, s.hp); a.equal(b.sat, s.sat); a.ok(b.boss); });
test('boss khó bị khống chế: choáng ngắn hơn quái và không choáng liên tục', () => {
  const dem = b => { const { w, b: e } = boss(), q = b ? e : thu(w, 'vo', 900, { bac: 'trum' }); let n = 0; for (let i = 0; i < 300; i++) { Tr.gay(w, q, 'choang', 1, 1); w.p.hp = w.p.hpMax; Tr.buoc(w, {}); if (q.tt === 'choang') n++; } return n; }; const b = dem(true), q = dem(false); a.ok(b < q * .3, b + ' so với ' + q); a.ok(b > 5);
});
test('boss nổi giận khi còn nửa máu, báo cho người chơi biết', () => { const { w, b } = boss(); Tr.danhTrung(w, b, b.max * .55, {}); const ev = chay(w, .5); a.ok(ev.some(e => e.k === 'noi-gian')); a.ok(b.ti < .5); });
test('biết né thì gây nhiều sát thương lên boss hơn, đứng yên đánh thì thua', () => {
  // Người chơi máy: thấy boss giơ tay thì lướt qua lưng nó, còn lại giữ nút đánh.
  const dau = khon => { const { w, b } = boss({ x: 800, thuat: {}, o: [] }); let t = 0; const max = 240; for (; t < max * 60 && b.hp > 0 && w.p.hp > 0; t++) { const nguy = b.tt === 'bao' && b.ts < .1 || (b.tt === 'danh' && b.don === 'lao' && !b.trung && Math.abs(b.x - w.p.x) < 150), dan = w.d.some(d => !d.ta && Math.abs(d.x - w.p.x) < 70); const h = b.x > w.p.x ? 1 : -1; Tr.buoc(w, khon && (nguy || dan) ? { x: h, ne: true } : { giu: true }); } return { thang: b.hp <= 0, giay: t / 60, hp: w.p.hp / w.p.hpMax, boss: b.hp / b.max }; };
  const khon = dau(true), dai = dau(false); a.ok(!dai.thang, 'đứng yên vẫn thắng'); a.equal(dai.hp, 0); a.ok(khon.hp > 0, 'né vẫn gục'); a.ok(khon.boss < dai.boss, JSON.stringify([khon, dai]));
});
test('cùng hạt giống, cùng cách bấm thì ra đúng một kết quả', () => { const lam = () => { const w = the({ x: 600 }); thu(w, 'vo', 760, { du: true }); thu(w, 'ban', 1000, { du: true }); chay(w, 8, (t, n) => ({ giu: n % 90 < 60, x: n % 200 < 20 ? -1 : 0, o: n % 150 === 0 ? 3 : undefined })); return JSON.stringify([w.p.x, w.p.hp, w.q.map(q => [q.x, q.hp])]); }; a.equal(lam(), lam()); });

test('bị đánh ngắt nạp chakra kể cả khi vẫn giữ nút', () => {
  const w = the({ x: 700 });
  w.p.ck = 0;
  thu(w, 'vo', 770, { du: true });
  const ev = chay(w, 3, { nap: true }, (w, t, v) => v.some(e => e.k === 'bi-danh'));
  a.ok(ev.some(e => e.k === 'nap'));
  a.ok(ev.some(e => e.k === 'bi-danh'));
  a.equal(w.p.nap, false);
  chay(w, .2, { nap: true });
  a.equal(w.p.nap, false);
});

test('một lần hạ chỉ phát một kết quả và cộng điểm một lần', () => {
  const w = the(), q = Tr.themQuai(w, 'cao-rung', 550, 1000);
  Tr.danhTrung(w, q, q.max, {});
  Tr.danhTrung(w, q, q.max, {});
  const ev = Tr.buoc(w, {});
  a.equal(ev.filter(e => e.k === 'ha').length, 1);
  a.equal(q.hp, 0);
  a.equal(w.p.diem, M.diem('HV').quai);
});
