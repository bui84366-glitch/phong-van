// Thế giới và trận đấu, chạy theo nhịp cố định 1/60 giây. Trả về danh sách sự kiện cho phần vẽ.
(function (goc, tao) {
  if (typeof module === 'object' && module.exports) module.exports = tao();
  else goc.Tran = tao();
})(this, function () {
  'use strict';
  const DT = 1 / 60, DAT = 705, RONG = 1672;
  const MAU = {
    moc: { ten: 'Mộc nhân', hp: 50, sd: 0, hoi: 3, tam: 0 },
    xoay: { ten: 'Mộc nhân xoay', hp: 90, sd: 8, hoi: 3, tam: 125, bao: .8, nghi: 1.3 },
    cao: { ten: 'Cáo rừng', hp: 80, sd: 9, hoi: 6, tam: 80, bao: .55, nghi: 1.2, toc: 120, nhin: 260 },
    phong: { ten: 'Lãnh Phong', hp: 170, sd: 11, tam: 85, bao: .5, nghi: .9, toc: 210, nhin: 2000 },
    linh: { ten: 'Kẻ bịt mặt', hp: 110, sd: 11, tam: 85, bao: .6, nghi: 1.2, toc: 150, nhin: 520 },
    trum: { ten: 'Thầy Hắc Vân', hp: 420, sd: 18, tam: 100, bao: .65, nghi: 1, toc: 180, nhin: 2000, nem: true }
  };
  // Bậc cao để nhảy lên: hiên học viện, tảng đá, chân cổng.
  const BAC = { san: [{ a: 90, b: 590, y: 628 }], rung: [{ a: 230, b: 370, y: 495 }, { a: 1330, b: 1490, y: 495 }, { a: 495, b: 740, y: 610 }], dem: [], dau: [{ a: 90, b: 590, y: 628 }] };
  const QUAI = {
    san: [['moc', 830], ['moc', 960], ['xoay', 1150]],
    rung: [['cao', 620], ['cao', 900], ['cao', 1200], ['cao', 1430]],
    dem: [['linh', 700], ['linh', 960], ['trum', 1380]],
    dau: [['phong', 1000]]
  };
  function tao(khu, cs, o = {}) {
    let n = 1;
    return { khu, cs, t: 0, het: null, o,
      p: { x: o.x ?? 330, y: DAT, vx: 0, vy: 0, h: 1, hp: Math.min(cs.hp, o.hp ?? cs.hp), ck: Math.min(cs.ck, o.ck ?? cs.ck), st: 'dung', ts: 0, dat: true,
        cd: 0, combo: 0, ne: 0, neCd: 0, bat: 0, the: 0, bien: 0, hoi: {}, muc: null, duoi: false, com: 0 },
      e: QUAI[khu].map(([loai, x]) => ({ id: n++, loai, x, x0: x, y: DAT, h: -1, hp: MAU[loai].hp, max: MAU[loai].hp, st: 'cho', ts: .5 + n * .1, chet: 0 })),
      c: [], d: [] };
  }
  const song = e => e.hp > 0;
  function chon(w, xa = 420) {
    const p = w.p, cu = w.e.find(e => e.id === p.muc && song(e) && Math.abs(e.x - p.x) < xa + 160);
    if (cu) return cu;
    const g = w.e.filter(e => song(e) && Math.abs(e.x - p.x) < xa).sort((a, b) => Math.abs(a.x - p.x) - Math.abs(b.x - p.x))[0];
    p.muc = g ? g.id : null; return g;
  }
  function doi(w) {
    const g = w.e.filter(song).sort((a, b) => a.x - b.x); if (!g.length) return;
    w.p.muc = g[(g.findIndex(e => e.id === w.p.muc) + 1) % g.length].id;
  }
  function matMau(w, e, sat, ev, nguon) {
    if (!song(e)) return;
    sat = Math.max(1, Math.round(sat)); e.hp = Math.max(0, e.hp - sat);
    ev.push({ k: 'trung', x: e.x, y: e.y - 70, sat, loai: e.loai, nguon });
    if (e.loai !== 'trum' && e.loai !== 'xoay' && e.loai !== 'moc' && e.st !== 'danh') { e.st = 'dau'; e.ts = .22; }
    if (!e.hp) {
      e.st = 'nga'; e.chet = MAU[e.loai].hoi || Infinity; ev.push({ k: 'ha', loai: e.loai, x: e.x });
      if (w.p.muc === e.id) w.p.muc = null;
      if (w.khu === 'dau' || e.loai === 'trum') w.het = 'thang';
    }
  }
  function trungNguoi(w, sat, x, ev) {
    const p = w.p;
    if (w.het || p.bat > 0 || p.ne > 0) { if (p.ne > 0) ev.push({ k: 'ne', x: p.x, y: p.y - 100 }); return; }
    if (p.the > 0) { // thế thân đúng lúc: để lại khúc gỗ, hiện ra sau lưng địch
      p.the = 0; p.bat = 1; ev.push({ k: 'the', x: p.x, y: p.y });
      p.x = Math.max(40, Math.min(RONG - 40, x + (x > p.x ? 95 : -95))); p.h = x > p.x ? 1 : -1; p.y = DAT; p.vy = 0; return;
    }
    p.hp = Math.max(0, p.hp - Math.round(sat)); p.bat = .7; p.st = 'dau'; p.ts = .28; p.vx = (p.x < x ? -1 : 1) * 190; p.duoi = false;
    ev.push({ k: 'bi-danh', x: p.x, y: p.y - 80, sat: Math.round(sat) });
    if (!p.hp) { p.st = 'nga'; w.het = 'thua'; ev.push({ k: 'thua' }); }
  }
  function dungThuat(w, id, luat, ev) {
    const p = w.p, T = luat[id];
    if (!T || p.hoi[id] > 0 || p.st === 'dau' || w.het) return false;
    if (p.ck < T.ck) { ev.push({ k: 'thieu-ck' }); return false; }
    p.ck -= T.ck; p.hoi[id] = T.hoi; p.st = 'an'; p.ts = .28; p.duoi = false;
    if (id === 'phan') { w.c = [-85, 85].map(d => ({ x: Math.max(40, Math.min(RONG - 40, p.x + d)), y: p.y, h: p.h, t: 6 })); }
    if (id === 'bien') p.bien = 6;
    if (id === 'the') p.the = .75;
    ev.push({ k: 'thuat', id, x: p.x, y: p.y }); return true;
  }
  function buoc(w, i, thuat = {}) {
    const ev = [], p = w.p; w.t += DT;
    for (const k of ['cd', 'ne', 'neCd', 'bat', 'the', 'bien', 'com']) p[k] = Math.max(0, p[k] - DT);
    for (const k in p.hoi) p.hoi[k] = Math.max(0, p.hoi[k] - DT);
    p.ck = Math.min(w.cs.ck, p.ck + 5 * DT);
    if (p.ts > 0 && (p.ts -= DT) <= 0 && p.st !== 'nga') p.st = 'dung';
    const ban = p.st === 'dau' || p.st === 'nga' || p.st === 'an' || w.het;
    if (!ban) {
      if (i.doi) doi(w);
      if (i.thuat) dungThuat(w, i.thuat, thuat, ev);
      if (i.x) { p.duoi = false; p.h = i.x > 0 ? 1 : -1; }
      if (i.ne && !p.neCd) { p.ne = .28; p.neCd = .9; p.vx = p.h * 560; p.duoi = false; ev.push({ k: 'luot', x: p.x, y: p.y }); }
      if (i.nhay && p.dat) { p.vy = -760; p.dat = false; p.duoi = false; ev.push({ k: 'nhay' }); }
      if (i.nem && p.cd <= 0) {
        const m = chon(w, 700); if (m) p.h = m.x > p.x ? 1 : -1;
        p.cd = .55; p.st = 'nem'; p.ts = .25; w.d.push({ x: p.x + p.h * 34, y: p.y - 62, vx: p.h * 760, ta: true, sat: w.cs.sd * .8, t: 1.1 }); ev.push({ k: 'nem' });
      }
      if (i.danh) { const m = chon(w); if (m) p.duoi = true; else if (p.cd <= 0) { p.cd = .35; p.st = 'dam'; p.ts = .2; ev.push({ k: 'vung' }); } }
      if (i.giu && !p.duoi && !i.x && chon(w)) p.duoi = true;
    }
    let vao = i.x || 0;
    if (p.duoi && !ban) {
      const m = chon(w);
      if (!m) p.duoi = false;
      else {
        const d = m.x - p.x; p.h = d > 0 ? 1 : -1;
        if (Math.abs(d) > 78) vao = p.h;
        else if (p.cd <= 0) {
          p.combo = (p.combo + 1) % 3; p.cd = p.combo === 0 ? .55 : .34; p.st = p.combo === 0 ? 'da' : 'dam'; p.ts = .22;
          if (Math.abs(m.y - p.y) < 120) matMau(w, m, w.cs.sd * (p.combo === 0 ? 1.5 : 1), ev, 'tay');
          p.bien = 0; if (!i.giu) p.duoi = false;
        }
      }
    }
    if (p.ne <= 0) p.vx = ban ? p.vx * .86 : vao * 265;
    const yCu = p.y;
    p.x = Math.max(36, Math.min(RONG - 36, p.x + p.vx * DT)); p.vy += 2050 * DT; p.y += p.vy * DT; p.dat = false;
    if (!i.xuong) for (const b of BAC[w.khu]) if (p.vy >= 0 && yCu <= b.y + 1 && p.y >= b.y && p.x > b.a && p.x < b.b) { p.y = b.y; p.vy = 0; p.dat = true; }
    if (p.y >= DAT) { p.y = DAT; p.vy = 0; p.dat = true; }

    for (const c of w.c) c.t -= DT;
    w.c = w.c.filter(c => c.t > 0);
    for (const e of w.e) {
      const M = MAU[e.loai];
      if (!song(e)) { if ((e.chet -= DT) <= 0) { e.hp = e.max; e.x = e.x0; e.st = 'cho'; e.ts = .6; ev.push({ k: 'hien', x: e.x }); } continue; }
      if (!M.sd || w.het) { if (e.ts > 0 && (e.ts -= DT) <= 0) e.st = 'cho'; continue; }
      // Phân thân cơ bản chỉ là ảo ảnh: nhử được địch, không gây sát thương.
      const nham = [...w.c.map(c => ({ x: c.x, y: c.y, c })), { x: p.x, y: p.y }].sort((a, b) => Math.abs(a.x - e.x) - Math.abs(b.x - e.x))[0];
      const d = nham.x - e.x, xa = Math.abs(d), bi = p.bien > 0 && !nham.c;
      e.ts -= DT;
      if (e.st === 'dau') { if (e.ts <= 0) { e.st = 'cho'; e.ts = .25; } }
      else if (e.st === 'bao') {
        if (e.ts <= 0) {
          e.st = 'danh'; e.ts = .25;
          if (e.nem) { w.d.push({ x: e.x + e.h * 40, y: DAT - 60, vx: e.h * 520, ta: false, sat: M.sd * .8, t: 2, to: true, tu: e.x }); ev.push({ k: 'nem' }); }
          else {
            ev.push({ k: 'vung', x: e.x });
            for (const c of w.c) if (Math.abs(c.x - e.x) < M.tam + 25) { c.t = 0; ev.push({ k: 'tan', x: c.x, y: c.y }); }
            if (Math.abs(p.x - e.x) < M.tam + 18 && e.y - p.y < 62) trungNguoi(w, M.sd, e.x, ev);
          }
        }
      } else if (e.st === 'danh') { if (e.ts <= 0) { e.st = 'cho'; e.ts = M.nghi; } }
      else if (bi) e.st = 'cho';
      else {
        const thay = e.loai === 'xoay' ? xa < M.tam : xa < M.nhin;
        if (e.loai !== 'xoay' && xa > 6) e.h = d > 0 ? 1 : -1;
        if (thay && e.ts <= 0 && (xa < M.tam || (M.nem && xa > 260))) { e.st = 'bao'; e.nem = !!M.nem && xa > 260; e.ts = M.bao; ev.push({ k: 'bao', x: e.x }); }
        else if (thay && M.toc && xa > M.tam * .8) { e.st = 'chay'; e.x += e.h * M.toc * DT; }
        else e.st = 'cho';
      }
    }
    for (const q of w.d) {
      q.x += q.vx * DT; q.t -= DT;
      if (q.ta) { const m = w.e.find(e => song(e) && Math.abs(e.x - q.x) < 34 && q.y > e.y - 135); if (m) { q.t = 0; matMau(w, m, q.sat, ev, 'nem'); } }
      else {
        const c = w.c.find(c => Math.abs(c.x - q.x) < 26);
        if (c) { c.t = 0; q.t = 0; ev.push({ k: 'tan', x: c.x, y: c.y }); }
        else if (Math.abs(p.x - q.x) < 30 && p.y > q.y - 10) { q.t = 0; trungNguoi(w, q.sat, q.tu, ev); }
      }
    }
    w.d = w.d.filter(q => q.t > 0);
    return ev;
  }
  function anCom(w) { const p = w.p; if (p.com > 0 || w.het || (p.hp >= w.cs.hp && p.ck >= w.cs.ck)) return false; p.com = 3; p.hp = Math.min(w.cs.hp, p.hp + 50); p.ck = Math.min(w.cs.ck, p.ck + 30); return true; }
  return { DT, DAT, RONG, MAU, BAC, tao, buoc, chon, anCom };
});
