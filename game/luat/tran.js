// Một bước trận đúng 1/60 giây. Chỉ tính luật, không đọc bàn phím, đồng hồ hay vẽ hình.
(function (goc, lap) {
  if (typeof module === 'object' && module.exports) module.exports = lap(require('./di-chuyen.js'), require('./thuat.js'), require('./quai.js'), require('./suc-manh.js'));
  else goc.Tran = lap(goc.DiChuyen, goc.Thuat, goc.Quai, goc.SucManh);
})(this, function (D, T, Q, M) {
  'use strict';
  const { DT, kep, dau } = D;
  const giam = t => t > DT + 1e-9 ? t - DT : 0;
  const xa = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const con = q => q.hp > 0 && !q.chui;
  const thay = q => con(q) && !q.mo;
  function gan(ds, p, loc = thay) {
    let m = null, d = Infinity;
    for (const q of ds) if (loc(q) && xa(p, q) < d) { m = q; d = xa(p, q); }
    return m;
  }
  function bao(w, k, ai, them = {}) {
    w.ev.push({ k, ai: ai.id, x: ai.x, y: ai.y, ...them });
  }

  function tao({ san, x, y, sm = M.DAU, thuat = {}, o = [], he = [], toc, hat = 1, com = 3 }) {
    const { hp, ck, sd } = M.chuan(sm);
    const p = { ...D.nguoi(x, y), id: 'toi', dat: !!D.bacTai(san, x, y), sm, hp, hpMax: hp, ck, ckMax: ck, sd,
      thuat: { ...thuat }, o: o.slice(0, T.O_THUAT), he, toc, com, comCd: 0, diem: 0,
      muc: null, lenh: null, ket: null, hoi: {}, hieu: {}, an: 0, the: 0, cuong: 0, bat: 0,
      danh: 0, cho: 0, lien: 0, nhip: 0, nap: false, ngat: 0 };
    return { p, san, t: 0, r: Q.hat(String(hat)), dem: 0, ev: [], q: [], d: [], c: [], b: [], v: [],
      biet: { cay: !!thuat['chay-cay'], nuoc: !!thuat['chay-nuoc'] } };
  }

  function khoiTao(o, id) {
    const { kieu, x, y, sm, bac = 'thuong', ma, boss = false } = o;
    const s = boss ? Q.sucBoss(ma, o.nguoi) : M.quai(sm, bac);
    return { ...D.quai(kieu, x, y, o), id, ma, ten: o.ten || kieu, he: o.he, sm, bac, boss, chang: o.chang,
      max: s.hp, hp: s.hp, sat: s.sat, song: true, hieu: {}, khang: 0, vaoSan: .2, gian: false, tach: false, goc: o };
  }
  function them(w, o) {
    const q = khoiTao({ ...o }, ++w.dem);
    w.q.push(q);
    return q;
  }
  function themQuai(w, ma, x, y) {
    const q = Q.QUAI[ma];
    return them(w, { ...q, ma, x, y, sm: M.CHANG.find(c => c.id === q.chang).sm, mocLai: true });
  }
  // Bốn đòn chung. Luật cốt truyện riêng của mỗi trùm còn phụ thuộc bản đồ và nhiệm vụ.
  function themBoss(w, ma, x, y, nguoi) {
    const b = Q.BOSS[ma];
    return them(w, { ma, ten: b.ten, chang: b.chang, kieu: 'boss', sm: b.sm, bac: 'trum', boss: true, x, y, nguoi });
  }

  const TRANG_THAI = {
    chay: { t: 3, dot: .12 }, doc: { t: 5, dot: .08 },
    cham: { t: 3, toc: .5 }, te: { t: 1.4, toc: .25 }, lun: { t: 2, toc: .18 },
    choang: { t: 1.2, ngat: true }, troi: { t: 1.8, ngat: true }, hat: { t: .45, ngat: true },
    mu: { t: 3 }, ao: { t: 3 }, hut: { t: 0 }
  };
  function gay(w, q, h, sat, luc = 1) {
    const luat = TRANG_THAI[h], p = w.p;
    if (!luat || !con(q)) return;
    const kien = q.boss && (luat.ngat || luat.toc || h === 'ao');
    if (kien && q.khang > 0) return;
    const t = luat.t * luc * (kien ? .25 : 1);
    if (kien) q.khang = 6 + t;
    if (h === 'hut') p.ck = Math.min(p.ckMax, p.ck + .12 * p.ckMax);
    else q.hieu[h] = { t, sat: Math.round(sat * (luat.dot || 0)), cho: 1 };
    if (luat.ngat) {
      q.tt = 'choang'; q.ts = t; q.bay = null; q.mo = false;
      q.vx = h === 'hat' ? (dau(q.x - p.x) || p.h) * 780 : 0;
      if (h === 'hat') q.vy = -350;
    }
    bao(w, 'dinh', q, { hieu: h, t });
  }
  function dinh(w, h, t, sat = 0) {
    if (!TRANG_THAI[h]) return;
    w.p.hieu[h] = { t, sat, cho: 1 };
    bao(w, 'dinh', w.p, { hieu: h, t });
  }
  function trangThai(w, ai) {
    let toc = 1;
    for (const [h, z] of Object.entries(ai.hieu)) {
      z.t = giam(z.t);
      toc = Math.min(toc, TRANG_THAI[h].toc || 1);
      if (z.sat && !(z.cho = giam(z.cho))) {
        z.cho = 1;
        if (ai === w.p) biDanh(w, null, z.sat);
        else danhTrung(w, ai, z.sat, { nguon: h, dot: true });
      }
      if (!z.t) delete ai.hieu[h];
    }
    return toc;
  }

  function ha(w, q) {
    q.song = false; q.tt = 'guc';
    if (q.kieu === 'no') {
      q.no = .7;
      bao(w, 'sap-no', q, { r: 155, t: q.no });
    }
    if (q.goc.mocLai) q.lai = 5 + 3 * w.r();
    let diem = 0;
    if (q.chang && !(q.boss && Q.quaManh(w.p.sm, q.ma))) {
      const thuong = M.diem(q.chang);
      diem = Math.round((q.boss ? thuong.trum : thuong.quai) * M.heSoDiem(w.p.sm, q.sm));
      w.p.diem += diem;
    }
    bao(w, 'ha', q, { diem });
    if (w.p.muc === q.id) w.p.muc = null;
  }
  function danhTrung(w, q, luc, don = {}) {
    if (!con(q)) return;
    const { id = 'tay', nguon = 'tay', he, hieu, dot, tu = w.p } = don;
    D.choc(q, tu.id);
    if (!dot && q.kieu === 'khien' && !['nghi', 'choang', 'dau'].includes(q.tt) && (tu.x - q.x) * q.h > 0) {
      bao(w, 'do', q, { id });
      return;
    }
    const khac = T.khac(he, q.he);
    // Người vượt quá năm lần sức trùm chỉ được đánh nhẹ và không nhận thưởng.
    const giamLuc = q.boss && Q.quaManh(w.p.sm, q.ma) ? 5 * q.sm / w.p.sm : 1;
    const sat = Math.max(1, Math.round(luc * khac * giamLuc));
    q.hp = Math.max(0, q.hp - sat); q.ti = q.hp / q.max;
    bao(w, 'trung', q, { id, sat, khac, nguon });
    if (!q.hp) return ha(w, q);
    if (q.boss && q.ti <= .5 && !q.gian) {
      q.gian = true;
      bao(w, 'noi-gian', q);
    }
    if (q.kieu === 'tach' && !q.tach && q.ti <= .5) {
      const con = them(w, { ...q.goc, x: kep(q.x + q.h * 76, 26, w.san.rong - 26), y: q.y, chang: null, mocLai: false });
      q.tach = con.tach = true;
      con.hp = con.max = Math.ceil(q.hp / 2); q.hp -= Math.floor(q.hp / 2); q.ti = q.hp / q.max;
      D.choc(con, 'toi');
      bao(w, 'tach', q, { con: con.id });
    }
    if (hieu) gay(w, q, hieu, sat);
  }

  function doiCho(w, x, y) {
    const p = w.p;
    p.x = kep(x, 22, w.san.rong - 22); p.y = y;
    p.vx = p.vy = 0; p.den = null; p.lenh = null;
  }
  function biDanh(w, q, luc, don = {}) {
    const p = w.p;
    if (!p.hp || p.bat || p.ne) return false;
    if (q && q.hieu.mu && w.r() < .65) { bao(w, 'truot', q); return true; }
    if (q && p.the) {
      bao(w, 'the', p, { id: 'the-than' });
      doiCho(w, q.x - q.h * 82, q.y);
      p.the = 0; p.h = q.h; p.bat = .7;
      return true;
    }
    // Hệ số thử cho chênh lệch trên năm lần sức, tối đa gấp đôi sát thương.
    const chenh = q ? kep(Math.sqrt(q.sm / (5 * p.sm)), 1, 2) : 1;
    const sat = Math.max(1, Math.round(luc * chenh * (p.cuong && p.tang === 'vo-da' ? .5 : 1)));
    p.hp = Math.max(0, p.hp - sat); p.bat = .7; p.nap = false; p.ngat = .5;
    if (p.ket) {
      const id = p.ket.id;
      bao(w, 'hong-an', p, { id });
      p.hoi[id] = 1.5; p.ket = null;
    }
    if (don.keo) p.vx = dau(q.x - p.x) * 1350;
    if (don.tung) p.vy = -750;
    bao(w, 'bi-danh', p, { sat, tu: q?.id });
    if (!p.hp) bao(w, 'guc', p);
    return true;
  }
  function dungDay(w) {
    const p = w.p;
    if (p.hp > 0) return;
    p.hp = p.hpMax; p.ck = p.ckMax; p.bat = 2; p.hieu = {};
    p.vx = p.vy = p.ne = p.ngat = p.cho = 0; p.lenh = p.den = p.ket = null;
  }
  function anCom(w) {
    const p = w.p;
    if (!p.hp || p.hp >= p.hpMax || p.com <= 0 || p.comCd) return false;
    p.com--; p.comCd = 8; p.hp = Math.min(p.hpMax, p.hp + Math.ceil(p.hpMax * .35));
    bao(w, 'hoi', p);
    return true;
  }

  // Lệnh đánh một lần tồn tại trong lúc chạy tới. Giữ nút chỉ lặp khi vẫn đang giữ.
  const tanCong = t => !t || T.KIEU[t.kieu].nhan > 0;
  const tam = (t, q) => t ? (t.kieu === 'danh' ? 140 : 550) : (q.kieu === 'bay' ? 465 : 110);
  const ton = (p, t) => Math.ceil(p.ckMax * t.ck / 100);
  const mucTieu = (w, id) => w.q.find(q => q.id === id && thay(q));
  function luaChon(w, i) {
    const p = w.p;
    if (i.doi) {
      const ds = w.q.filter(thay);
      const n = ds.findIndex(q => q.id === p.muc);
      p.muc = ds[(n + 1) % ds.length]?.id ?? null;
    }
    if (i.chon != null && mucTieu(w, i.chon)) p.muc = i.chon;
    if (i.doi || i.chon != null || i.x || i.nhay || i.ne || i.xuong || i.len || i.nap || (p.lenh?.giu && !i.giu))
      p.lenh = p.den = null;
    if (p.ket || p.ne || i.ne) return;
    if (Number.isInteger(i.o)) {
      const id = p.o[i.o], t = T.THUAT[id];
      if (!t || !Number.isInteger(p.thuat[id]) || !T.cap(id, p.thuat[id]) || t.kieu === 'bi-dong' || id === 'don-chakra') return;
      if (p.hoi[id]) { bao(w, 'cho-hoi', p, { id }); return; }
      if (p.ck < ton(p, t)) { bao(w, 'thieu-ck', p, { id }); return; }
      p.lenh = { id, t }; p.den = null;
    } else if (i.danh || (i.giu && !p.lenh && !i.x)) {
      p.lenh = { giu: !i.danh }; p.den = null;
    }
    const lenh = p.lenh;
    if (!lenh) return;
    const q = mucTieu(w, p.muc) || gan(w.q, p);
    if (q) p.muc = q.id;
    if (!tanCong(lenh.t)) return;
    if (!q) { p.lenh = p.den = null; return; }
    const r = tam(lenh.t, q);
    if (xa(p, q) <= r) { p.den = null; return; }
    if (!p.den) p.den = {};
    Object.assign(p.den, { x: q.x, y: q.kieu === 'bay' ? q.y0 : q.y, dung: r * .75 });
  }

  function sucDanh(p) {
    const luc = p.sd * (p.cuong ? 1.3 : 1) * (p.an ? 1.5 : 1);
    p.an = 0;
    return luc;
  }
  function nem(w, q, don) {
    const p = w.p, dx = q.x - p.x, dy = q.y - p.y;
    const toc = 730 / (Math.hypot(dx, dy) || 1);
    w.d.push({ ...don, x: p.x, y: p.y - 55, vx: dx * toc, vy: dy * toc, ta: true, t: 1.1 });
    bao(w, 'nem', p, { id: don.id });
  }
  function danhTay(w, q) {
    const p = w.p, bay = q.kieu === 'bay';
    p.lien = p.nhip ? p.lien + 1 : 1; p.nhip = 1.1;
    p.cho = bay ? .55 : .42; p.danh = .23;
    const sat = sucDanh(p) * (p.lien % 3 === 0 ? 1.5 : 1);
    if (bay) nem(w, q, { id: 'phi-tieu', nguon: 'nem', sat });
    else danhTrung(w, q, sat, { hieu: p.cuong && T.THUAT[p.tang].hieu });
  }

  function goi(w, id, cap) {
    const p = w.p, danh = id !== 'phan-than';
    const c = { id: 'ban-' + (++w.dem), ma: id, x: kep(p.x + p.h * 85, 25, w.san.rong - 25), y: p.y, h: p.h,
      t: 6, cho: .2, sat: danh ? p.sd * cap.suc / 3 : 0, hp: danh ? 3 : 1 };
    w.c.push(c);
    for (const q of w.q) if (con(q) && xa(c, q) < 480) {
      D.choc(q, c.id);
      q.giu = c.id;
    }
    bao(w, 'hien-phan-than', c, { id });
  }
  function raThuat(w, id, q) {
    const p = w.p, t = T.THUAT[id], cap = T.cap(id, p.thuat[id]);
    p.ket = null;
    if (p.ck < ton(p, t)) { bao(w, 'thieu-ck', p, { id }); return; }
    p.ck -= ton(p, t); p.hoi[id] = cap.hoi; p.danh = .23;
    bao(w, 'ra', p, { id });
    if (tanCong(t)) {
      const sat = sucDanh(p) * T.suc(t) * cap.suc;
      const don = { id, nguon: 'thuat', he: t.he, hieu: t.hieu, sat };
      if (!q || xa(p, q) > tam(t, q) + 20) { bao(w, 'hut', p, { id }); return; }
      if (t.kieu === 'cau' || t.kieu === 'duong') {
        if (t.kieu === 'duong') don.xuyen = new Set();
        nem(w, q, don);
      } else if (t.kieu === 'vung') {
        for (const e of w.q.slice()) if (xa(q, e) <= 185) danhTrung(w, e, sat, don);
      } else danhTrung(w, q, sat, don);
      return;
    }
    switch (t.kieu) {
      case 'an':
        p.an = 6;
        if (t.hieu) for (const e of w.q) if (xa(e, p) < 350) gay(w, e, t.hieu, 0);
        break;
      case 'goi': goi(w, id, cap); break;
      case 'doi':
        if (id === 'the-than') p.the = .75;
        else {
          const x = p.x + p.h * (id === 'buoc-coi' ? 340 : 190);
          doiCho(w, x, p.y); p.bat = .45;
          if (id === 'da-nhe') p.nheNhang = 5;
        }
        break;
      case 'tuong':
        w.b.push({ id, x: p.x + p.h * 85, y: p.y, t: 4 });
        break;
      case 'go':
        if (id === 'rut-doc') delete p.hieu.doc;
        else p.hieu = {};
        break;
      case 'hoi':
        if (id === 'truyen-chakra') p.ck = Math.min(p.ckMax, p.ck + p.ckMax * .4 * cap.suc);
        else p.hp = Math.min(p.hpMax, p.hp + Math.ceil(p.hpMax * .3 * cap.suc));
        bao(w, 'hoi', p, { id });
        break;
      case 'cuong': p.cuong = 7; p.tang = id; break;
    }
  }

  function buocNguoi(w, i) {
    const p = w.p;
    for (const k of ['bat', 'an', 'the', 'cuong', 'danh', 'nhip', 'cho', 'ngat', 'comCd', 'nheNhang']) p[k] = giam(p[k]);
    for (const id in p.hoi) p.hoi[id] = giam(p.hoi[id]);
    p.nhanh = trangThai(w, p);
    if (!p.hp) return;
    if (i.com) anCom(w);
    luaChon(w, i);
    const di = p.den ? D.tuDi(p, w.san) : i;
    if (p.lenh && p.dg?.t > 2) { p.lenh = null; p.dg = null; }
    // DiChuyen dùng "bat" làm cờ nhảy ngắn. Đồng hồ miễn thương phải được giữ riêng.
    const bat = p.bat;
    p.bat = p.dangNhay;
    for (const e of D.buocNguoi(p, p.ket ? {} : di, w.san, w.biet)) w.ev.push(e);
    p.dangNhay = p.bat; p.bat = bat;
    const nap = i.nap || (Number.isInteger(i.giuO) && p.o[i.giuO] === 'don-chakra' && p.thuat['don-chakra']);
    const dung = nap && !p.ngat && !p.den && !p.lenh && !p.ket && !p.ne && !p.vx && p.dat;
    if (dung && !p.nap) bao(w, 'nap', p, { id: 'don-chakra' });
    p.nap = !!dung;
    if (!p.leo && !p.nuoc) p.ck = Math.min(p.ckMax, p.ck + p.ckMax * DT * (p.nap ? .25 : .025));
    if (p.ket) {
      p.ket.t = giam(p.ket.t);
      if (!p.ket.t) raThuat(w, p.ket.id, mucTieu(w, p.ket.ai));
      return;
    }
    if (!p.lenh || p.ne || p.den) return;
    const { id, t } = p.lenh, q = mucTieu(w, p.muc);
    if (q) p.h = dau(q.x - p.x) || p.h;
    if (!id) {
      if (p.cho || p.danh || !q || xa(p, q) > tam(null, q)) return;
      danhTay(w, q);
    } else {
      // Thế thân là phản xạ tức thời. Các thuật khác chốt mục tiêu khi bắt đầu kết ấn.
      const giay = t.an.length ? Math.min(.55, .16 + (t.an.length - 1) * .065) : 0;
      bao(w, 'an', p, { id });
      if (giay && id !== 'the-than') p.ket = { id, t: giay, T: giay, ai: p.muc };
      else raThuat(w, id, q);
    }
    p.lenh = null;
  }

  // Dùng vùng đòn do DiChuyen trả về. Vị trí nhân vật tính tại chân, đạn tính tại tâm.
  const cham = (e, m) => e.r != null ? Math.hypot(e.x - m.x, e.y - m.y + 55) <= e.r :
    m.x + 16 >= e.x0 && m.x - 16 <= e.x1 && m.y >= e.y0 && m.y - 110 <= e.y1;
  function tan(w, c) {
    c.t = 0;
    bao(w, 'tan', c, { id: c.ma });
  }
  function buocBan(w) {
    for (const c of w.c) {
      if (!c.t) continue;
      c.t = giam(c.t);
      if (!c.t) { tan(w, c); continue; }
      const q = gan(w.q, c);
      if (!q || !c.sat) continue;
      c.h = dau(q.x - c.x) || c.h;
      c.cho = giam(c.cho);
      if (Math.abs(q.x - c.x) > 85) c.x += c.h * 265 * DT;
      if (!c.cho && xa(c, q) < 110) {
        c.cho = .55;
        danhTrung(w, q, c.sat, { tu: c, id: c.ma, nguon: 'phan-than', hieu: T.THUAT[c.ma].hieu });
      }
    }
    w.c = w.c.filter(c => c.t);
  }
  function nhanDon(w, q, m, sat, don) {
    if (m === w.p) return biDanh(w, q, sat, don);
    if (w.c.includes(m)) {
      if (--m.hp <= 0) tan(w, m);
    } else danhTrung(w, m, sat, { tu: q, nguon: 'ao' });
    return true;
  }
  function dichCua(w, q) {
    const dich = q.hieu.ao && gan(w.q, q, m => m !== q && con(m));
    if (dich) { q.giu = dich.id; D.choc(q, dich.id); return [dich]; }
    const ds = w.c.filter(c => c.t);
    ds.push(w.p);
    if (q.tt === 'duoi' && !ds.some(m => m.id === q.giu) && q.giu != null) q.giu = w.p.id;
    return ds;
  }
  function dichDanh(w, q, e, ds) {
    const sat = q.sat * (e.luc || 1);
    switch (e.k) {
      case 'vung': {
        const m = ds.find(m => m.id === q.giu && cham(e, m)) || ds.find(m => cham(e, m));
        if (m && nhanDon(w, q, m, sat, e)) q.trung = true;
        break;
      }
      case 'ban':
        w.d.push({ ...e, ta: false, tu: q, sat, t: 3 });
        break;
      case 'vung-doc':
        w.v.push({ ...e, tu: q, sat, t: 4 });
        break;
      case 'hoi': {
        const ban = w.q.find(m => m.id === e.ai && m.hp > 0);
        if (ban) { ban.hp = Math.min(ban.max, ban.hp + Math.ceil(ban.max * .3)); ban.ti = ban.hp / ban.max; }
        break;
      }
    }
    w.ev.push({ ai: q.id, ...e });
  }
  function daHa(w, q) {
    if (q.no && !(q.no = giam(q.no))) {
      bao(w, 'no', q, { r: 155 });
      if (xa(w.p, q) <= 155) biDanh(w, q, q.sat * 2);
    }
    if (q.lai && !(q.lai = giam(q.lai))) {
      const moi = khoiTao(q.goc, q.id);
      // Giữ tham chiếu của giao diện nhưng bỏ mọi trạng thái dở dang, kể cả giữa cú nhảy.
      for (const k in q) if (!(k in moi)) delete q[k];
      Object.assign(q, moi);
      bao(w, 'hien', q);
    }
  }
  function buocQuai(w, q) {
    if (!q.hp) { daHa(w, q); return; }
    // Cho cả hai bên một nhịp chuẩn bị lúc hiện ra. Đánh trước thì quái phản ứng ngay.
    q.vaoSan = giam(q.vaoSan);
    q.khang = giam(q.khang);
    q.nhip = trangThai(w, q);
    if (!q.hp || q.vaoSan && q.tt === 'tuan') return;
    const muc = dichCua(w, q);
    // Khi mất dấu giữa lúc sắp sà xuống vẫn giữ điểm đáp đã báo.
    if (q.don === 'bay' && !q.dich) q.dich = { x: q.x, y: q.y0 - 45 };
    const ds = D.buocQuai(q, { san: w.san, r: w.r, ban: w.q, muc });
    for (const e of ds) dichDanh(w, q, e, muc);
  }
  function danBay(w, d) {
    d.x += d.vx * DT; d.y += d.vy * DT; d.t = giam(d.t);
    if (!d.t || d.x < 0 || d.x > w.san.rong) return false;
    const trung = m => Math.abs(m.x - d.x) < 30 && d.y > m.y - 112 && d.y < m.y + 4;
    if (d.ta) {
      for (const q of w.q) if (con(q) && !d.xuyen?.has(q.id) && trung(q)) {
        danhTrung(w, q, d.sat, d);
        if (!d.xuyen) return false;
        d.xuyen.add(q.id);
      }
      return true;
    }
    for (const b of w.b) if (Math.abs(d.x - b.x) < 20 && d.y >= b.y - 180 && d.y <= b.y) {
      bao(w, 'chan', b);
      return false;
    }
    const ds = d.tu ? dichCua(w, d.tu) : [w.p];
    const m = ds.find(trung);
    if (!m) return true;
    nhanDon(w, d.tu, m, d.sat, d);
    return false;
  }
  function buoc(w, i = {}) {
    if (w.p.hp > 0) {
      w.t += DT;
      buocNguoi(w, i);
      buocBan(w);
      for (const q of w.q) buocQuai(w, q);
      w.d = w.d.filter(d => danBay(w, d));
      w.b = w.b.filter(b => (b.t = giam(b.t)));
      w.v = w.v.filter(v => (v.t = giam(v.t)));
      for (const v of w.v) if (xa(v, w.p) <= v.r && biDanh(w, v.tu, v.sat)) dinh(w, 'doc', 3, v.sat);
    }
    const ev = w.ev; w.ev = [];
    return ev;
  }

  return { tao, them, themQuai, themBoss, buoc, gay, dinh, danhTrung, anCom, dungDay, TRANG_THAI };
});
