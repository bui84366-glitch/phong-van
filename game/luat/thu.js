// Thú triệu hồi: dùng như đệ tử NRO, cách lấy theo phim. Vĩ thú: hiếm, mượn sức ba ngày.
(function (goc, tao) {
  if (typeof module === 'object' && module.exports) module.exports = tao(require('./suc-manh.js'));
  else goc.Thu = tao(goc.SucManh);
})(this, function (M) {
  'use strict';
  // nang: phần mạnh của loài (máu, đánh, giữ chân, hồi, nhanh, dò), dùng để giữ tám loài ngang nhau.
  const THU = {
    coc: { ten: 'Cóc', que: 'Núi Cóc', dauDan: 'Đại Cóc sẹo mắt', thu: 'Ngồi vững trên lưng cóc đại ca tới lúc mặt trời lặn, bị hất xuống thì làm lại', nang: { mau: 3, danh: 3, giu: 1, hoi: 0, nhanh: 1, do: 0 }, kyNang: ['Nhảy đè', 'Phun dầu', 'Lưỡi kéo', 'Bụng cóc nuốt đòn'], phim: 'N57, N79' },
    ran: { ten: 'Rắn', que: 'Động Rắn', dauDan: 'Đại Xà tím', thu: 'Đứng yên trước mắt Đại Xà, sát khí dồn tới cũng không lùi một bước', nang: { mau: 1, danh: 3, giu: 3, hoi: 0, nhanh: 1, do: 0 }, kyNang: ['Quấn siết', 'Nọc độc', 'Chui đất cắn', 'Lột da chịu thay'], phim: 'N28, N68, N95–96' },
    sen: { ten: 'Ốc sên', que: 'Rừng Ẩm', dauDan: 'Sên Trắng nghìn mảnh', thu: 'Chia chakra của mình để giữ sống năm người bị thương, không bỏ ai', nang: { mau: 3, danh: 0, giu: 1, hoi: 4, nhanh: 0, do: 0 }, kyNang: ['Bám người hồi máu', 'Phun axit', 'Tách mảnh cả đội', 'Đỡ thay chủ'], phim: 'N95–96, S160' },
    cho: { ten: 'Chó nhẫn', que: 'Đồi Gió', dauDan: 'Chó già mặt nhăn', thu: 'Lần theo mùi của một chiếc khăn qua ba ngả đường giả', nang: { mau: 1, danh: 2, giu: 2, hoi: 0, nhanh: 1, do: 2 }, kyNang: ['Đánh hơi kẻ ẩn', 'Cắn giữ chân', 'Tám con cùng vồ', 'Sủa phá ảo thuật'], phim: 'N17, S6' },
    khi: { ten: 'Khỉ', que: 'Vách Đá Khỉ', dauDan: 'Vua Khỉ lông trắng', thu: 'Đấu gậy tay đôi, rồi trả lời câu hỏi: con đánh vì ai?', nang: { mau: 2, danh: 4, giu: 1, hoi: 0, nhanh: 1, do: 0 }, kyNang: ['Ném đá', 'Hóa gậy cho chủ', 'Gậy dài quét ngang', 'Lồng gậy che thân'], phim: 'N71–72' },
    dieu: { ten: 'Diều hâu', que: 'Đỉnh Mây', dauDan: 'Diều đầu bạc', thu: 'Nhảy khỏi vách núi mà không dùng thuật, tin rằng nó sẽ đỡ', nang: { mau: 1, danh: 2, giu: 0, hoi: 0, nhanh: 3, do: 2 }, kyNang: ['Sà vuốt', 'Nhìn xa báo boss', 'Lông bay', 'Cõng chủ bay một đoạn'], phim: 'S209, S213' },
    rua: { ten: 'Rùa', que: 'Đảo Rùa Nhỏ', dauDan: 'Rùa già hay mắng', thu: 'Ngồi yên nghe mắng hết một nén nhang, cãi một câu là làm lại', nang: { mau: 5, danh: 1, giu: 1, hoi: 1, nhanh: 0, do: 0 }, kyNang: ['Mai chắn đòn', 'Dậm đất', 'Hét chỉnh nhịp', 'Thu mai cả đội'], phim: 'N22, N53' },
    meo: { ten: 'Mèo nhẫn', que: 'Phố Mèo Hoang', dauDan: 'Bà Mèo', thu: 'Đi qua căn phòng treo đầy chuông không một tiếng động, mang đúng món quà bà thích', nang: { mau: 1, danh: 2, giu: 1, hoi: 0, nhanh: 3, do: 1 }, kyNang: ['Cào ba nhịp', 'Đi không tiếng động', 'Lấy thêm đồ rơi', 'Chín mạng'], phim: 'S121, S189' }
  };
  const diemThu = t => Object.values(t.nang).reduce((x, y) => x + y, 0);
  const CHE_DO = { 'di-theo': 'Đi theo', 'che-cho': 'Che chở chủ', 'cung-danh': 'Cùng đánh', 've-xu': 'Về xứ' };
  const MOC = [0, 300e3, 4e6, 110e6];
  const soKyNang = sm => MOC.filter(m => sm >= m).length;
  const chiaDiem = (diem, cheDo) => Math.round(diem * ({ 'cung-danh': .5, 'che-cho': .25, 'di-theo': .1 }[cheDo] || 0));
  const canSM = M.CHANG[M.CHANG.findIndex(c => c.id === 'P03') - 1].sm;
  function ky(S, loai, quaBaiThu) {
    if (!THU[loai]) return { ok: false, vi: 'Không có loài này' };
    if (S.thu) return { ok: false, vi: 'Giao ước là chuyện cả đời, bạn đã ký với loài ' + THU[S.thu.loai].ten };
    if (S.sm < canSM) return { ok: false, vi: 'Cần ' + M.so(canSM) + ' sức mạnh' };
    if (!quaBaiThu) return { ok: false, vi: 'Chưa qua bài thử của ' + THU[loai].dauDan };
    S.thu = { loai, sm: 2000, tn: 0, cheDo: 'di-theo', lai: 0, hop: 0, hopLai: 0 }; S.thuat['trieu-hoi'] = 1;
    return { ok: true };
  }
  const guc = (S, giay) => { S.thu.lai = giay + 120; };
  const goiDuoc = (S, giay) => !!S.thu && giay >= S.thu.lai;
  // Hợp sức: thú và chủ thành một trong một phút, mạnh thêm một nửa.
  const HOP = { giay: 60, nghi: 300, them: .5 };
  function hopSuc(S, giay) { if (!goiDuoc(S, giay) || giay < S.thu.hopLai) return false; S.thu.hop = giay + HOP.giay; S.thu.hopLai = giay + HOP.giay + HOP.nghi; return true; }
  const dangHop = (S, giay) => !!S.thu && giay < S.thu.hop;

  const VI_THU = {
    1: { duoi: 1, ten: 'Nhất Vĩ', con: 'Chồn cát', he: 'phong', cach: 'Đánh thức người đang ngủ say trên trán nó', suc: 'Cát tự đỡ một đòn mỗi mười giây', phim: 'N78–80' },
    2: { duoi: 2, ten: 'Nhị Vĩ', con: 'Mèo lửa xanh', he: 'hoa', cach: 'Dập ba ngọn lửa xanh đúng thứ tự nó liếm vuốt', suc: 'Đòn nào cũng thiêu cháy', phim: 'S72, S329' },
    3: { duoi: 3, ten: 'Tam Vĩ', con: 'Rùa ba đuôi', he: 'thuy', cach: 'Đánh khi nó ngửa bụng sau cú lăn, mai thì không vỡ', suc: 'Mai nước giảm một phần ba đòn', phim: 'S92, S101–112' },
    4: { duoi: 4, ten: 'Tứ Vĩ', con: 'Vượn dung nham', he: 'hoa', cach: 'Gọi đúng tên thật của nó giữa trận', suc: 'Đấm làm chảy giáp đối thủ', phim: 'S326–328' },
    5: { duoi: 5, ten: 'Ngũ Vĩ', con: 'Ngựa đầu cá heo', he: 'thuy', cach: 'Tránh cú húc hơi nóng, bám sừng khi nó thở', suc: 'Chạy nhanh hơn và húc văng', phim: 'S326' },
    6: { duoi: 6, ten: 'Lục Vĩ', con: 'Sên bong bóng', he: 'thuy', cach: 'Thổi vỡ bong bóng trước khi chúng chạm bạn mình', suc: 'Nhả axit làm yếu giáp', phim: 'S144–151' },
    7: { duoi: 7, ten: 'Thất Vĩ', con: 'Bọ cánh bảy đuôi', he: 'phong', cach: 'Bịt mắt chống bụi phấn rồi hạ từ dưới bụng', suc: 'Nhảy hai lần giữa không', phim: 'S329' },
    8: { duoi: 8, ten: 'Bát Vĩ', con: 'Bò tám vòi', he: 'loi', cach: 'Đối đáp đúng vần câu hát của nó', suc: 'Thêm một nhịp đánh vào mỗi chuỗi đòn', phim: 'S142–143, S243' },
    9: { duoi: 9, ten: 'Cửu Vĩ', con: 'Cáo chín đuôi', he: null, cach: 'Kéo co chakra với nó, buông hận thù thì mới thắng', suc: 'Hồi chakra gấp ba, áo chakra đỏ', phim: 'N1, S243–247' }
  };
  // G giữ người đang mang. Giờ tính bằng giờ thật.
  const GIO_MANG = 72;
  const aiMang = (G, duoi, gio) => G[duoi] && gio < G[duoi].het ? G[duoi].ai : null;
  function tran(G, duoi, ai, gio) {
    if (aiMang(G, duoi, gio)) return { ok: false, vi: 'Đang có người mang ' + VI_THU[duoi].ten };
    for (const d in VI_THU) if (aiMang(G, d, gio) === ai) return { ok: false, vi: 'Mỗi người chỉ mang một vĩ thú' };
    G[duoi] = { ai, het: gio + GIO_MANG }; return { ok: true };
  }
  return { THU, CHE_DO, MOC, HOP, VI_THU, GIO_MANG, diemThu, soKyNang, chiaDiem, ky, guc, goiDuoc, hopSuc, dangHop, tran, aiMang };
});
