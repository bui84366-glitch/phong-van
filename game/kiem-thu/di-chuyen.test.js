// Người, quái và boss di chuyển thế nào. Chạy: node --test --test-isolation=none "game/kiem-thu/*.test.js"
const test = require('node:test'), a = require('node:assert/strict');
const D = require('../luat/di-chuyen.js'), Q = require('../luat/quai.js');

// Sân nhỏ để thử: đất phẳng, một bậc cao bên phải có vách, một mỏm đá nhảy lên được, thân cây, một hồ nước.
const SAN = {
  rong: 2000, cao: 1200,
  bac: [{ a: 0, b: 1000, y: 1000, day: true }, { a: 1000, b: 1400, y: 600, day: true }, { a: 1600, b: 2000, y: 600, day: true }, { a: 300, b: 500, y: 800 }, { a: 0, b: 200, y: 500 }],
  vach: [{ x: 1000, tren: 600, duoi: 1000, chan: 1 }, { x: 1400, tren: 600, duoi: 1100, chan: -1 }, { x: 1600, tren: 600, duoi: 1100, chan: 1 }],
  cay: [{ a: 60, b: 140, tren: 500, duoi: 1000 }],
  nuoc: [{ a: 1400, b: 1600, y: 700, day: 1100 }]
};
const HOC = { cay: true, nuoc: true };
const chay = (p, i, giay, ghi) => { const ev = []; for (let t = 0; t < giay - 1e-9; t += D.DT) { ev.push(...D.buocNguoi(p, typeof i === 'function' ? i(t) : i, SAN, HOC)); if (ghi) ghi(p, t); } return ev; };
const dungYen = (x, y = 1000) => { const p = D.nguoi(x, y); p.ck = 100; chay(p, {}, .1); return p; };

test('giữ phím là chạy đều, buông là dừng ngay', () => {
  const p = dungYen(500); chay(p, { x: 1 }, 1);
  a.ok(Math.abs(p.x - 500 - D.NGUOI.chay) < D.NGUOI.chay * .15, 'một giây đi ' + (p.x - 500)); a.equal(p.h, 1);
  const x = p.x; chay(p, {}, .5); a.ok(p.x - x < 25, 'trượt ' + (p.x - x)); a.equal(p.vx, 0);
});
test('nhảy cao gần hai lần người, bấm nhẹ thì nhảy thấp', () => {
  const cao = giu => { const p = dungYen(600); let min = 1000; chay(p, t => ({ nhay: t === 0, giuNhay: t < giu }), 1.5, q => { min = Math.min(min, q.y); }); a.equal(p.y, 1000); return 1000 - min; };
  const to = cao(1), nho = cao(.05); a.ok(to >= 215 && to <= 260, 'nhảy ' + to); a.ok(nho < to * .65, 'bấm nhẹ ' + nho);
});
test('bước hụt khỏi mép vẫn kịp nhảy trong một phần mười giây', () => {
  const thu = tre => { const p = dungYen(480, 800); let roi = null; const ev = chay(p, t => { if (roi === null && !p.dat) roi = t; return { x: 1, nhay: roi !== null && t - roi >= tre && t - roi < tre + D.DT * 1.5, giuNhay: true }; }, .6); return ev.some(e => e.k === 'nhay'); };
  a.ok(thu(.05)); a.ok(!thu(.18));
});
test('bấm nhảy sớm một chút trước khi chạm đất vẫn được tính', () => {
  const p = D.nguoi(600, 700); p.ck = 100; let n = 0;
  for (let t = 0; t < 2; t += D.DT) { const gan = !p.dat && 1000 - p.y < 70 && p.vy > 0 && !n; if (gan) n = 1; if (D.buocNguoi(p, { nhay: gan, giuNhay: true }, SAN, HOC).some(e => e.k === 'nhay')) n = 2; }
  a.equal(n, 2);
});
test('nhảy xuyên từ dưới lên mỏm đá, bấm xuống thì rơi qua, nền đất thì không rơi qua', () => {
  const p = dungYen(400); chay(p, t => ({ nhay: t === 0, giuNhay: true }), 1.2); a.equal(p.y, 800); a.ok(p.dat);
  chay(p, t => ({ xuong: t < .1 }), 1); a.equal(p.y, 1000);
  chay(p, { xuong: true }, .5); a.equal(p.y, 1000);
});
test('chạy lên vách đá tốn chakra, chưa học thì bị vách chặn', () => {
  const p = dungYen(900); const len = t => ({ x: 1, nhay: t === 0, giuNhay: true, len: true });
  chay(p, len, 1.6); a.equal(p.y, 600, 'tới đỉnh vách, đang ở ' + p.y); a.ok(p.x > 1000); a.ok(p.ck < 100 && p.ck > 50, 'còn ' + p.ck);
  const q = dungYen(900); for (let t = 0; t < 2.2; t += D.DT) D.buocNguoi(q, len(t), SAN, {}); a.ok(q.x < 1000 && q.y > 700);
  const r = dungYen(900); r.ck = 0; chay(r, len, 2.2); a.ok(r.x < 1000, 'hết chakra vẫn lên được');
});
test('chạy dọc thân cây lên cành', () => {
  const p = dungYen(100); let leo = 0; chay(p, { len: true }, 2, q => { leo += q.leo ? 1 : 0; }); a.ok(leo > 20); chay(p, {}, .5); a.equal(p.y, 500); a.ok(p.ck < 100);
});
test('đứng trên mặt nước khi còn chakra, hết thì chìm và bơi chậm', () => {
  const p = D.nguoi(1500, 650); p.ck = 100; chay(p, {}, 1); a.equal(p.y, 700); a.ok(p.nuoc); a.ok(p.ck < 100);
  const q = D.nguoi(1500, 650); q.ck = 0; chay(q, {}, 1.5); a.ok(q.y > 760, 'chìm tới ' + q.y); a.ok(q.chim);
  const x = q.x; chay(q, { x: 1 }, .3); a.ok(q.x - x < D.NGUOI.chay * .3 * .7);
});
test('lướt né nhanh gấp đôi chạy, có lúc không ai chạm được, rồi phải chờ', () => {
  const p = dungYen(500); const ev = chay(p, t => ({ ne: t === 0 }), D.NGUOI.neGiay + .02); a.ok(p.x - 500 > 120, 'lướt ' + (p.x - 500)); a.ok(ev.some(e => e.k === 'luot'));
  const q = dungYen(500); D.buocNguoi(q, { ne: true }, SAN, HOC); a.ok(q.ne > 0);
  chay(p, {}, .1); const x = p.x; chay(p, { ne: true }, .2); a.ok(Math.abs(p.x - x) < 10, 'lướt liên tục được'); chay(p, {}, 1); D.buocNguoi(p, { ne: true }, SAN, HOC); a.ok(p.ne > 0);
});
test('chạm vào bản đồ thì tự chạy tới như NRO, gặp bậc thì nhảy, không tới được thì dừng', () => {
  const p = dungYen(700); p.den = { x: 400, y: 800 }; for (let t = 0; t < 4; t += D.DT) D.buocNguoi(p, D.tuDi(p, SAN), SAN, HOC);
  a.equal(p.y, 800); a.ok(Math.abs(p.x - 400) < 30); a.equal(p.den, null);
  const q = dungYen(700); q.den = { x: 700, y: 100 }; for (let t = 0; t < 5; t += D.DT) D.buocNguoi(q, D.tuDi(q, SAN), SAN, HOC); a.equal(q.den, null);
});
test('không chạy ra ngoài bản đồ', () => { const p = dungYen(60); chay(p, { x: -1 }, 2); a.ok(p.x >= 20); });

// ---- Quái
const hat = () => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
const theGioi = (muc = []) => ({ san: SAN, muc, ban: [], r: hat() });
const nuoi = (e, w, giay, ghi) => { const ev = []; for (let t = 0; t < giay - 1e-9; t += D.DT) { const v = D.buocQuai(e, w); ev.push(...v.map(k => ({ ...k, t }))); if (ghi) ghi(e, t); } return ev; };
test('kiểu quái nào cũng có cách di chuyển, và tầm đi quanh chỗ đứng như NRO', () => {
  for (const k of Object.keys(Q.KIEU)) a.ok(D.DI[k], 'thiếu ' + k);
  a.equal(D.TUAN, Math.round(33 / 24 * D.O));
});
test('chưa ai đụng tới thì quái đi qua đi lại quanh chỗ của nó', () => {
  for (const k of Object.keys(Q.KIEU)) {
    const e = D.quai(k, 700, 1000), w = theGioi(); let min = 1e9, max = -1e9, dung = 0, n = 0;
    nuoi(e, w, 40, q => { min = Math.min(min, q.x); max = Math.max(max, q.x); n++; dung += Math.abs(q.vx) < 1 ? 1 : 0; });
    a.ok(min >= 700 - D.TUAN - 3 && max <= 700 + D.TUAN + 3, k + ' đi xa quá: ' + min + '..' + max);
    if (k === 'dung') a.ok(max - min < 1); else { a.ok(max - min > D.TUAN, k + ' gần như đứng im ' + (max - min)); a.ok(dung / n > .08 && dung / n < .7, k + ' nghỉ chân ' + dung / n); }
  }
});
test('quái không tự rơi khỏi mép đất', () => { const e = D.quai('vo', 480, 800), w = theGioi(); nuoi(e, w, 40, q => { a.ok(q.x >= 300 && q.x <= 500 && q.y === 800, q.x + ',' + q.y); }); });
test('quái bay lượn trên cao, không đứng dưới đất', () => { const e = D.quai('bay', 700, 1000), w = theGioi(); const cao = []; nuoi(e, w, 10, q => cao.push(1000 - q.y)); a.ok(Math.min(...cao.slice(60)) > 130); a.ok(Math.max(...cao) - Math.min(...cao.slice(60)) > 8); });
test('bị đánh thì đuổi theo, nhưng chậm hơn người chạy hết sức', () => {
  for (const k of ['lao', 'vo', 'khien', 'tach', 'no']) {
    const m = { id: 1, x: 1000 - 30, y: 1000 }, e = D.quai(k, 500, 1000), w = theGioi([m]); a.equal(e.tt, 'tuan'); D.choc(e, 1);
    nuoi(e, w, .6); a.ok(e.x > 520, k + ' không đuổi'); a.ok(D.DI[k].duoi < D.NGUOI.chay); a.ok(D.DI[k].duoi > D.DI[k].di);
  }
});
test('quái hiền thì kệ mình đi qua, quái dữ thấy là xông tới', () => {
  const m = { id: 1, x: 620, y: 1000 }, hien = D.quai('vo', 500, 1000), du = D.quai('vo', 500, 1000, { du: true }); nuoi(hien, theGioi([m]), 1.5); nuoi(du, theGioi([m]), 1.5); a.equal(hien.tt, 'tuan'); a.notEqual(du.tt, 'tuan');
});
test('chạy đủ xa thì quái bỏ cuộc, về đúng chỗ cũ', () => {
  const m = { id: 1, x: 560, y: 1000 }, e = D.quai('vo', 300, 1000), w = theGioi([m]); D.choc(e, 1); nuoi(e, w, 1); m.x = 1500; m.y = 600; let ve = false; nuoi(e, w, 6, q => { ve = ve || q.tt === 've'; }); a.ok(ve); a.equal(e.tt, 'tuan'); a.ok(Math.abs(e.x - 300) <= D.TUAN + 3); a.equal(e.giu, null);
});
test('đòn nào cũng báo trước ít nhất 0,4 giây để kịp né', () => {
  for (const k of Object.keys(Q.KIEU)) {
    const m = { id: 1, x: 640, y: 1000 }, e = D.quai(k, 560, 1000), w = theGioi([m]); D.choc(e, 1); const ev = nuoi(e, w, 9);
    const bao = ev.find(x => x.k === 'bao'), danh = ev.find(x => ['vung', 'ban', 'vung-doc', 'hoi'].includes(x.k)); a.ok(bao, k + ' không báo'); a.ok(danh, k + ' không đánh'); a.ok(danh.t - bao.t >= .4 - 1e-6, k + ' báo ' + (danh.t - bao.t));
  }
});
test('con húc: né sang bên thì nó choáng', () => {
  const m = { id: 1, x: 760, y: 1000 }, e = D.quai('lao', 500, 1000), w = theGioi([m]); D.choc(e, 1); const ev = []; let choang = false;
  for (let t = 0; t < 4 && !choang; t += D.DT) { const v = D.buocQuai(e, w); ev.push(...v); if (e.tt === 'danh') m.y = 800; choang = e.tt === 'choang'; } a.ok(choang);
  const m2 = { id: 1, x: 760, y: 1000 }, e2 = D.quai('lao', 500, 1000), w2 = theGioi([m2]); D.choc(e2, 1); let tt = ''; for (let t = 0; t < 4 && !tt; t += D.DT) { D.buocQuai(e2, w2); if (e2.tt === 'danh') e2.trung = true; if (['nghi', 'choang'].includes(e2.tt)) tt = e2.tt; } a.equal(tt, 'nghi', 'húc trúng rồi thì không choáng');
});
test('con nhảy: bóng báo chỗ rơi, bước ra khỏi bóng là thoát', () => {
  const m = { id: 1, x: 760, y: 1000 }, e = D.quai('nhay', 560, 1000), w = theGioi([m]); D.choc(e, 1); let dich = null, roi = null;
  for (let t = 0; t < 5 && !roi; t += D.DT) { const v = D.buocQuai(e, w); if (e.tt === 'bao' && dich === null) { dich = e.dich; m.x = 500; } roi = v.find(x => x.k === 'vung'); } a.ok(Math.abs(dich - 760) < 40); a.ok(Math.abs(roi.x - dich) < 5); a.ok(Math.abs(roi.x - m.x) > roi.r);
});
test('con độn thổ: chui xuống thì không đánh được, trồi lên dưới chân', () => {
  const m = { id: 1, x: 760, y: 1000 }, e = D.quai('don-tho', 560, 1000), w = theGioi([m]); D.choc(e, 1); let chui = false, roi = null; for (let t = 0; t < 6 && !roi; t += D.DT) { const v = D.buocQuai(e, w); chui = chui || e.chui; roi = v.find(x => x.k === 'vung'); } a.ok(chui); a.ok(Math.abs(roi.x - 760) < 40); a.ok(!e.chui);
});
test('con bay: sà xuống đánh rồi lại lên cao', () => {
  const m = { id: 1, x: 680, y: 1000 }, e = D.quai('bay', 560, 1000), w = theGioi([m]); D.choc(e, 1); let thap = 0; nuoi(e, w, 4, q => { thap = Math.max(thap, q.y); }); a.ok(thap > 930, 'sà tới ' + thap); let cao = 1e9; m.x = 9999; nuoi(e, w, 3, q => { cao = q.y; }); a.ok(1000 - cao > 120);
});
test('con bắn giữ khoảng cách, con kéo với tới từ xa, con ẩn hiện ra sau lưng', () => {
  const m = { id: 1, x: 640, y: 1000, h: 1 }, b = D.quai('ban', 560, 1000), w = theGioi([m]); D.choc(b, 1); nuoi(b, w, 3); a.ok(Math.abs(b.x - m.x) > 180, 'đứng sát ' + Math.abs(b.x - m.x));
  const m2 = { id: 1, x: 760, y: 1000 }, k = D.quai('keo', 480, 1000), ev = nuoi((D.choc(k, 1), k), theGioi([m2]), 4); const v = ev.find(x => x.k === 'vung'); a.ok(v.keo); a.ok(Math.abs(v.x1 - v.x0) > 250);
  const m3 = { id: 1, x: 700, y: 1000, h: 1 }, n = D.quai('an', 880, 1000), w3 = theGioi([m3]); D.choc(n, 1); let mo = false, sau = false; for (let t = 0; t < 5 && !sau; t += D.DT) { D.buocQuai(n, w3); mo = mo || n.mo; sau = n.tt === 'bao' && n.x < m3.x && !n.mo; } a.ok(mo, 'không ẩn'); a.ok(sau, 'không ra sau lưng');
});
test('con hồi máu chỉ hồi khi có đồng bọn đang đau', () => {
  const ban = { id: 9, x: 700, y: 1000, hp: 10, max: 100, song: true }, m = { id: 1, x: 520, y: 1000 }, e = D.quai('hoi', 760, 1000), w = theGioi([m]); w.ban = [ban]; D.choc(e, 1); const ev = nuoi(e, w, 5); a.ok(ev.some(x => x.k === 'hoi' && x.ai === 9));
  const e2 = D.quai('hoi', 760, 1000), w2 = theGioi([m]); ban.hp = 100; w2.ban = [ban]; D.choc(e2, 1); const ev2 = nuoi(e2, w2, 5); a.ok(!ev2.some(x => x.k === 'hoi')); a.ok(ev2.some(x => x.k === 'ban'));
});

// ---- Boss
test('boss đuổi xa hơn và nhanh hơn quái, vẫn chậm hơn người chạy hết sức', () => { a.ok(D.BOSS.duoi > Math.max(...Object.values(D.DI).map(d => d.duoi))); a.ok(D.BOSS.duoi < D.NGUOI.chay); a.ok(D.BOSS.day > 2 * D.DAY); });
test('boss thấy người là tới, đòn nào cũng báo từ 0,55 giây, đánh xong phải nghỉ để mình đánh trả', () => {
  const m = { id: 1, x: 900, y: 1000 }, e = D.quai('boss', 500, 1000), w = theGioi([m]); const loai = new Set(); let bao = null, nghi = 0, dem = 0;
  for (let t = 0; t < 60; t += D.DT) { const truoc = e.tt; m.x = 500 + 350 * Math.abs(Math.sin(t / 3)); for (const v of D.buocQuai(e, w)) { if (v.k === 'bao') { bao = t; loai.add(v.don); } if (v.k === 'vung' || v.k === 'ban') { if (bao !== null) a.ok(t - bao >= .55 - 1e-6, v.don + ' báo ' + (t - bao)); } } if (truoc !== 'nghi' && e.tt === 'nghi') { dem++; nghi = t; } if (truoc === 'nghi' && e.tt !== 'nghi') a.ok(t - nghi >= .8 - .03, 'nghỉ ' + (t - nghi)); }
  a.ok(loai.size >= 3, [...loai].join()); a.ok(dem >= 8);
});
test('boss nhảy lên bậc cao để tới chỗ mình đứng', () => { const m = { id: 1, x: 400, y: 800 }, e = D.quai('boss', 700, 1000), w = theGioi([m]); let len = false; nuoi(e, w, 12, q => { len = len || (q.y === 800 && q.x > 300 && q.x < 500); }); a.ok(len); });
test('boss còn nửa máu thì nổi giận, đánh hai đòn liền', () => {
  const dem = tile => { const m = { id: 1, x: 640, y: 1000 }, e = D.quai('boss', 500, 1000), w = theGioi([m]); e.ti = tile; let don = 0, lon = 0; for (let t = 0; t < 40; t += D.DT) { const cu = e.tt; for (const v of D.buocQuai(e, w)) if (v.k === 'bao') don++; if (cu !== 'nghi' && e.tt === 'nghi') { lon = Math.max(lon, don); don = 0; } } return lon; };
  a.equal(dem(1), 1); a.equal(dem(.4), 2);
});
test('không còn ai thì boss về chỗ', () => { const m = { id: 1, x: 900, y: 1000 }, e = D.quai('boss', 300, 1000), w = theGioi([m]); nuoi(e, w, 3); a.ok(e.x > 400); w.muc = []; nuoi(e, w, 8); a.equal(e.tt, 'tuan'); a.ok(Math.abs(e.x - 300) < 220); });
test('khung hình cần vẽ: quái nào, boss nào cũng biết mình cần mấy tư thế', () => { for (const k of [...Object.keys(Q.KIEU), 'boss']) { const t = D.TU_THE[k]; a.ok(t.length >= 4, k); a.ok(t.includes('dung') && t.includes('dau')); } });
