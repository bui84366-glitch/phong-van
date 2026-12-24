// Sức mạnh và nhịp chơi: sức mạnh và tiềm năng theo kiểu NRO, tên chỉ số theo phim.
// Mọi con số của quái, thuật, phần thưởng đều tính ra từ đây, muốn chỉnh độ khó chỉ sửa một chỗ.
(function (goc, tao) {
  if (typeof module === 'object' && module.exports) module.exports = tao();
  else goc.SucManh = tao();
})(this, function () {
  'use strict';
  const DAU = 1000; // sức mạnh lúc nhập học
  // gio: số giờ dự tính. sm: sức mạnh gợi ý khi xong chặng.
  const CHANG = [
    ['HV', 'Học viện ninja', 7, 20e3], ['P01', 'Hạ nhẫn đầu tiên', 4, 32e3], ['P02', 'Rừng tử thần', 3, 48e3], ['P03', 'Ngày làng bốc cháy', 4, 72e3],
    ['P04', 'Thầy lang bỏ làng', 5, 110e3], ['P05', 'Đuổi theo người bạn cũ', 6, 170e3], ['P10', 'Cứu thủ lĩnh Làng Cát', 7, 280e3],
    ['P11', 'Người bạn trên cầu', 7, 460e3], ['P12', 'Vệt trên giấy', 7, 760e3], ['P13', 'Hai kẻ không chết', 8, 1.3e6],
    ['P15', 'Làng Mưa', 9, 2.2e6], ['P17', 'Sáu thân một ý chí', 11, 3.9e6], ['P19', 'Hội nghị năm làng', 10, 6.8e6],
    ['P21', 'Bóng của chính mình', 10, 12e6], ['P22', 'Bảy thanh kiếm', 10, 20e6], ['P24', 'Kẻ mang mặt bạn mình', 10, 36e6],
    ['P25', 'Người gọi hồn', 10, 62e6], ['P27', 'Cả liên quân một đòn', 10, 110e6], ['P28', 'Sau lớp mặt nạ', 11, 190e6],
    ['P30', 'Trăng đỏ', 12, 330e6], ['P33', 'Bà tổ của chakra', 13, 580e6], ['P34', 'Dấu tay làm hòa', 15, 1e9]
  ].map(([id, ten, gio, sm]) => ({ id, ten, gio, sm }));
  const CHI_SO = {
    hp: { ten: 'Thể lực', goc: 100, them: 10, mo: 'HV', mota: 'Máu' },
    ck: { ten: 'Chakra', goc: 80, them: 5, mo: 'HV', mota: 'Dùng thuật, chạy trên cây và nước' },
    sd: { ten: 'Thể thuật', goc: 10, them: 1, mo: 'HV', mota: 'Sức đánh tay chân và nhẫn cụ' },
    yc: { ten: 'Ý chí', goc: 10, them: 1, mo: 'P02', mota: 'Chống ảo thuật, sát khí, choáng' },
    nt: { ten: 'Nhẫn thuật', goc: 10, them: 1, mo: 'P04', mota: 'Sức của thuật' }
  };
  const KHOA = Object.keys(CHI_SO);
  const thuTu = id => CHANG.findIndex(c => c.id === id);
  const dangMo = chang => KHOA.filter(k => thuTu(CHI_SO[k].mo) <= thuTu(chang));

  // Giá mỗi lần cộng tăng đều, nên chỉ số lớn dần nhưng không bao giờ dừng.
  const gia = n => 20 + 10 * n;
  const giaNhieu = (n, k) => k * 20 + 10 * (n * k + k * (k - 1) / 2);
  function toiDa(n, tien) {
    if (tien < gia(n)) return 0;
    let k = Math.floor((-(15 + 10 * n) + Math.sqrt((15 + 10 * n) ** 2 + 20 * tien)) / 10);
    while (giaNhieu(n, k) > tien) k--;
    while (giaNhieu(n, k + 1) <= tien) k++;
    return k;
  }
  const chiSo = cong => Object.fromEntries(['hp', 'ck', 'sd', 'yc', 'nt'].map(k => [k, CHI_SO[k].goc + CHI_SO[k].them * (cong[k] || 0)]));

  // Người chuẩn: cộng đều tay theo cách chia dưới đây. Dùng để đặt sức cho quái, không ép người chơi cộng giống vậy.
  const CHIA = { 3: { hp: .4, ck: .2, sd: .4 }, 4: { hp: .35, ck: .2, sd: .35, yc: .1 }, 5: { hp: .3, ck: .15, sd: .25, nt: .2, yc: .1 } };
  function congChuan(sm) {
    const quy = { hp: 0, ck: 0, sd: 0, yc: 0, nt: 0 }; let tu = DAU, da = ['hp', 'ck', 'sd'];
    for (const c of CHANG) {
      const mo = dangMo(c.id);
      // Chỉ số mới mở có sẵn nền bằng nửa số lần đã cộng Thể thuật.
      for (const k of mo) if (!da.includes(k)) quy[k] = giaNhieu(0, Math.floor(toiDa(0, quy.sd) / 2));
      if (sm <= tu) break;
      da = mo;
      const den = c === CHANG[CHANG.length - 1] ? sm : Math.min(sm, c.sm);
      for (const k in CHIA[mo.length]) quy[k] += (den - tu) * CHIA[mo.length][k];
      tu = den;
    }
    return Object.fromEntries(KHOA.map(k => [k, toiDa(0, quy[k])]));
  }
  const chuan = sm => sm <= DAU ? chiSo({}) : chiSo(congChuan(sm));
  const soLanCong = sm => sm <= DAU ? 0 : Object.values(congChuan(sm)).reduce((a, b) => a + b, 0);

  // Bậc quái: gục sau bao nhiêu đòn, mỗi đòn trúng mất mấy phần máu của người chuẩn cùng mức.
  const BAC = {
    thuong: { ten: 'Thường', don: 4, sat: 1 / 14 }, 'tinh-anh': { ten: 'Tinh anh', don: 12, sat: 1 / 10 },
    'dau-dan': { ten: 'Đầu đàn', don: 30, sat: 1 / 9 }, 'thuoc-ha': { ten: 'Thuộc hạ', don: 60, sat: 1 / 8 },
    trum: { ten: 'Trùm', don: 200, sat: 1 / 7, nang: 1 / 3 }
  };
  function quai(sm, bac, nguoi = 1) {
    const c = chuan(sm), b = BAC[bac];
    return { hp: Math.round(b.don * c.sd * (1 + .8 * (nguoi - 1))), sat: Math.max(1, Math.round(c.hp * b.sat)), nang: b.nang ? Math.round(c.hp * b.nang) : 0 };
  }

  // Nhịp dự tính của một giờ chơi: 200 lần hạ quái, 4 việc ở bàn nhiệm vụ. Mỗi chặng có 8 bước truyện.
  const NHIP = { quaiMoiGio: 200, viecMoiGio: 4, buocTruyen: 8 };
  function diem(chang) {
    const i = thuTu(chang), c = CHANG[i], G = c.sm - (i ? CHANG[i - 1].sm : DAU), r = x => Math.max(1, Math.round(x));
    const quai = r(.5 * G / (c.gio * NHIP.quaiMoiGio)), truyen = r(.2 * G / NHIP.buocTruyen), viec = r(.2 * G / (c.gio * NHIP.viecMoiGio));
    // Trùm nhận phần còn lại (khoảng một phần mười) để cộng cả chặng vừa khít.
    return { quai, truyen, viec, trum: r(G - quai * c.gio * NHIP.quaiMoiGio - truyen * NHIP.buocTruyen - viec * c.gio * NHIP.viecMoiGio) };
  }
  const heSoDiem = (sm, smQuai) => Math.max(.02, Math.min(1, 3 * smQuai / sm));
  // Ăn no thì luyện đủ điểm trong một giờ. Đói thì ít hơn cho tới khi ăn mì.
  const heSoNo = phut => phut < 60 ? 1 : .6;
  const changTheo = sm => CHANG.find(c => sm <= c.sm) || CHANG[CHANG.length - 1];
  // Gục không kịp cứu: mất nhiều nhất bằng 3 phút luyện, và không quá 5% tiềm năng chưa cộng.
  function matKhiGuc(S) {
    if (S.hang === 'hoc-vien') return 0;
    const i = CHANG.indexOf(changTheo(S.sm)), c = CHANG[i], moiPhut = (c.sm - (i ? CHANG[i - 1].sm : DAU)) / c.gio / 60;
    return Math.floor(Math.min(S.tn * .05, moiPhut * 3));
  }
  function so(n) {
    const gon = (x, chu) => String(Math.round(x * 10) / 10).replace('.', ',') + ' ' + chu;
    if (n >= 1e9) return gon(n / 1e9, 'tỷ');
    if (n >= 1e6) return gon(n / 1e6, 'triệu');
    return String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '.');
  }
  return { DAU, CHANG, CHI_SO, BAC, NHIP, dangMo, gia, giaNhieu, toiDa, chiSo, chuan, soLanCong, quai, diem, heSoDiem, heSoNo, changTheo, matKhiGuc, so };
});
