// Luật chơi: hạng, nhiệm vụ, thi, tiềm năng. Không đụng tới màn hình để sau này chạy trên máy chủ.
(function (goc, tao) {
  if (typeof module === 'object' && module.exports) module.exports = tao();
  else goc.Luat = tao();
})(this, function () {
  'use strict';
  // Tên làng, gia tộc, nhân vật đều là TÊN TẠM, chờ chủ dự án duyệt.
  const LANG = [
    { id: 'dao', ten: 'Đào Sơn', mo: 'Làng trên núi hoa đào, nhiều dòng họ lâu đời.', toc: [
      { id: 'hoa-vu', ten: 'Hoa Vũ', mo: 'Truyền thống thể thuật nhanh, nhẹ.' },
      { id: 'thach-lam', ten: 'Thạch Lam', mo: 'Truyền thống phòng thủ bền bỉ.' },
      { id: 'moc-an', ten: 'Mộc Ẩn', mo: 'Truyền thống trinh sát trong rừng.' }] },
    { id: 'truc', ten: 'Trúc Khê', mo: 'Làng bên suối trúc, giỏi do thám.', toc: [
      { id: 'thanh-truc', ten: 'Thanh Trúc', mo: 'Truyền thống dùng nhẫn cụ.' },
      { id: 'van-ha', ten: 'Vân Hà', mo: 'Truyền thống ảo thuật.' },
      { id: 'khe-son', ten: 'Khê Sơn', mo: 'Truyền thống chữa thương.' }] },
    { id: 'nguyet', ten: 'Nguyệt Đăng', mo: 'Làng dưới trăng, canh giữ cuộn bí thuật.', toc: [
      { id: 'da-dang', ten: 'Dạ Đăng', mo: 'Truyền thống hành động ban đêm.' },
      { id: 'ngan-nguyet', ten: 'Ngân Nguyệt', mo: 'Truyền thống nhãn lực tinh tường.' },
      { id: 'hac-tung', ten: 'Hắc Tùng', mo: 'Truyền thống phong ấn.' }] }
  ];
  const HE = ['hoa', 'phong', 'loi', 'tho', 'thuy'];
  const AN = { mui: 'Mùi', ty: 'Tỵ', dan: 'Dần', hoi: 'Hợi', suu: 'Sửu', tuat: 'Tuất' };
  // Ấn của phân thân theo trang tổng hợp của người hâm mộ. Hai thuật còn lại là chuỗi do game đặt.
  const THUAT = {
    phan: { ten: 'Phân thân', an: ['mui', 'ty', 'dan'], ck: 20, hoi: 8 },
    bien: { ten: 'Biến thân', an: ['tuat', 'hoi', 'mui'], ck: 15, hoi: 8 },
    the: { ten: 'Thế thân', an: ['mui', 'hoi', 'suu', 'tuat'], ck: 15, hoi: 5 }
  };
  const NV = [
    { id: 'nhap', ten: 'Ngày nhập học' }, { id: 'moc', ten: 'Mộc nhân' }, { id: 'la', ten: 'Chiếc lá' },
    { id: 'bia', ten: 'Bia gỗ' }, { id: 'thuat', ten: 'Ba thuật cơ bản' }, { id: 'dau', ten: 'Đấu tập' },
    { id: 'thi', ten: 'Thi tốt nghiệp' }, { id: 'dem', ten: 'Đêm cuộn thuật cấm' }, { id: 'to', ten: 'Tổ mới' }];
  const BAN = ['Nhật Minh', 'Lãnh Phong', 'Tiểu Mai'];
  const PHAN_THI = ['nem', 'dau', 'phan'];
  const CHI_SO = { hp: { ten: 'Thể lực', them: 20 }, ck: { ten: 'Chakra', them: 10 }, sd: { ten: 'Sức đánh', them: 2 } };

  function timToc(lang, toc) {
    const l = LANG.find(x => x.id === lang);
    return l && l.toc.find(x => x.id === toc);
  }
  function taoMoi({ lang, toc, ten }, ngau = Math.random) {
    ten = String(ten || '').trim().replace(/\s+/g, ' ');
    if (!timToc(lang, toc)) throw Error('Gia tộc không thuộc làng đã chọn');
    if (ten.length < 2 || ten.length > 14) throw Error('Tên cần từ 2 đến 14 chữ');
    return { ban: 1, lang, toc, ten, kin: HE[Math.min(4, Math.floor(ngau() * 5))], hang: 'hoc-vien', nv: 0, td: {},
      sm: 100, tn: 0, cong: { hp: 0, ck: 0, sd: 0 }, thuat: [], com: 5, thi: null, lanThi: 0, xong: false };
  }
  const chiSo = S => ({ hp: 100 + S.cong.hp * 20, ck: 80 + S.cong.ck * 10, sd: 10 + S.cong.sd * 2 });
  const giaCong = (S, k) => 100 + S.cong[k] * 60;
  function cong(S, k) {
    if (!CHI_SO[k] || S.tn < giaCong(S, k)) return false;
    S.tn -= giaCong(S, k); S.cong[k]++;
    if (NV[S.nv]?.id === 'moc') S.td.cong = 1;
    return true;
  }
  function luyen(S, diem) { diem = Math.max(0, Math.round(diem)); S.sm += diem; S.tn += diem; }

  function suKien(S, loai, du) {
    const id = NV[S.nv]?.id, t = S.td;
    if (loai === 'gap' && id === 'nhap' && BAN.includes(du)) { t.gap = t.gap || []; if (!t.gap.includes(du)) t.gap.push(du); }
    if (loai === 'ha-moc' && id === 'moc') t.moc = Math.min(5, (t.moc || 0) + 1);
    if (loai === 'la' && du === true && id === 'la') t.la = 1;
    if (loai === 'bia' && id === 'bia' && du >= 7) t.bia = 1;
    if (loai === 'hoc' && THUAT[du] && S.nv >= 4) {
      if (!S.thuat.includes(du)) S.thuat.push(du);
    }
    if (loai === 'dung' && id === 'thuat' && S.thuat.includes(du)) t[du] = 1;
    if (loai === 'thang-dau' && id === 'dau') t.dau = 1;
    if (loai === 'ha-trum' && id === 'dem') t.trum = 1;
    if (loai === 'dem' && S.nv >= 1) S.com = Math.min(9, S.com + 1);
  }
  function mucTieu(S) {
    const t = S.td, xong = duDieuKien(S);
    if (S.nv >= NV.length) return ['Hết chương 1. Bạn vẫn có thể luyện tập', '', ''];
    const id = NV[S.nv].id;
    if (xong && id !== 'thi' && id !== 'to') return ['Về báo với thầy Bạch Mộc', '', 'thay'];
    switch (id) {
      case 'nhap': return ['Làm quen bạn cùng lớp', (t.gap || []).length + '/3', 'ban'];
      case 'moc': return (t.moc || 0) < 5 ? ['Đánh ngã mộc nhân', (t.moc || 0) + '/5', 'moc'] : ['Bấm bảng tên, cộng tiềm năng', '0/1', 'cong'];
      case 'la': return ['Gặp thầy, tập giữ lá trên trán', '', 'thay'];
      case 'bia': return ['Tới bia gỗ, ném trúng 7/10', '', 'bia'];
      case 'thuat': {
        const thieu = Object.keys(THUAT).filter(k => !S.thuat.includes(k));
        if (thieu.length) return ['Gặp thầy, học ' + THUAT[thieu[0]].ten, S.thuat.length + '/3', 'thay'];
        const k = Object.keys(THUAT).find(k => !t[k]);
        return [k === 'the' ? 'Thế thân đúng lúc mộc nhân xoay đánh' : 'Dùng thử ' + THUAT[k].ten, '', k === 'the' ? 'xoay' : 'dung-' + k];
      }
      case 'dau': return ['Đấu tập với Lãnh Phong', '', 'phong'];
      case 'thi': return ['Gặp thầy để vào thi', S.thi ? S.thi.length + '/3' : '', 'thay'];
      case 'dem': return ['Đuổi theo kẻ trộm cuộn thuật cấm', '', 'dem'];
      default: return ['Gặp thầy nghe tin về tổ mới', '', 'thay'];
    }
  }
  function duDieuKien(S) {
    const t = S.td;
    switch (NV[S.nv]?.id) {
      case 'nhap': return (t.gap || []).length === 3;
      case 'moc': return t.moc >= 5 && !!t.cong;
      case 'la': return !!t.la;
      case 'bia': return !!t.bia;
      case 'thuat': return !!(t.phan && t.bien && t.the);
      case 'dau': return !!t.dau;
      case 'thi': return S.hang === 'ha-nhan';
      case 'dem': return !!t.trum;
      case 'to': return true;
      default: return false;
    }
  }
  function traBai(S) {
    if (!duDieuKien(S)) return false;
    luyen(S, 100 + S.nv * 40); S.com = Math.min(9, S.com + 2);
    S.nv++; S.td = {};
    if (S.nv >= NV.length) S.xong = true;
    return true;
  }
  // Kỳ thi: ba phần theo đúng thứ tự, trượt phần nào thì dừng và vẫn là học viên.
  function vaoThi(S) {
    if (NV[S.nv]?.id !== 'thi' || S.hang !== 'hoc-vien') return false;
    S.thi = []; S.lanThi++; return true;
  }
  function chamThi(S, phan, dat) {
    if (!S.thi || PHAN_THI[S.thi.length] !== phan) return 'sai-luot';
    if (dat !== true) { S.thi = null; return 'truot'; }
    S.thi.push(phan);
    if (S.thi.length < PHAN_THI.length) return 'tiep';
    S.thi = null; S.hang = 'ha-nhan'; return 'do';
  }
  const dungAn = (thuat, day) => THUAT[thuat].an.length === day.length && THUAT[thuat].an.every((x, i) => x === day[i]);

  function doc(chuoi) {
    try {
      const S = JSON.parse(chuoi);
      if (!S || S.ban !== 1 || !timToc(S.lang, S.toc) || !HE.includes(S.kin)) return null;
      if (!Number.isInteger(S.nv) || S.nv < 0 || S.nv > NV.length || !Array.isArray(S.thuat)) return null;
      S.thi = null; // tắt máy giữa kỳ thi thì thi lại từ đầu
      return S;
    } catch { return null; }
  }
  return { LANG, HE, AN, THUAT, NV, BAN, PHAN_THI, CHI_SO, timToc, taoMoi, chiSo, giaCong, cong, luyen, suKien, mucTieu,
    duDieuKien, traBai, vaoThi, chamThi, dungAn, doc };
});
