// Sân thử 1366 × 768. Tất cả vị trí va chạm và kết quả lấy từ trận.
// Dùng riêng đồng hồ hình ảnh, không thay đổi trạng thái mô phỏng.
(() => {
  'use strict';
  const RONG = 1366, CAO = 768, NEN = 552;
  const goc = '../../tai-nguyen/', bo = '../../bo-tai-nguyen/hinh/';
  const kep = (n, a, b) => Math.max(a, Math.min(n, b));
  const tenCanh = q => q.boss ? 'moon' : q.kieu === 'dung' ? 'academy' : 'forest';
  const nen = q => bo + 'scenes/' + tenCanh(q) + '.png';
  const thu = q => bo + 'sprites/' + (q.boss ? 'rogue' : q.kieu === 'dung' ? 'dummy' : 'fox') + '.png';
  const nguoi = id => goc + (id==='phi-tieu'?'nhan-vat/hoc-vien/':'mau-2/') +
    ({ne:'chay-a','kiet-suc':'trung-don'}[id]||id) + '.png';
  const bang = id => goc + 'hieu-ung/' + PVFX.clips[id].src;
  const anh = new Map();
  const giam = matchMedia('(prefers-reduced-motion: reduce)');

  function tai(src) {
    if (!anh.has(src)) {
      const img = new Image();
      img.src = src;
      anh.set(src, { img, cho: img.decode() });
    }
    return anh.get(src).cho;
  }
  function lay(src) {
    const img = anh.get(src)?.img;
    return img?.naturalWidth ? img : null;
  }

  // Bảng gốc 4 cột có nền trắng, các ô không chia đều. Chỉ làm trong phần
  // nền thông với cạnh bảng, giữ lại màu trắng ở mắt, lưỡi dao và đuôi cáo.
  const boDong = goc + 'bang-goc/bon-ke-dich.png';
  let dong;
  function docTuThe() {
    if (dong) return;
    const c = document.createElement('canvas');
    c.width = 1254; c.height = 600;
    const ctx = c.getContext('2d');
    ctx.drawImage(lay(boDong), 0, 0);
    const hinh = ctx.getImageData(0, 0, c.width, c.height), d = hinh.data;
    const hang = new Int32Array(c.width * c.height);
    let dau = 0, cuoi = 0;
    function them(i) {
      const j = i * 4;
      if (d[j + 3] && Math.min(d[j], d[j + 1], d[j + 2]) > 172) {
        d[j + 3] = 0;
        hang[cuoi++] = i;
      }
    }
    them(0);
    while (dau < cuoi) {
      const i = hang[dau++];
      them(i - 1); them(i + 1); them(i - c.width); them(i + c.width);
    }
    ctx.putImageData(hinh, 0, 0);
    dong = c;
  }

  // Chỉ tải cảnh hiện tại. Khi mở trực tiếp bằng file://, dùng bộ trong
  // suốt thay cho đọc điểm ảnh của bảng khác nguồn trong trình duyệt.
  const thayGiao = nguoi('thay');
  function sanSang(w) {
    const q = w.q[0];
    const khung = 'dung chay-a chay-qua chay-b nhay dam da ne nem ket-an trung-don kiet-suc phi-tieu';
    const fx = 'dam da va-dap vet-lao bui khoi-guc ket-an an-vo phan-than bien-than the-than toa-than tu-tay hoa-cau hoi tt-chay tt-choang';
    const can = [nen(q), thu(q), bo + 'sprites/cat.png',
      ...khung.split(' ').map(nguoi), ...fx.split(' ').map(bang)];
    if (q.boss) can.push(...['bao-nhay', 'bao-nem', 'bao-chem', 'bao-lao'].map(bang));
    if (q.kieu === 'dung') can.push(thayGiao,nguoi("moc"), bang('bao-xoay'), bang('go-vo'));
    const doiThu = q.kieu !== 'dung' && location.protocol !== 'file:'
      ? tai(boDong).then(docTuThe).catch(() => {}) : null;
    return Promise.all([doiThu, ...can.map(tai)]);
  }

  function bong(c, x, y, r) {
    const k = kep(1 - (NEN - y) / 480, .45, 1);
    c.save();
    c.translate(x, NEN + 1);
    c.scale(r * k, 10 * k);
    const mau = c.createRadialGradient(0, 0, 0, 0, 0, 1);
    mau.addColorStop(0, '#1c1224b5'); mau.addColorStop(.72, '#27132a88'); mau.addColorStop(1, '#27132a00');
    c.fillStyle = mau;
    c.fillRect(-1, -1, 2, 2);
    c.restore();
  }

  function canh(c, q, t) {
    const img = lay(nen(q)), dem = q.boss;
    if (img) {
      // Căn tâm đường đất trùng chân nhân vật, giữ tỷ lệ cảnh.
      const du = q.kieu === 'dung' ? 88 : 36;
      c.drawImage(img, -du * 8 / 9, -du, RONG + du * 16 / 9, CAO + du);
    } else {
      c.fillStyle = '#223657'; c.fillRect(0, 0, RONG, CAO);
    }
    if (q.kieu !== 'dung') {
      const vien = c.createLinearGradient(0, 0, 0, CAO);
      vien.addColorStop(0, '#070f32a6'); vien.addColorStop(.23, '#0e1c3900');
      vien.addColorStop(.71, '#03062300'); vien.addColorStop(1, '#070d2ada');
      c.fillStyle = vien; c.fillRect(0, 0, RONG, CAO);
    }
    if (giam.matches) return;
    // Cánh hoa trôi chậm ở sâu trong cảnh. Đom đóm ở rừng và tàn lửa trong đêm.
    for (let i = 0; i < 34; i++) {
      const a = i * 1.78 + t * .8;
      const x = (i * 341.73 + t * (18 + i % 6 * 6)) % 1500 - 65 + Math.sin(a) * 35;
      const y = (i * 89 + t * (17 + i % 8 * 4)) % 610;
      c.save();
      c.translate(x, dem ? 590 - y : y);
      c.rotate(a * 2);
      c.globalAlpha = .5 + .35 * Math.sin(a);
      if (q.kieu === 'dung') {
        c.fillStyle = '#ffb7dc'; c.fillRect(-4, -2, 8, 4);
        c.fillStyle = '#fff4f8'; c.fillRect(-3, -3, 4, 3);
      } else {
        c.fillStyle = dem ? '#ff7746' : '#faff94';
        c.fillRect(-2, -2, 4, 4);
        c.globalAlpha *= .21; c.fillRect(-4, -4, 8, 8);
      }
      c.restore();
    }
  }

  // Điểm neo trong danh mục được tính từ mép khung hình.
  function hieuUng(c, id, x, y, tienDo, co = 1, huong = 1, goc = 0) {
    const img = lay(bang(id));
    if (!img) return;
    const [ax, ay] = PVFX.clips[id].anchor, i = kep(Math.floor(tienDo * 12), 0, 11);
    c.save();
    c.translate(Math.round(x), Math.round(y));
    c.rotate(goc);
    c.scale(huong * co, co);
    c.drawImage(img, i % 4 * 128, (i >> 2) * 128, 128, 128, -ax, -ay, 128, 128);
    c.restore();
  }

  function chu(c, s, x, y, co, mau) {
    c.font = 'bold ' + co + 'px "Be", sans-serif';
    c.textAlign = 'center';
    c.lineJoin = 'round';
    c.lineWidth = Math.ceil(co / 4);
    c.strokeStyle = '#20182c';
    x = kep(x, c.measureText(s).width / 2 + 5, RONG - c.measureText(s).width / 2 - 5);
    c.strokeText(s, x, y);
    c.fillStyle = mau; c.fillText(s, x, y);
  }

  // Tọa độ trên hai hàng của bon-ke-dich, neo ở giữa hai chân.
  const cao = [[29, 67, 264, 215, 142], [329, 95, 288, 187, 448],
    [647, 30, 296, 256, 754], [1016, 85, 220, 197, 1100]];
  const thay = [[34, 364, 246, 210, 161], [332, 376, 271, 198, 473],
    [617, 370, 299, 204, 802], [990, 364, 234, 210, 1101]];

  function doiThu(c, q, t, dau) {
    const moc = q.kieu === 'dung', bao = q.tt === 'bao', tanCong = q.tt === 'danh';
    const chay = Math.abs(q.vx) > 10 && !bao;
    const huong = q.h || -1, nhip = giam.matches ? 0 : Math.sin(t * (chay ? 21 : 3.5));
    const lech = chay && !giam.matches ? -Math.abs(nhip) * 7 : 0;
    c.save();
    c.translate(Math.round(q.x), Math.round(q.y + lech));
    c.scale(-huong, 1);
    if (moc) {
      if (dau > 0) c.rotate(.15 * dau * Math.cos(dau * 7));
      // Thân trụ luôn thấy rõ giữa lượt xoay.
      if (tanCong && !giam.matches) c.scale(.62 + .38 * Math.abs(Math.cos(q.td / .45 * Math.PI * 2)), 1);
      c.drawImage(lay(nguoi('moc')), -80, -136, 160, 144);
    } else {
      const pose = dau > .2 || q.tt === 'choang' ? 3 : tanCong ? 2 : chay || bao ? 1 : 0;
      const k = (q.boss ? .68 : .47) * (dong ? 1 : .88);
      if (bao) c.rotate(.09);
      if (dau > 0) c.translate(9 * dau, 0);
      if (dong) {
        const [u, v, w, h, chan] = (q.boss ? thay : cao)[pose];
        c.drawImage(dong, u, v, w, h, (u - chan) * k, -h * k - nhip * 1.5, w * k, h * k + nhip * 1.5);
      } else {
        const img = lay(thu(q));
        if (img) c.drawImage(img, -192 * k, -304 * k, 384 * k, 320 * k);
      }
    }
    c.restore();
    if (q.hieu?.chay) hieuUng(c, 'tt-chay', q.x, q.y - 65, t % .84 / .84, .76);
    if (q.tt === 'choang') hieuUng(c, 'tt-choang', q.x, q.y - 124, t % 1.08 / 1.08, .66);
  }

  function hocVien(c, p, t, dau, don) {
    const nhip = giam.matches ? 0 : Math.sin(3.8 * t);
    const chay = ['chay-a', 'chay-qua', 'chay-b', 'chay-qua'];
    let pose = 'dung';
    if (!p.hp) pose = 'kiet-suc';
    else if (p.ne) pose = 'ne';
    else if (dau > 0) pose = 'trung-don';
    else if (p.ket || p.nap) pose = 'ket-an';
    else if (p.danh) pose = don;
    else if (p.y < NEN - 1) pose = 'nhay';
    else if (Math.abs(p.vx) > 5) pose = chay[Math.floor(t * 14) % 4];
    const img = p.an ? lay(bo + 'sprites/cat.png') : lay(nguoi(pose));
    if (!img) return;
    const k = p.an ? .39 : .395;
    c.save();
    c.translate(Math.round(p.x), Math.round(p.y));
    c.scale(p.h, 1);
    if (p.nap || p.the) hieuUng(c, 'toa-than', 0, -63, t % .84 / .84, 1.7);
    if (p.ne) hieuUng(c, 'vet-lao', 0, -36, 1 - p.ne / .26, 1.9);
    if (p.bat && !giam.matches) c.globalAlpha = .8 + .2 * Math.sin(t * 32);
    const nhipTho = pose === 'dung' ? nhip * 2 : 0;
    if (!p.an) c.drawImage(img,-80,-136-nhipTho,160,144+nhipTho);
    else c.drawImage(img, -192 * k, -304 * k - nhipTho, 384 * k, 320 * k + nhipTho);
    if (p.ket) hieuUng(c, 'ket-an', 18, -58, 1 - p.ket.t / p.ket.T, .93);
    if (p.nap) hieuUng(c, 'tu-tay', 18, -58, t % .72 / .72, .83);
    c.restore();
  }

  function baoDon(c, w, q) {
    const giang = q.tt === 'danh' && q.don === 'nhay' && q.bay;
    if (q.tt !== 'bao' && !giang) return;
    const { x, y, h, don, dich } = q;
    const luat = q.boss ? DiChuyen.DON[don] : DiChuyen.DI[q.kieu];
    const tong = q.boss && q.ti < .5 ? Math.max(.55, luat.bao * .85) : luat.bao;
    const ti = giang ? 1 : kep(1 - q.ts / tong, 0, 1);
    c.save();
    let a, b;
    if (don === 'nhay') {
      a = dich.x - 140; b = dich.x + 140;
      hieuUng(c, 'bao-nhay', dich.x, dich.y - 20, ti, 140 / 52);
    } else if (don === 'nem') {
      const m = w.c.find(v => v.id === q.giu) || w.p;
      const goc = Math.atan2(m.y - y + 5, m.x - x);
      hieuUng(c, 'bao-nem', x + h * 34, y - 60, ti, 3, 1, goc);
    } else if (don === 'dung') {
      a = x - 115; b = x + 115;
      hieuUng(c, 'bao-xoay', x, y - 80, ti, 1.55);
    } else {
      const dai = don === 'lao' ? 540 : don === 'chem' ? 175 : 194;
      a = Math.min(x - h * 20, x + h * dai); b = Math.max(x - h * 20, x + h * dai);
      if (don === 'lao') hieuUng(c, 'bao-lao', x, y - 24, ti, 2.75, h);
      if (don === 'chem') hieuUng(c, 'bao-chem', x, y - 55, ti, 1.9, h);
    }
    if (a !== undefined) {
      c.fillStyle = '#601426bb'; c.fillRect(a, NEN - 7, b - a, 15);
      c.fillStyle = '#fd4523'; c.fillRect(a, NEN - 6, (b - a) * ti, 12);
      c.lineWidth = 3; c.strokeStyle = '#ffe4a3'; c.strokeRect(a, NEN - 7, b - a, 15);
    }
    c.restore();
  }

  function ten(c, w, q, t) {
    const p = w.p;
    const gan = q.hp && Math.abs(q.x - p.x) < 165 && Math.abs(q.y - p.y) < 95;
    if (p.hp) chu(c, p.an ? 'Biến thân' : p.ten || 'Hạ Phong', p.x, p.y - (p.an ? 108 : 130), 21, '#87f9ff');
    if (!q.hp) return;
    const x = kep(q.x, 78, RONG - 78);
    const y = Math.max(165, q.y - (gan ? 205 : q.kieu === 'vo' ? 123 : 158));
    chu(c, q.ten, x, y - 10, 21, q.boss ? '#ffb1aa' : '#ffdf91');
    c.fillStyle = '#251c32'; c.fillRect(x - 62, y - 3, 124, 14);
    c.fillStyle = '#bd3044'; c.fillRect(x - 59, y, 118 * q.hp / q.max, 8);
    c.fillStyle = '#ff7371'; c.fillRect(x - 59, y, 118 * q.hp / q.max, 4);
    if (q.tt === 'bao') {
      const bao = { nem: 'Ném', lao: 'Lao tới', chem: 'Chém', nhay: 'Giáng', vo: 'Vồ', dung: 'Xoay' };
      chu(c, '! ' + bao[q.don], x, y - 43, 26, '#ff936c');
    } else if (p.muc === q.id) {
      c.save();
      c.translate(x, y - 39 + (giam.matches ? 0 : 3 * Math.sin(t * 4)));
      c.beginPath(); c.moveTo(-12, -11); c.lineTo(12, -11); c.lineTo(0, 2); c.closePath();
      c.strokeStyle = '#3c222d'; c.lineWidth = 5; c.stroke();
      c.fillStyle = '#ffe061'; c.fill();
      c.restore();
    }
  }

  // Mỗi lần chuyển cảnh tạo w mới, xóa dấu của các đòn ở cảnh trước.
  let tran, vet, dauTa, dauDich, don;
  function suKien(w, ev, t) {
    const p = w.p, q = w.q[0];
    for (const e of ev) {
      const { x, y, k, id } = e;
      const them = (ma, dy = 65, co = 1.3, h = 1) => {
        vet.push({ x, y: y - dy, ma, t, co, h, het: PVFX.clips[ma].durationMs / 1000 });
      };
      // Tách số của hai bên ra ngoài để không che tên và thanh máu khi áp sát.
      function so(s, mau, dy) {
        const ben = Math.sign(x - (k === 'trung' ? p.x : q.x)) || 1;
        const huong = x + 125 * ben > RONG || x + 125 * ben < 0 ? -ben : ben;
        vet.push({ x: x + huong * 84, y: y - dy, s, mau, t, huong, het: .75 });
      }
      switch (k) {
        case 'cham-dat': if (!giam.matches) them('bui', 0, 1.25); break;
        case 'bi-danh':
          dauTa = t + .18;
          them('dam', 66, 1, -p.h);
          so('−' + e.sat, '#ff9183', 110);
          break;
        case 'trung': {
          if (e.nguon === 'tay') don = p.lien % 3 ? 'dam' : 'da';
          if (e.nguon !== 'chay') {
            dauDich = t + .16;
            them(id === 'loc-la' || id === 'tay' && don === 'da' ? 'da' : id === 'tay' ? 'dam' : 'va-dap', 65, 1.27, p.h);
          }
          so('−' + e.sat, '#ffe687', 118);
          break;
        }
        case 'ha': them(q.kieu === 'dung' ? 'go-vo' : 'khoi-guc', 60, 1.9); break;
        case 'guc': them('khoi-guc', 70, 1.8); break;
        case 'ra':
          don = id === 'loc-la' ? 'da' : id === 'cau-lua' ? 'nem' : 'ket-an';
          if (id === 'bien-than') them(id, 62, 1.5);
          break;
        case 'hong-an': them('an-vo'); so('Ngắt ấn', '#ffda94', 190); break;
        case 'the': them('the-than', 56, 1.55); break;
        case 'hien-phan-than': them('phan-than'); break;
        case 'tan': them('khoi-guc'); break;
        case 'hoi': them('hoi'); break;
      }
    }
  }

  function ve(c, w, events, t) {
    if (tran !== w) {
      tran = w; vet = []; dauTa = dauDich = 0; don = 'dam';
    }
    const q = w.q[0], p = w.p;
    suKien(w, events, t);
    c.save();
    c.imageSmoothingEnabled = true;
    canh(c, q, t);
    if (q.kieu === 'dung' && Math.abs(p.x-215)>132) {
      bong(c,215,NEN,54);
      c.drawImage(lay(thayGiao),135,NEN-136,160,144);
      chu(c,'Thầy Bạch Mộc',215,NEN-133,20,'#ffe07d');
    }
    if (q.hp) bong(c, q.x, q.y, 63);
    bong(c, p.x, p.y, 54);
    c.imageSmoothingEnabled = false;
    if (q.hp) baoDon(c, w, q);
    for (const a of w.c) {
      c.save();
      c.globalAlpha = .53;
      hocVien(c, a, t, 0);
      c.restore();
    }
    if (q.hp) doiThu(c, q, t, kep((dauDich - t) / .16, 0, 1));
    hocVien(c, p, t, dauTa - t, don);
    for (const d of w.d) {
      if (d.id === 'cau-lua') {
        hieuUng(c, 'hoa-cau', d.x, d.y, t % .48 / .48, 1.5, 1, Math.atan2(d.vy, d.vx));
      } else {
        const img = lay(nguoi('phi-tieu'));
        c.save();
        c.translate(d.x, d.y); c.rotate(t * 12);
        if (img) c.drawImage(img, -23, -23, 46, 46);
        c.restore();
      }
    }
    ten(c, w, q, t);
    vet = vet.filter(v => t - v.t < v.het);
    for (const v of vet) {
      const ti = (t - v.t) / v.het;
      if (v.ma) hieuUng(c, v.ma, v.x, v.y, ti, v.co, v.h);
      else {
        c.globalAlpha = Math.min(1, (1 - ti) * 3);
        chu(c, v.s, v.x + v.huong * ti * 38, v.y - 76 * ti, 28, v.mau);
        c.globalAlpha = 1;
      }
    }
    c.restore();
  }
  window.VeSan = { ve, sanSang };
})();
