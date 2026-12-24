// Di chuyển: người chạy nhảy như ninja trong phim, quái và boss đi lại kiểu NRO.
// Tệp này chỉ quyết định đứng ở đâu, lúc nào ra đòn, đòn rơi vào đâu. Máu và thuật nằm ở tran.js.
(function (goc, tao) {
  if (typeof module === 'object' && module.exports) module.exports = tao();
  else goc.DiChuyen = tao();
})(this, function () {
  'use strict';
  const DT = 1 / 60, G = 2600, O = 67; // O: một ô đất, bằng nửa người. NRO dùng ô 24 điểm ảnh.
  // tốc độ tính bằng điểm ảnh mỗi giây, thời gian bằng giây
  const NGUOI = { chay: 300, tang: 2800, ham: 3600, nhay: 1110, hut: .1, dem: .12, ne: 640, neGiay: .26, neCho: .9, leo: 380, leoTon: 14, nuocTon: 4, rong: 20 };
  const kep = (x, a, b) => Math.max(a, Math.min(b, x)), dau = x => x > 0 ? 1 : x < 0 ? -1 : 0;

  // ---- Bản đồ. bac: chỗ đứng (day: nền đất, không rơi qua). vach: vách đá, chan 1 là chặn người đi sang phải. cay: thân cây. nuoc: mặt hồ.
  const bacTai = (san, x, y) => san.bac.find(b => x >= b.a && x <= b.b && Math.abs(b.y - y) < 2) || null;
  function chamBac(san, x, tu, den, qua) { let g = null; for (const b of san.bac) if (x >= b.a && x <= b.b && tu <= b.y + .5 && den >= b.y && b.y !== qua && (!g || b.y < g.y)) g = b; return g; }
  const nuocTai = (san, x) => (san.nuoc || []).find(n => x > n.a && x < n.b) || null;

  // ---- Người
  const nguoi = (x, y) => ({ x, y, vx: 0, vy: 0, h: 1, dat: false, leo: null, nuoc: false, chim: false, cham: 0, hut: 0, dem: 0, ne: 0, neCd: 0, qua: null, quaT: 0, ck: 0, den: null });
  // i: x hướng đi, nhay vừa bấm nhảy, giuNhay đang giữ nhảy, len đang giữ lên, xuong đang giữ xuống, ne vừa bấm né. biet: đã học chạy trên cây, trên nước chưa.
  function buocNguoi(p, i, san, biet = {}) {
    const ev = [], N = NGUOI, x = i.x || 0, nhanh = (p.nhanh || 1) * (p.chim ? .5 : 1);
    p.hut = p.dat ? N.hut : Math.max(0, p.hut - DT); p.dem = i.nhay ? N.dem : Math.max(0, p.dem - DT);
    p.neCd = Math.max(0, p.neCd - DT); p.ne = Math.max(0, p.ne - DT);
    if ((p.quaT -= DT) <= 0) p.qua = null;
    if (x) p.h = dau(x);
    if (i.ne && p.neCd <= 0) { p.ne = N.neGiay; p.neCd = N.neCho; p.vx = p.h * N.ne; p.vy = 0; p.leo = null; ev.push({ k: 'luot', x: p.x, y: p.y }); }
    if (p.ne <= 0) {
      const muon = x * N.chay * nhanh, buoc = (x ? N.tang : N.ham) * (p.dat || p.chim ? 1 : .8) * DT;
      p.vx = Math.abs(muon - p.vx) <= buoc ? muon : p.vx + dau(muon - p.vx) * buoc;
    }
    // Nhảy: bấm sớm hay hụt chân một chút vẫn tính, bấm nhẹ thì nhảy thấp.
    if (p.dem > 0 && (p.hut > 0 || p.leo || p.chim)) {
      if (p.leo === 'vach') p.vx = -p.cham * N.chay;
      p.vy = p.chim ? -620 : -N.nhay * (p.caoNhay || 1); p.dem = p.hut = 0; p.dat = false; p.leo = null; p.bat = true; ev.push({ k: 'nhay', x: p.x, y: p.y });
    }
    if (p.bat && !i.giuNhay && p.vy < -200) { p.vy *= .45; p.bat = false; }
    if (p.vy >= 0) p.bat = false;
    // Chạy lên cây, lên vách bằng chakra dưới bàn chân.
    const cay = i.len && (san.cay || []).find(c => p.x > c.a && p.x < c.b && p.y > c.tren + 2 && p.y <= c.duoi + 2);
    const vach = p.cham && x === p.cham && (i.len || i.giuNhay) && (san.vach || []).find(v => v.chan === p.cham && Math.abs(p.x + p.cham * N.rong - v.x) < 2 && p.y > v.tren);
    const leo = biet.cay && p.ck > 0 && !p.bat && p.ne <= 0 && (vach || cay);
    if (leo) {
      if (!p.leo) ev.push({ k: 'leo', x: p.x, y: p.y });
      p.leo = vach ? 'vach' : 'cay'; p.ck = Math.max(0, p.ck - N.leoTon * DT); p.vy = -N.leo; p.y += p.vy * DT; p.dat = false; if (!vach) p.vx *= .5;
      if (p.y <= leo.tren) { p.y = leo.tren; p.vy = 0; p.dat = true; if (vach) p.x += p.cham * (N.rong + 6); p.leo = null; p.cham = 0; return ev; }
    } else {
      p.leo = null;
      if (i.xuong && p.dat) { const b = bacTai(san, p.x, p.y); if (b && !b.day) { p.qua = b.y; p.quaT = .25; p.dat = false; } }
      const cu = p.y; if (p.ne <= 0) { p.vy += (p.chim ? 700 : p.nheNhang ? G * .55 : G) * DT; if (p.chim) p.vy = Math.min(p.vy, 150); p.y += p.vy * DT; }
      const datCu = p.dat; p.dat = false; p.nuoc = false;
      if (p.vy >= 0) {
        const b = chamBac(san, p.x, cu, p.y, p.qua), n = nuocTai(san, p.x);
        if (b) { p.y = b.y; p.vy = 0; p.dat = true; }
        else if (n && biet.nuoc && p.ck > 0 && !i.xuong && cu <= n.y + .5 && p.y >= n.y) { p.y = n.y; p.vy = 0; p.dat = p.nuoc = true; p.ck = Math.max(0, p.ck - N.nuocTon * DT); }
        else if (n && p.y >= n.day) { p.y = n.day; p.vy = 0; p.dat = true; }
        if (p.dat && !datCu) ev.push({ k: 'cham-dat', x: p.x, y: p.y });
      }
      const n = nuocTai(san, p.x), chim = !!n && !p.nuoc && p.y > n.y + 2; if (chim && !p.chim) ev.push({ k: 'tom', x: p.x, y: n.y }); p.chim = chim;
    }
    // Đi ngang và vách chặn.
    const cuX = p.x; p.x += p.vx * DT; p.cham = 0;
    for (const v of san.vach || []) {
      if (p.y <= v.tren + 1 || p.y - 60 >= v.duoi) continue;
      if (v.chan === 1 && cuX + N.rong <= v.x + 1 && p.x + N.rong >= v.x) { p.x = v.x - N.rong; if (x > 0) p.cham = 1; p.vx = 0; }
      if (v.chan === -1 && cuX - N.rong >= v.x - 1 && p.x - N.rong <= v.x) { p.x = v.x + N.rong; if (x < 0) p.cham = -1; p.vx = 0; }
    }
    p.x = kep(p.x, N.rong + 2, san.rong - N.rong - 2);
    return ev;
  }
  // Chạm vào bản đồ hoặc bấm đánh khi còn xa thì tự chạy tới, như NRO. Hai giây không gần thêm thì thôi.
  function tuDi(p, san) {
    const d = p.den, i = {}; if (!d) { p.dg = null; return i; }
    i.giuNhay = true;
    if (!p.dg || p.dg.d !== d) p.dg = { d, gan: 1e9, t: 0 };
    const dx = d.x - p.x, len = p.y - d.y, xa = Math.abs(dx) + Math.abs(len), dung = d.dung || 14;
    if (xa < p.dg.gan - 10) { p.dg.gan = xa; p.dg.t = 0; } else p.dg.t += DT;
    if ((Math.abs(dx) <= dung && Math.abs(len) < 45 && (p.dat || d.dung)) || p.dg.t > 2) { p.den = null; return i; }
    if (Math.abs(dx) > dung) i.x = dau(dx);
    const cao = NGUOI.nhay ** 2 / 2 / G - 12;
    if (len > 45) {
      const b = san.bac.filter(b => d.x >= b.a - 40 && d.x <= b.b + 40 && b.y >= d.y - 45 && b.y < p.y - 20).sort((u, v) => v.y - u.y)[0], ngang = b ? Math.max(b.a - p.x, p.x - b.b, 0) : 1e9;
      i.len = true;
      if (p.dat && ((b && p.y - b.y <= cao && ngang < 110) || p.cham)) i.nhay = true;
    } else if (len < -45 && p.dat && Math.abs(dx) < 220) i.xuong = true;
    return i;
  }

  // ---- Quái. TUAN: mỗi bên đi được bao xa quanh chỗ đứng, lấy đúng tỉ lệ tầm đi 33 trên ô 24 của NRO.
  const TUAN = Math.round(33 / 24 * O), DAY = 440, NHIN = 250;
  // di: lúc thong thả. duoi: lúc đuổi. tam: đứng cách bao xa thì ra đòn. giu: khoảng cách muốn giữ. bao: báo trước. nghi: đứng thở sau đòn.
  const DI = {
    dung: { di: 0, duoi: 0, tam: 125, bao: .7, nghi: 1.2 }, lao: { di: 45, duoi: 150, tam: 330, bao: .65, nghi: 1 }, vo: { di: 60, duoi: 215, tam: 130, bao: .45, nghi: 1.1 },
    ban: { di: 45, duoi: 150, tam: 440, giu: 300, bao: .55, nghi: 1.4 }, nhay: { di: 40, duoi: 130, tam: 300, bao: .7, nghi: 1.1 }, 'don-tho': { di: 35, duoi: 190, tam: 380, bao: .95, nghi: 1.3 },
    bay: { di: 70, duoi: 170, tam: 260, cao: 185, bao: .55, nghi: 1.3 }, no: { di: 50, duoi: 205, tam: 95, bao: .5, nghi: 1 }, tach: { di: 50, duoi: 180, tam: 100, bao: .5, nghi: 1 },
    khien: { di: 40, duoi: 140, tam: 105, bao: .55, nghi: 1.3 }, hoi: { di: 40, duoi: 165, tam: 420, giu: 320, bao: .9, nghi: 1.6 }, an: { di: 55, duoi: 230, tam: 100, bao: .5, nghi: 1.4 },
    keo: { di: 40, duoi: 120, tam: 380, bao: .6, nghi: 1.4 }, doc: { di: 35, duoi: 130, tam: 300, bao: .6, nghi: 1.5 }
  };
  const BOSS = { di: 75, duoi: 255, tuan: 200, nhin: 620, day: 950, tam: 700 };
  // Bốn đòn chung của boss. Mánh riêng của từng boss chồng thêm ở tran.js.
  const DON = { chem: { gan: 0, xa: 150, bao: .6, nghi: .95 }, lao: { gan: 0, xa: 560, bao: .75, nghi: 1.1 }, nhay: { gan: 90, xa: 620, bao: .85, nghi: 1.2 }, nem: { gan: 240, xa: 700, bao: .6, nghi: .9 } };
  // Mỗi con quái chỉ cần bốn hình, phần nhún nhảy do mã làm. Boss cần tám hình.
  const TU_THE = Object.fromEntries(Object.keys(DI).map(k => [k, ['dung', 'di', 'danh', 'dau']])); TU_THE.boss = ['dung', 'di-1', 'di-2', 'bao', 'chem', 'lao', 'nhay', 'dau'];

  const tra = e => e.kieu === 'boss' ? BOSS : DI[e.kieu];
  function quai(kieu, x, y, o = {}) {
    const cao = kieu === 'bay' ? DI.bay.cao : 0;
    return { kieu, x, y: y - cao, x0: x, y0: y, vx: 0, vy: 0, h: o.h || -1, tt: 'tuan', ts: .5, giu: null, du: !!o.du, dat: true, mo: false, chui: false, dich: null, den: null, ti: 1, t: 0, don: null, lien: 0, cho: 0, trung: false, nhip: 1 };
  }
  function choc(e, id) { if (e.tt === 'tuan' || e.tt === 've') { e.tt = 'duoi'; e.ts = .12; e.giu = id; e.cho = 0; } else if (e.giu === null) e.giu = id; }
  const vao = (e, tt, ts) => { e.tt = tt; e.ts = ts; e.td = 0; };
  // Khoảng đất con quái được đi, tính theo bậc đang đứng.
  function mep(e, san, le = 26) { const b = bacTai(san, e.x, e.kieu === 'bay' ? e.y0 : e.y) || bacTai(san, e.x0, e.y0) || { a: 0, b: san.rong }; return [Math.min(b.a + le, b.b), Math.max(b.b - le, b.a)]; }
  function toi(e, x, toc, san) { const [a, b] = mep(e, san), dich = kep(x, a, b), dx = dich - e.x, buoc = toc * e.nhip * DT; if (Math.abs(dx) <= buoc) { e.x = dich; e.vx = 0; return true; } e.x += dau(dx) * buoc; e.vx = dau(dx) * toc; e.h = dau(dx); return false; }
  const tron = (e, x, y, r, them) => ({ k: 'vung', x, y, r, ...them });
  const truoc = (e, dai, them) => ({ k: 'vung', x0: Math.min(e.x - e.h * 20, e.x + e.h * dai), x1: Math.max(e.x - e.h * 20, e.x + e.h * dai), y0: e.y - 125, y1: e.y + 12, ...them });
  const dan = (e, m, toc, them) => { const y = e.y - 60, dx = m.x - e.x, dy = m.y - 55 - y, d = Math.hypot(dx, dy) || 1; return { k: 'ban', x: e.x + e.h * 34, y, vx: dx / d * toc, vy: dy / d * toc, ...them }; };
  function nhayToi(e, x, y, T, cao) { e.bay = { x0: e.x, y0: e.y, x1: x, y1: y, t: 0, T, cao }; e.h = dau(x - e.x) || e.h; }
  function dangNhay(e) { const n = e.bay; n.t += DT; const s = Math.min(1, n.t / n.T); e.x = n.x0 + (n.x1 - n.x0) * s; e.y = n.y0 + (n.y1 - n.y0) * s - 4 * n.cao * s * (1 - s); if (s >= 1) { e.y = n.y1; e.bay = null; return true; } return false; }

  function tuan(e, w, d) {
    const r = d.tuan || TUAN;
    if (e.den === null) { if (e.ts > 0 || !d.di) { e.vx = 0; return; } const [a, b] = mep(e, w.san), ben = e.x > e.x0 ? -1 : 1; e.den = kep(e.x0 + ben * r * (.55 + .45 * w.r()), Math.max(a, e.x0 - r), Math.min(b, e.x0 + r)); }
    if (toi(e, e.den, d.di, w.san)) { e.den = null; e.ts = .5 + w.r() * 1.1; }
  }
  function gan(e, w, xa) { return w.muc.filter(m => !m.an && Math.abs(m.x - e.x) < xa && Math.abs(m.y - e.y0) < (e.kieu === 'boss' ? 420 : 130)).sort((a, b) => Math.abs(a.x - e.x) - Math.abs(b.x - e.x))[0] || null; }
  const dauHieu = (e, ev, bao, don) => { e.don = don; e.trung = false; vao(e, 'bao', bao); ev.push({ k: 'bao', don, x: e.x, y: e.y }); };

  function duoi(e, m, w, d, ev) {
    const boss = e.kieu === 'boss', xaNha = boss ? BOSS.day : DAY + d.tam;
    if (!m || Math.abs(m.x - e.x0) > xaNha || Math.abs(m.x - e.x) > xaNha) { e.mo = false; vao(e, 've', 0); return; }
    const dx = m.x - e.x, xa = Math.abs(dx), lech = Math.abs(m.y - (e.kieu === 'bay' ? e.y0 : e.y)), h = dau(dx) || e.h;
    if (boss) return boss1(e, m, w, xa, lech, h, ev);
    const xaTay = ['ban', 'bay', 'keo', 'doc', 'hoi', 'nhay'].includes(e.kieu);
    if (lech > (xaTay ? 260 : 100)) { e.cho += DT; toi(e, m.x - h * 60, d.duoi, w.san); if (e.cho > 3) { e.mo = false; vao(e, 've', 0); } return; }
    e.cho = 0;
    if (e.kieu === 'an') { // ẩn mình, vòng ra sau lưng rồi mới hiện ra
      e.mo = true; const sau = m.x - (m.h || 1) * 78, toiNoi = toi(e, sau, d.duoi, w.san);
      if (e.ts <= 0 && (toiNoi || Math.abs(e.x - sau) < 14)) { e.mo = false; e.h = dau(m.x - e.x) || 1; e.vx = 0; dauHieu(e, ev, d.bao, e.kieu); }
      return;
    }
    const dau2 = e.kieu === 'hoi' && w.ban.find(b => b.song !== false && b.hp < b.max * .7 && b.id !== e.id && Math.abs(b.x - e.x) < 420);
    if (dau2) { e.h = dau(dau2.x - e.x) || e.h; e.vx = 0; if (e.ts <= 0) { e.dich = dau2.id; dauHieu(e, ev, d.bao, 'hoi-ban'); } return; }
    if (d.giu && xa < d.giu * .7 && e.cho2 !== true) { // lùi ra rồi mới bắn, hết đường lùi thì bắn luôn
      const [a, b] = mep(e, w.san); e.lui = (e.lui || 0) + DT; toi(e, e.x - h * 200, d.duoi, w.san); e.h = h; if (e.lui > 1.3 || e.x <= a + 1 || e.x >= b - 1) e.cho2 = true; return;
    }
    if (xa <= d.tam && e.ts <= 0) { e.h = h; e.vx = 0; e.lui = 0; e.cho2 = false; if (e.kieu === 'nhay') { const [a, b] = mep(e, w.san); e.dich = kep(m.x, a, b); } if (e.kieu === 'don-tho') e.chui = true; dauHieu(e, ev, d.bao, e.kieu); return; }
    if (xa > d.tam * .85) toi(e, m.x - h * d.tam * .7, d.duoi, w.san); else e.vx = 0;
    e.h = h;
  }
  // Boss đuổi theo người, chọn đòn theo khoảng cách, không đánh hai lần liền cùng một đòn khi còn đòn khác.
  function boss1(e, m, w, xa, lech, h, ev) {
    if (e.ts <= 0) {
      let ds = Object.keys(DON).filter(k => xa >= DON[k].gan && xa <= DON[k].xa && (!e.donCo || e.donCo.includes(k)));
      if (lech > 80) ds = xa < 700 ? ['nhay'] : [];
      if (ds.length > 1) ds = ds.filter(k => k !== e.donCu);
      if (ds.length) {
        const k = ds[Math.floor(w.r() * ds.length)]; e.donCu = k; e.h = h; e.vx = 0;
        if (k === 'nhay') { const b = chamBac(w.san, m.x, m.y - 8, m.y + 400, null) || bacTai(w.san, e.x, e.y); e.dich = { x: b ? kep(m.x, Math.min(b.a + 26, b.b), Math.max(b.b - 26, b.a)) : m.x, y: b ? b.y : e.y }; }
        dauHieu(e, ev, DON[k].bao * (e.ti < .5 ? .85 : 1) < .55 ? .55 : DON[k].bao * (e.ti < .5 ? .85 : 1), k); return;
      }
    }
    if (xa > 110) toi(e, m.x - h * 95, BOSS.duoi * (e.ti < .5 ? 1.1 : 1), w.san); else e.vx = 0;
    e.h = h;
  }

  // Mỗi kiểu một cách ra đòn. Trả về true khi đánh xong.
  const DANH = {
    dung: (e, m, w, ev) => { if (!e.td) ev.push(tron(e, e.x, e.y - 60, 115, { luc: 1 })); return e.td > .45; },
    lao: (e, m, w, ev) => { const [a, b] = mep(e, w.san, 20); e.x = kep(e.x + e.h * 560 * DT, a, b); e.vx = e.h * 560; if (!e.trung) ev.push({ ...truoc(e, 46), lien: true, luc: 1.2 }); const het = e.x <= a || e.x >= b; if (e.trung || het || e.td > .75) { e.vx = 0; if (!e.trung) { vao(e, 'choang', het ? 1.6 : 1.1); return false; } return true; } return false; },
    vo: (e, m, w, ev) => { const [a, b] = mep(e, w.san), n = e.td < .28 ? 0 : 1, t = e.td - n * .28; if (t < .16) { e.x = kep(e.x + e.h * 360 * DT, a, b); e.vx = e.h * 360; } else e.vx = 0; if (Math.abs(t - .1) < DT / 2) { e.trung = false; ev.push({ ...truoc(e, 74), luc: .6 }); } return e.td > .6; },
    ban: (e, m, w, ev) => { if (!e.td && m) ev.push(dan(e, m, 420, { luc: .9 })); return e.td > .3; },
    nhay: (e, m, w, ev) => { if (!e.td) nhayToi(e, e.dich, e.y, .58, 190); if (dangNhay(e)) { ev.push(tron(e, e.x, e.y - 20, 105, { luc: 1.2, giang: true })); return true; } return false; },
    'don-tho': (e, m, w, ev) => { if (!e.td) { e.chui = false; ev.push(tron(e, e.x, e.y - 40, 82, { luc: 1.2, tung: true })); } return e.td > .4; },
    bay: (e, m, w, ev) => { const s = e.td / .36; if (!e.td) e.sa = { x: e.x, y: e.y }; if (s < 1) { e.x = e.sa.x + (e.dich.x - e.sa.x) * s; e.y = e.sa.y + (e.dich.y - e.sa.y) * s * s; e.vx = e.h * 400; } else if (e.sa) { e.x = e.dich.x; e.y = e.dich.y; ev.push(tron(e, e.x, e.y, 62, { luc: 1 })); e.sa = null; } else e.y += (e.y0 - DI.bay.cao - e.y) * 5 * DT; return e.td > .85; },
    no: (e, m, w, ev) => { if (!e.td) ev.push({ ...truoc(e, 92), luc: 1 }); return e.td > .3; },
    keo: (e, m, w, ev) => { if (!e.td) ev.push({ ...truoc(e, 390), luc: .5, keo: true }); return e.td > .45; },
    doc: (e, m, w, ev) => { if (!e.td && m) ev.push({ k: 'vung-doc', x: kep(m.x, 20, w.san.rong - 20), y: m.y, tu: { x: e.x, y: e.y - 60 }, r: 78, luc: .4 }); return e.td > .35; },
    hoi: (e, m, w, ev) => { if (!e.td && m) ev.push(dan(e, m, 330, { luc: .6 })); return e.td > .35; },
    'hoi-ban': (e, m, w, ev) => { if (!e.td) ev.push({ k: 'hoi', ai: e.dich, x: e.x, y: e.y }); return e.td > .4; },
    // đòn của boss
    'boss-chem': (e, m, w, ev) => { const [a, b] = mep(e, w.san); if (e.td < .12) e.x = kep(e.x + e.h * 330 * DT, a, b); if (!e.td) ev.push({ ...truoc(e, 175), luc: 1, don: 'chem' }); return e.td > .35; },
    'boss-lao': (e, m, w, ev) => { const [a, b] = mep(e, w.san, 30); e.x = kep(e.x + e.h * 660 * DT, a, b); e.vx = e.h * 660; if (!e.trung) ev.push({ ...truoc(e, 62), lien: true, luc: 1.1, don: 'lao' }); if (e.td > .72 || e.x <= a || e.x >= b) { e.vx = 0; return true; } return false; },
    'boss-nhay': (e, m, w, ev) => { if (!e.td) nhayToi(e, e.dich.x, e.dich.y, .62, 230); if (dangNhay(e)) { ev.push(tron(e, e.x, e.y - 20, 140, { luc: 1.3, giang: true, don: 'nhay' })); return true; } return false; },
    'boss-nem': (e, m, w, ev) => { if (!e.td && m) for (const g of [-.22, 0, .22]) { const q = dan(e, m, 470, { luc: .6, don: 'nem' }), c = Math.cos(g), s = Math.sin(g); ev.push({ ...q, vx: q.vx * c - q.vy * s, vy: q.vx * s + q.vy * c }); } return e.td > .35; }
  };
  DANH.tach = DANH.khien = DANH.an = DANH.no;

  function buocQuai(e, w) {
    const ev = [], d = tra(e), boss = e.kieu === 'boss', m = w.muc.find(x => x.id === e.giu && !x.an) || null; e.t += DT; e.ts -= DT;
    if ((e.du || boss) && e.tt === 'tuan') { const g = gan(e, w, boss ? BOSS.nhin : NHIN); if (g) { choc(e, g.id); return ev; } }
    if (e.tt === 'tuan') tuan(e, w, d);
    else if (e.tt === 'duoi') duoi(e, m, w, d, ev);
    else if (e.tt === 'bao') {
      e.vx = 0;
      if (e.don === 'don-tho' && m && e.ts > .42) { const [a, b] = mep(e, w.san); e.x = kep(e.x + kep(m.x - e.x, -460 * DT, 460 * DT), a, b); }
      if (e.don === 'bay' && m && e.ts > .2) { e.dich = { x: m.x, y: m.y - 45 }; e.h = dau(m.x - e.x) || e.h; }
      // Boss lùi lại lấy đà rồi mới lao, nên đứng sát vẫn đọc được đòn.
      if (boss && e.don === 'lao' && e.ts > .25) { const [a, b] = mep(e, w.san, 30); e.x = kep(e.x - e.h * 150 * DT, a, b); }
      if (e.ts <= 0) vao(e, 'danh', 0);
    }
    if (e.tt === 'danh') {
      const xong = DANH[boss ? 'boss-' + e.don : e.don](e, m, w, ev); if (e.tt === 'danh') e.td += DT;
      if (xong) { // boss nổi giận thì ra hai đòn liền mới nghỉ
        e.vx = 0; e.lien++; if (boss && e.ti < .5 && e.lien < 2 && m) { vao(e, 'duoi', 0); } else { e.lien = 0; vao(e, 'nghi', (boss ? DON[e.don].nghi : d.nghi) + DT); }
      }
    } else if (e.tt === 'nghi') { e.vx = 0; if (e.ts <= 0) vao(e, 'duoi', boss ? .3 + w.r() * .6 : 0); }
    else if (e.tt === 'choang' || e.tt === 'dau') { const [a, b] = [22, w.san.rong - 22]; e.x = kep(e.x + e.vx * DT, a, b); e.vx *= .9; if (Math.abs(e.vx) < 4) e.vx = 0; if (e.ts <= 0) vao(e, 'duoi', .15); }
    else if (e.tt === 've') {
      e.cho += DT; const xong = toi(e, e.x0, d.duoi * 1.15 || 1, w.san);
      if (xong && Math.abs(e.x - e.x0) < 3 && Math.abs(e.y - (e.kieu === 'bay' ? e.y0 - d.cao : e.y0)) < 30 || e.cho > 7) { e.x = e.x0; e.y = e.kieu === 'bay' ? e.y0 - d.cao : e.y0; e.giu = null; e.cho = 0; e.den = null; e.lien = 0; vao(e, 'tuan', .6); ev.push({ k: 've-cho', x: e.x, y: e.y }); }
    }
    // Rơi xuống khi bị hất khỏi mép, con bay thì lượn lên xuống.
    if (e.kieu === 'bay') { if (e.tt !== 'danh') { const cao = e.y0 - d.cao + Math.sin(e.t * 3) * 11; e.y += (cao - e.y) * Math.min(1, 6 * DT); } }
    else if (!e.bay) { const cu = e.y; e.vy += G * DT; e.y += e.vy * DT; const b = e.vy >= 0 && chamBac(w.san, e.x, cu, e.y, null); e.dat = !!b; if (b) { e.y = b.y; e.vy = 0; } else if (e.y > w.san.cao + 200) { e.x = e.x0; e.y = e.y0; e.vy = 0; } }
    return ev;
  }
  return { DT, G, O, NGUOI, TUAN, DAY, NHIN, DI, BOSS, DON, TU_THE, nguoi, buocNguoi, tuDi, quai, choc, buocQuai, bacTai, chamBac, nuocTai, mep, kep, dau };
});
