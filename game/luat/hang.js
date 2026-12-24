// Đường ninja: hạng, kỳ thi, trưởng làng, bỏ làng, Sharingan, biến hình, hệ thứ hai, cứu người.
(function (goc, tao) {
  if (typeof module === 'object' && module.exports) module.exports = tao(require('./suc-manh.js'), require('./nguoi.js'));
  else goc.Hang = tao(goc.SucManh, goc.Nguoi);
})(this, function (M, N) {
  'use strict';
  const sai = vi => ({ ok: false, vi }), smCua = id => M.CHANG.find(c => c.id === id).sm;
  const HANG = {
    'hoc-vien': { ten: 'Học viên', cach: 'Nhập học', can: 0 },
    'ha-nhan': { ten: 'Hạ nhẫn', cach: 'Đỗ kỳ thi tốt nghiệp, thầy trao băng trán', can: 15e3 },
    'trung-nhan': { ten: 'Trung nhẫn', cach: 'Qua kỳ thi Trung nhẫn. Giám khảo chấm cách đánh, không bắt phải vô địch', can: 72e3 },
    'thuong-nhan': { ten: 'Thượng nhẫn', cach: 'Đủ điều kiện rồi trưởng làng phong. Ba ngày chưa ai phong thì hội đồng làng phong thay', can: 2.2e6 },
    'truong-lang': { ten: 'Trưởng làng', cach: 'Dân làng bầu, tám tuần một mùa', can: 6.8e6 }
  };

  // Kỳ thi Trung nhẫn: mỗi ngày hai lần, chia năm hạng sức mạnh như đại hội của NRO.
  const GIO_THI = [12, 20], CHO_THI = 16;
  const gioThiKe = gio => GIO_THI.find(g => g >= gio) || GIO_THI[0] + 24;
  const soThiSinhMay = nguoi => (CHO_THI - nguoi % CHO_THI) % CHO_THI;
  const doiThuMay = (sm, vong) => Math.round(sm * [1.2, 1.5, 2, 2.6][vong - 1]);
  const HANG_DAU = [['Hạ nhẫn mới', 110e3], ['Hạ nhẫn cứng', 1.3e6], ['Trung nhẫn', 12e6], ['Thượng nhẫn', 110e6], ['Huyền thoại', Infinity]].map(([ten, den]) => ({ ten, den }));
  const hangDau = sm => HANG_DAU.find(h => sm <= h.den);

  // Năm cửa Sharingan. han: để sức mạnh vượt mức này mà chưa qua thì mắt dừng mãi mãi. gio: số giờ công sức dự tính.
  const CUA = [
    { id: 'bo-lang', ten: 'Bỏ làng trong đêm', han: 170e3, gio: 2, phim: 'N109' }, { id: 'an-nguyen', ten: 'Chịu ấn nguyền', han: 460e3, gio: 4, phim: 'N31' },
    { id: 'trang-do', ten: 'Đêm trăng đỏ, hạ 30 người giữ làng', han: 1.3e6, gio: 6, phim: 'S141' }, { id: 'nguoi-anh', ten: 'Đấu người anh mắt đỏ', han: 3.9e6, gio: 8, phim: 'S135–138' },
    { id: 'van-hoa', ten: 'Mở mắt Vạn Hoa', han: Infinity, gio: 10, phim: 'S137' }
  ];
  // cong: mạnh thêm bao nhiêu phần trăm. hao: mỗi giây mất mấy phần trăm chakra.
  const MAT = [{ ten: 'Mắt một dấu', cong: 15, hao: 1, phep: 'Thấy trước hướng đòn của đối thủ' }, { ten: 'Mắt hai dấu', cong: 28, hao: 1.5, phep: 'Chép một thuật vừa nhìn thấy, dùng được trong trận đó' }, { ten: 'Mắt ba dấu', cong: 42, hao: 2, phep: 'Nhìn vào mắt làm đối thủ mê hai giây' }, { ten: 'Mắt Vạn Hoa', cong: 65, hao: 3, phep: 'Một thuật riêng của đôi mắt: lửa đen, ảo cảnh hoặc giáp chakra' }];
  function boLang(S) {
    if (S.hang === 'hoc-vien') return sai('Học viên chưa được một mình ra khỏi làng');
    if (S.phan) return sai('Bạn đang ở ngoài làng rồi');
    S.phan = true; const conMat = !S.matDung && (S.cua || 0) === 0 && S.sm < CUA[0].han; if (conMat) S.cua = 1; else if (!S.cua) S.matDung = true;
    return { ok: true, conMat };
  }
  function quaCua(S, id) {
    const i = CUA.findIndex(c => c.id === id), da = S.cua || 0;
    if (S.hang === 'hoc-vien') return sai('Học viên chưa được một mình ra khỏi làng');
    if (S.matDung) return sai('Đã lỡ hạn, mắt dừng ở mức này mãi mãi');
    if (i !== da) return sai(i < da ? 'Cửa này đã qua' : 'Phải qua cửa ' + CUA[da].ten + ' trước');
    if (i > 0 && !S.phan) return sai('Đường này chỉ dành cho người đang bỏ làng');
    if (S.sm >= CUA[i].han) { S.matDung = true; return sai('Sức mạnh đã vượt ' + M.so(CUA[i].han) + ', cửa này đóng lại'); }
    if (i === 0) return boLang(S);
    S.cua = i + 1; return { ok: true };
  }
  const mat = S => (S.cua || 0) < 2 ? null : { cap: S.cua - 1, ...MAT[S.cua - 2] };
  // Dùng mắt nhiều thì nhìn mờ dần. phut: tổng số phút đã mở mắt mà chưa nghỉ. Nghỉ một giờ lấy lại mười phút.
  const moMat = phut => Math.max(.5, 1 - phut / 200);
  function veLang(S, duocTha) { if (!S.phan) return sai('Bạn vẫn là người của làng'); if (!duocTha) return sai('Trưởng làng chưa tha'); S.phan = false; return { ok: true }; }

  // Biến hình: ai trong phim có thì mới có, mạnh lên nhưng phải trả giá.
  const BIEN_HINH = {
    'tam-cong': { ten: 'Mở Cổng Cơ Thể', cong: 60, giay: 40, gia: 'Hết giờ thì kiệt sức, còn một phần mười máu và một phút không hồi được', cho: 'Người luyện đủ bảy cấp thể thuật', phim: 'N49–50, S418–420' },
    'hien-nhan': { ten: 'Hiền Nhân', cong: 45, giay: 90, gia: 'Phải đứng yên gom chakra đất trời mười giây, nhúc nhích là mất hết', cho: 'Người đã qua bài thử ở quê của thú triệu hồi', phim: 'S155, S163–165' },
    'an-nguyen-1': { ten: 'Ấn nguyền bậc một', cong: 25, giay: 60, gia: 'Mỗi giây mất một phần trăm máu, ý chí yếu thì hai giây cuối đánh cả bạn', cho: 'Ai bị đóng ấn mà sống sót, mười người chỉ một', phim: 'N31–33' },
    'an-nguyen-2': { ten: 'Ấn nguyền bậc hai', cong: 50, giay: 60, gia: 'Mỗi giây mất hai phần trăm máu, tan ấn thì choáng ba giây', cho: 'Chỉ kẻ phản làng', phan: true, phim: 'N114, N127–128' },
    'gia-toc': { ten: 'Dạng cuối của gia tộc', cong: 40, giay: 45, gia: 'Dùng xong rã rời, một phút sau chỉ còn nửa sức', cho: 'Người luyện thuật thứ ba của gia tộc lên cấp bảy', phim: 'N114, S274' },
    'vi-thu': { ten: 'Áo chakra vĩ thú', cong: 55, giay: 60, gia: 'Cả năm làng thấy bạn đang ở đâu, dùng quá tay thì mất điều khiển', cho: 'Người đang mang vĩ thú', phim: 'S143, S245–247' }
  };
  // Hai dạng cùng lúc thì dạng mạnh tính đủ, dạng còn lại tính một phần ba.
  const gop = ds => { const x = [...ds].sort((p, q) => q - p); return x.reduce((t, v, i) => t + (i ? v / 3 : v), 0); };

  // Hệ thứ hai: năm bước, tổng công sức bằng cả năm cửa Sharingan.
  const HE_HAI = [
    { ten: 'Cắt đôi một chiếc lá chỉ bằng chakra hệ mới', gio: 3, phim: 'S55–56' }, { ten: 'Tập cùng năm mươi bản sao, mệt gấp năm mươi lần', gio: 5, phim: 'S55–56' }, { ten: 'Chém đứt dòng thác trong ba giây', gio: 6, phim: 'S55–56' },
    { ten: 'Thắng năm bậc thầy mang hệ ấy', gio: 8, phim: 'S76' }, { ten: 'Giữ hai hệ trong một thuật suốt một trận boss mà không gục', gio: 8, phim: 'S88' }
  ];
  const congSuc = ds => ds.reduce((t, b) => t + b.gio, 0), HE = ['hoa', 'phong', 'loi', 'tho', 'thuy'];
  function heBuoc(S) { if (S.sm < smCua('P13')) return sai('Cần ' + M.so(smCua('P13')) + ' sức mạnh'); if ((S.heHai || 0) >= 5) return sai('Đã xong năm bước'); S.heHai = (S.heHai || 0) + 1; return { ok: true, xong: S.heHai === 5 }; }
  function themHe(S, he) {
    if (!HE.includes(he)) return sai('Không có hệ này'); if (heDangCo(S).includes(he)) return sai('Bạn đã có hệ này');
    if (S.he.length >= 2) return sai('Muốn thêm hệ nữa phải có trái tim của Kẻ nhiều tim'); if ((S.heHai || 0) < 5) return sai('Chưa xong năm bước luyện hệ thứ hai');
    S.he.push(he); return { ok: true };
  }
  function gheoTim(S, he) {
    if (S.he.length < 2) return sai('Cần học hệ thứ hai trước khi ghép tim');
    if (!HE.includes(he) || heDangCo(S).includes(he)) return sai('Trái tim này không hợp');
    S.tim = [...(S.tim || []), he]; return { ok: true };
  }
  const heDangCo = S => [...S.he, ...(S.tim || [])], gucMatTim = S => { S.tim = []; };

  // Cứu người chết trong phim. tu: chặng bắt đầu thấy dấu hiệu. chang: hết chặng này mà chưa xong thì mất.
  // Các bước không cho sức mạnh, để không ai lỡ hạn chỉ vì đang cứu người.
  const b = (...ds) => { const r = []; for (let i = 0; i < ds.length; i += 2) r.push({ ten: ds[i], gio: ds[i + 1] }); return r; };
  const CUU = {
    'bang-nhi': { tu: 'P01', chang: 'P05', phim: 'N17–19', mo: 'Gương quay về: đặt một tấm gương băng ở đâu cũng được, mỗi giờ một lần bấm là về đúng chỗ đó',
      buoc: b('Nhặt đủ chín mảnh gương trôi quanh cầu', 5, 'Tìm bà lang trên đảo tuyết, bà chỉ mở cửa cho người biết pha thuốc', 6, 'Canh lò thuốc ba đêm sương, không để tắt lửa', 6, 'Đấu với toán săn người bỏ làng mà không hạ ai', 7, 'Đưa hai người qua biển trước khi trời sáng', 8) },
    'co-tung': { tu: 'P02', chang: 'P05', phim: 'N74–80', mo: 'Giảng lại: mỗi tuần một lần, đổi một thuật đã nâng lấy lại toàn bộ tiềm năng đã cộng',
      buoc: b('Tìm ra bốn chỗ dựng kết giới trên mái nhà', 6, 'Gỡ một góc kết giới mà không bị lửa tím đốt', 6, 'Xin Vua Khỉ cho mượn gậy một lần', 7, 'Chặn thuật rút hồn đúng nhịp ấn cuối', 7, 'Giữ mạch chakra cho ông tới khi y sĩ tới', 8) },
    'ba-xuyen': { tu: 'P05', chang: 'P11', phim: 'S31', mo: 'Bếp thuốc của bà: ở nhà pha được mọi loại thuốc giải',
      buoc: b('Tìm cuốn sổ rối bà giấu trong kho cũ', 5, 'Nuôi sống mười hai cây thuốc giữa bão cát', 6, 'Sửa đôi rối cha mẹ cho cháu bà', 7, 'Gom chakra của một trăm người trong làng', 8, 'Chia thuật đổi mạng ra cho nhiều người cùng chịu', 7) },
    'lam-yen': { tu: 'P11', chang: 'P13', phim: 'S79–80', mo: 'Ván cờ mỗi ngày: thắng thầy thì việc ở bàn nhiệm vụ hôm đó thưởng gấp rưỡi',
      buoc: b('Thắng thầy một ván cờ chỉ với quân tốt', 5, 'Đọc sổ của trạm đổi tiền để biết đường chúng đi', 6, 'Nhận ra vòng tròn phản đòn trước khi máu kịp rơi', 7, 'Kéo hắn ra khỏi vòng hai mươi lần trong một trận', 8, 'Tới trước một nhịp, đỡ thay thầy nhát cuối', 7) },
    'van-du': { tu: 'P12', chang: 'P17', phim: 'S130–133', mo: 'Luyện Hiền Nhân sớm một chặng, và tên bạn được viết vào sách của thầy',
      buoc: b('Giải mật mã trong bảy cuốn tiểu thuyết của thầy', 6, 'Theo thầy qua cổng mưa mà không làm động mặt nước', 7, 'Lấy được một que đen đem về cho cóc già xem', 7, 'Chịu một thân thay thầy cho tới khi thầy gom đủ chakra', 8, 'Lặn xuống đáy hồ kéo thầy lên, còn mười giây hơi', 7) },
    'lanh-nguyet': { tu: 'P13', chang: 'P17', phim: 'S138, S141, S339', mo: 'Quạ báo tin: quạ bay về báo trước năm phút khi một boss sắp ra ở khu bạn đang đứng',
      buoc: b('Theo dấu quạ, ghép lại đêm trăng đỏ năm xưa', 7, 'Giữ kín điều vừa biết dù bị hỏi ba lần', 5, 'Tìm thuốc cho căn bệnh anh ấy giấu mọi người', 8, 'Vào ảo cảnh bảy mươi hai giờ và tự tìm đường ra', 8, 'Đứng giữa hai anh em ở đòn cuối', 8) },
    'truong-vu': { tu: 'P15', chang: 'P19', phim: 'S172–175', mo: 'Mưa báo khách: biết tên người vừa bước vào bản đồ bạn đang đứng',
      buoc: b('Nghe hết chuyện của ba đứa trẻ mồ côi', 5, 'Trồng lại hoa giấy trên mộ người bạn cũ', 6, 'Trả lời câu hỏi về hận thù mà không nói dối', 6, 'Xin mỗi làng một phần chakra, đủ năm làng', 9, 'Chia gánh thuật hồi sinh cho mười người cùng chịu', 8) },
    'chi-dien': { tu: 'P17', chang: 'P21', phim: 'S252–253', mo: 'Đôi cánh giấy: rơi từ trên cao thì lượn được một đoạn dài',
      buoc: b('Gấp một nghìn con hạc giấy cho trẻ Làng Mưa', 6, 'Giấu sáu trăm bùa nổ dưới đáy hồ mà không ướt', 7, 'Tìm ra thuật đổi thật thành mơ của kẻ đeo mặt nạ', 7, 'Giữ mặt hồ tách đôi đủ mười phút', 8, 'Đánh lạc hướng hắn để cô ấy bay đi', 6) },
    'bach-duc': { tu: 'P22', chang: 'P27', phim: 'S364', mo: 'Hộ vệ mắt trắng: khi vào hang bang hội, anh ấy đi cùng và chỉ chỗ bẫy ẩn',
      buoc: b('Gỡ dấu ấn chim lồng trên trán anh ấy', 8, 'Luyện cùng anh ấy một trăm chưởng không trượt', 6, 'Học cách xoay người đỡ gai gỗ từ mọi phía', 7, 'Giữ hàng đầu suốt một đợt gai, không ai được ngã', 7, 'Đỡ thay anh ấy hai mũi gai cuối cùng', 7) },
    'loc-son': { tu: 'P22', chang: 'P27', phim: 'S365', mo: 'Truyền tin: một ngày ba lần gọi cả tổ tới chỗ mình đang đứng',
      buoc: b('Học cách bày trận bằng bóng của mười người', 6, 'Dựng sở chỉ huy giả để đánh lạc hướng', 7, 'Đào đường hầm thoát ở phòng cảm nhận', 7, 'Đọc được hướng bom quái thú trước năm giây', 8, 'Đưa người cuối cùng ra khi trần đã sập', 7) },
    'anh-khong': { tu: 'P27', chang: 'P33', phim: 'S472–473', mo: 'Cõi riêng: rương đồ mở được ở bất cứ đâu, rộng gấp đôi',
      buoc: b('Nhặt lại mặt nạ vỡ và hỏi vì sao cậu ấy đeo nó', 6, 'Tìm bức ảnh tổ ba người ngày xưa', 6, 'Nhắc lại đúng câu cậu ấy từng nói về việc bỏ rơi bạn', 7, 'Bước qua năm cõi mà không lạc', 8, 'Đỡ mũi xương tan thành tro bằng cõi riêng của cậu ấy', 9) }
  };
  const hanCuu = id => smCua(CUU[id].chang), dauCuu = id => { const i = M.CHANG.findIndex(c => c.id === CUU[id].tu); return i ? M.CHANG[i - 1].sm : 0; };
  function cuuBuoc(S, id) {
    const c = CUU[id], ten = N.NGUOI[id].ten; S.cuu = S.cuu || {}; const da = S.cuu[id] || 0;
    if (da === 'mat') return sai(ten + ' đã ra đi'); if (da >= 5) return sai(ten + ' đã an toàn rồi'); if (S.sm < dauCuu(id)) return sai('Bạn chưa gặp ' + ten);
    if (S.sm >= hanCuu(id)) { S.cuu[id] = 'mat'; return sai('Không kịp nữa. ' + ten + ' ra đi như trong truyện'); }
    S.cuu[id] = da + 1; return { ok: true, buoc: c.buoc[da].ten, xong: da + 1 === 5 };
  }
  const daCuu = (S, id) => !!S.cuu && S.cuu[id] === 5;
  // Hạn gần nhất của những việc đang làm dở. Tự luyện lúc tắt game phải dừng trước mức này.
  function hanKe(S) {
    const ds = []; if (S.phan && !S.matDung && S.cua >= 1 && S.cua < 5) ds.push(CUA[S.cua].han);
    for (const [id, n] of Object.entries(S.cuu || {})) if (n !== 'mat' && n < 5) ds.push(hanCuu(id));
    return Math.min(Infinity, ...ds);
  }

  // Bị hạ khi đang phản làng: rơi một món, tiền thưởng trao xong thì về không.
  function haKePhan(p, laAmBo, rnd) {
    const roi = p.do.length ? p.do.splice(Math.floor(rnd() * p.do.length), 1)[0] : null;
    const tien = Math.round(p.thuong * (laAmBo ? 1.5 : 1)); p.thuong = 0;
    return { roi, tien };
  }
  // Bầu trưởng làng. phieu: người bầu -> tên ứng viên. Bằng phiếu thì người ứng cử trước thắng.
  function bau(ung, phieu) {
    const du = ung.filter(u => u.hang === 'thuong-nhan' && u.mua < 2), dem = t => Object.values(phieu).filter(x => x === t).length;
    return du.reduce((x, u) => dem(u.ten) > (x ? dem(x) : 0) ? u.ten : x, null);
  }
  return { HANG, GIO_THI, HANG_DAU, CUA, MAT, BIEN_HINH, HE_HAI, CUU, gioThiKe, soThiSinhMay, doiThuMay, hangDau, boLang, quaCua, mat, moMat, veLang, gop, congSuc, heBuoc, themHe, gheoTim, heDangCo, gucMatTim, hanCuu, cuuBuoc, daCuu, hanKe, haKePhan, bau };
});
