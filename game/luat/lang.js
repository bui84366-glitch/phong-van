// Năm làng và mười tám gia tộc. Mọi tên lấy từ phim nằm ở tệp này để đổi được nhanh.
(function (goc, tao) {
  if (typeof module === 'object' && module.exports) module.exports = tao();
  else goc.Lang = tao();
})(this, function () {
  'use strict';
  // dau: ba chương mở đầu riêng của từng làng. Từ kỳ thi Trung nhẫn cả năm làng đi chung truyện.
  const LANG = {
    la: { ten: 'Làng Lá', dung: 'Hokage', nuoc: 'Hỏa Quốc', mau: '#3f8f4a', canh: 'Rừng lớn, vách núi khắc mặt các Hokage',
      dau: ['Học viện dưới chân núi khắc mặt, đêm mất cuộn thuật cấm', 'Bài lấy chuông của thầy Thượng nhẫn', 'Hộ tống người thợ xây cầu qua vùng sương mù'], thay: ['Thầy Bạch Mộc', 'Cô Lam Chi'] },
    cat: { ten: 'Làng Cát', dung: 'Kazekage', nuoc: 'Phong Quốc', mau: '#c99a4a', canh: 'Nhà đất tròn giữa sa mạc, bão cát chiều tối',
      dau: ['Học viện trong hẻm đá, đêm mất cuộn thuật cấm', 'Giữ bầu nước qua một đêm bão cát', 'Hộ tống đoàn lạc đà, gặp cậu bé điều khiển cát'], thay: ['Thầy Hoàng Sa', 'Bà Mộc Hương'] },
    suong: { ten: 'Làng Sương Mù', dung: 'Mizukage', nuoc: 'Thủy Quốc', mau: '#4a86b8', canh: 'Đảo đá, cầu gỗ, sương quanh năm',
      dau: ['Học viện từng có kỳ thi tàn nhẫn, đêm mất cuộn thuật cấm', 'Tìm chuông trong sương chỉ bằng tai', 'Đuổi theo kiếm khách bỏ làng và cậu bé gương băng'], thay: ['Thầy Hải Vân', 'Cô Tuyết Ngân'] },
    may: { ten: 'Làng Mây', dung: 'Raikage', nuoc: 'Lôi Quốc', mau: '#d8b63c', canh: 'Nhà trên đỉnh núi, biển mây, sấm xa',
      dau: ['Học viện trên đỉnh mây, đêm mất cuộn thuật cấm', 'Bài thử hai người một đòn', 'Canh thung lũng sấm, chặn kẻ trộm cuộn phong ấn'], thay: ['Thầy Lôi Hạc', 'Cô Kim Vũ'] },
    da: { ten: 'Làng Đá', dung: 'Tsuchikage', nuoc: 'Thổ Quốc', mau: '#9a7358', canh: 'Tháp đá, vực sâu, cầu treo',
      dau: ['Học viện trong lòng núi, đêm mất cuộn thuật cấm', 'Giữ tảng đá không lăn suốt một nén nhang', 'Lấy lại cuộn thuật từ người thợ đất sét bỏ làng'], thay: ['Thầy Thạch Sơn', 'Cô Hồng Ngọc'] }
  };
  const VAI = { 'danh-gan': 'Đánh gần', 'chiu-don': 'Chịu đòn', 'danh-xa': 'Đánh xa', 'giu-chan': 'Giữ chân đối thủ' };
  // cong: phần lợi tính bằng phần trăm. Mỗi gia tộc được chừng 12 điểm lợi, xem diemLoi.
  const TOC = {
    hyuga: { ten: 'Hyūga', lang: 'la', loai: 'huyet-ke', vai: 'danh-gan', thuat: ['nhu-quyen', 'hoi-thien', 'sau-tu-chuong'], cong: { sd: 6, thay: 20 },
      mota: 'Mắt trắng nhìn thấy dòng chakra, đánh nhẹ mà đau bên trong.', dau: 'Mắt trắng không con ngươi', loi: 'Đánh gần mạnh hơn, thấy kẻ đang ẩn', gia: 'Có một điểm mù sau lưng, mở mắt trắng thì hao chakra', phim: 'N46–47, N60–62' },
    nara: { ten: 'Nara', lang: 'la', loai: 'bi-thuat', vai: 'giu-chan', thuat: ['bong-troi', 'bong-bop', 'bong-khau'], cong: { giu: 20, ck: 5 },
      mota: 'Kéo dài bóng mình để trói bóng người khác.', dau: 'Tóc buộc cao, khuyên tai', loi: 'Trói lâu hơn, nhiều chakra hơn', gia: 'Đứng yên khi giữ bóng, trời tối thì bóng ngắn lại', phim: 'N43, N64–65, S78–88' },
    akimichi: { ten: 'Akimichi', lang: 'la', loai: 'bi-thuat', vai: 'chiu-don', thuat: ['phinh-to', 'xe-lan', 'canh-buom'], cong: { hp: 12 },
      mota: 'Đổi sức ăn thành chakra, thân thể lớn lên.', dau: 'Vòng xoáy trên hai má', loi: 'Nhiều máu nhất', gia: 'Mau đói gấp rưỡi người khác', phim: 'N113–114, S274' },
    inuzuka: { ten: 'Inuzuka', lang: 'la', loai: 'bi-thuat', vai: 'danh-gan', thuat: ['nanh-xoay', 'nguoi-cho', 'soi-hai-dau'], cong: { nhanh: 7, thay: 15 },
      mota: 'Lớn lên cùng một con chó nhẫn, đánh đôi với nó.', dau: 'Hai vệt đỏ trên má, chó con đi theo', loi: 'Chạy nhanh hơn, đánh hơi ra kẻ ẩn', gia: 'Khói cay và mùi nồng làm mất hướng lâu gấp đôi', phim: 'N44, N120' },
    yamanaka: { ten: 'Yamanaka', lang: 'la', loai: 'bi-thuat', vai: 'giu-chan', thuat: ['chuyen-tam', 'loan-tam', 'truyen-tam'], cong: { chong: 15, giu: 15 },
      mota: 'Đưa ý nghĩ của mình vào đầu người khác.', dau: 'Tóc dài sáng màu, hoa cài', loi: 'Khó bị ảo thuật, khống chế lâu hơn', gia: 'Khi nhập hồn, thân mình đứng yên không đỡ được', phim: 'N41, S79, S364–365' },
    aburame: { ten: 'Aburame', lang: 'la', loai: 'bi-thuat', vai: 'danh-xa', thuat: ['dan-bo', 'tuong-bo', 'cau-bo'], cong: { hut: 6, thay: 20 },
      mota: 'Nuôi bọ trong người, bọ hút chakra của đối thủ.', dau: 'Kính đen, cổ áo che miệng', loi: 'Đòn xa hút chakra, bọ báo có kẻ ẩn', gia: 'Bọ ăn bớt một phần mười chakra tối đa, sợ lửa', phim: 'N40, N74, N148' },
    kazekage: { ten: 'Kazekage', lang: 'cat', loai: 'huyet-ke', vai: 'chiu-don', thuat: ['khien-cat', 'quan-tai-cat', 'mo-cat'], cong: { do: 7, hp: 3 },
      mota: 'Cát tự bay lên che chủ và bóp chặt đối thủ.', dau: 'Bầu cát sau lưng', loi: 'Cát đỡ bớt đòn', gia: 'Chậm chân, gặp nước thì cát nặng lại', phim: 'N48–50, N126, S4–5' },
    roi: { ten: 'Đội Con Rối', lang: 'cat', loai: 'ky-nang', vai: 'danh-xa', thuat: ['roi-qua', 'roi-kien', 'tram-roi'], cong: { tam: 20, sd: 5 },
      mota: 'Điều khiển rối gỗ bằng sợi chakra từ mười đầu ngón tay.', dau: 'Mặt vẽ sọc tím, rối quấn vải', loi: 'Đánh xa nhất, rối ra đòn thay mình', gia: 'Rối hỏng phải sửa, bị áp sát thì yếu', phim: 'N41, N125, S20–27' },
    quat: { ten: 'Phái Quạt Gió', lang: 'cat', loai: 'ky-nang', vai: 'giu-chan', thuat: ['quat-bao', 'chon-gio', 'quat-lon'], cong: { nt: 6, day: 20 },
      mota: 'Quạt sắt lớn tạo ra bão, hất cả đám đông.', dau: 'Quạt lớn đeo lưng', loi: 'Thuật mạnh hơn, đẩy lùi xa hơn', gia: 'Quạt nặng nên né chậm hơn một nhịp', phim: 'N43, N64, N125' },
    hozuki: { ten: 'Hōzuki', lang: 'suong', loai: 'bi-thuat', vai: 'chiu-don', thuat: ['hoa-nuoc', 'tay-nuoc', 'sung-nuoc'], cong: { do: 8, hoi: 10 },
      mota: 'Thân mình hóa thành nước, đòn chém đi xuyên qua.', dau: 'Răng nhọn, bình nước bên hông', loi: 'Đỡ đòn đánh thường, hồi máu nhanh hơn', gia: 'Sét đánh đau gấp rưỡi, phải uống nước đều', phim: 'S115, S300–302' },
    yuki: { ten: 'Yuki', lang: 'suong', loai: 'huyet-ke', vai: 'danh-xa', thuat: ['kim-nuoc', 'guong-bang', 'rong-bang'], cong: { nt: 5, giu: 15 },
      mota: 'Gộp gió và nước thành băng, ẩn trong gương.', dau: 'Da trắng, tóc dài, trâm băng', loi: 'Đòn làm chậm, thuật mạnh hơn', gia: 'Lửa làm tan băng rất nhanh', phim: 'N12–19' },
    kaguya: { ten: 'Kaguya', lang: 'suong', loai: 'huyet-ke', vai: 'danh-gan', thuat: ['dieu-lieu', 'dieu-tra-mi', 'rung-xuong'], cong: { sd: 10 },
      mota: 'Xương mọc ra thành kiếm và giáp.', dau: 'Hai chấm đỏ trên trán', loi: 'Đánh gần đau nhất', gia: 'Ra thuật mạnh thì mất máu của chính mình', phim: 'N121–127' },
    yotsuki: { ten: 'Yotsuki', lang: 'may', loai: 'ky-nang', vai: 'danh-gan', thuat: ['don-kim', 'vat-sam', 'ao-set'], cong: { sd: 5, hp: 6 },
      mota: 'Thân thể rèn như sắt, lao vào cùng tiếng sấm.', dau: 'Da ngăm, xăm hình trên vai', loi: 'Vừa khỏe vừa đánh đau', gia: 'Đánh thẳng nên dễ bị thế thân đánh lừa', phim: 'S143, S202–203' },
    chinoike: { ten: 'Chinoike', lang: 'may', loai: 'huyet-ke', vai: 'giu-chan', thuat: ['mat-me', 'nuoc-do', 'rong-do'], cong: { chong: 15, nt: 5 },
      mota: 'Mắt đỏ sẫm, điều khiển nước giàu sắt và ảo ảnh.', dau: 'Mắt đỏ sẫm, áo choàng dài', loi: 'Khó bị ảo thuật, thuật mạnh hơn', gia: 'Dùng mắt lâu thì choáng, ở nơi khô thuật yếu đi', phim: 'S484–488' },
    kiem: { ten: 'Đội Kiếm Mây', lang: 'may', loai: 'ky-nang', vai: 'danh-gan', thuat: ['trang-khuyet', 'chem-doi', 'kiem-set'], cong: { sd: 5, nhanh: 5 },
      mota: 'Kiếm dài và lối chém nối nhau của Làng Mây.', dau: 'Kiếm dài sau lưng', loi: 'Nhanh và chém xa hơn tay không', gia: 'Bị đánh rơi kiếm thì yếu trong năm giây', phim: 'S199, S262, S269' },
    kamizuru: { ten: 'Kamizuru', lang: 'da', loai: 'bi-thuat', vai: 'danh-xa', thuat: ['mat-dinh', 'phan-than-sap', 'nghin-ngoi'], cong: { giu: 15, tam: 20 },
      mota: 'Nuôi ong nhẫn, mật dính chân, ngòi có độc.', dau: 'Khăn sọc vàng đen', loi: 'Đòn làm dính chân, ong bay xa', gia: 'Khói làm ong tan đàn', phim: 'N148–151' },
    no: { ten: 'Đội Nổ', lang: 'da', loai: 'huyet-ke', vai: 'danh-xa', thuat: ['chim-dat', 'nhen-no', 'rong-dat'], cong: { nt: 10 },
      mota: 'Trộn chakra vào đất sét, nặn thành thú rồi cho nổ.', dau: 'Túi đất sét hai bên hông', loi: 'Thuật đau nhất', gia: 'Hết đất sét thì phải dừng, sét làm bom tịt', phim: 'S4–6, S123–124, S265' },
    tsuchikage: { ten: 'Dòng Tsuchikage', lang: 'da', loai: 'ky-nang', vai: 'chiu-don', thuat: ['da-nhe', 'da-nang', 'khoi-tran'], cong: { do: 6, day: 12, hp: 2 },
      mota: 'Làm người và đá nặng lên hoặc nhẹ đi.', dau: 'Áo giáp vai lệch, vòng đá', loi: 'Đỡ đòn tốt, không bị hất ngã', gia: 'Dùng lâu thì đau lưng, đi chậm một lúc', phim: 'S199, S256, S322' }
  };
  // Giá trị của một phần trăm lợi, dùng để giữ các gia tộc ngang nhau.
  const NANG = { hp: 1, ck: .8, sd: 1.2, nt: 1.2, do: 1.3, nhanh: 1.2, hut: 1.2, hoi: .2, giu: .4, chong: .4, thay: .25, tam: .3, day: .22 };
  const TEN_LOI = { hp: 'máu', ck: 'chakra', sd: 'sức đánh', nt: 'sức thuật', do: 'giảm đòn', nhanh: 'tốc độ', hut: 'hút chakra', hoi: 'hồi máu', giu: 'thời gian giữ chân', chong: 'chống ảo thuật', thay: 'thấy kẻ ẩn', tam: 'tầm đánh', day: 'đẩy lùi' };
  const diemLoi = t => Math.round(Object.entries(t.cong).reduce((a, [k, v]) => a + NANG[k] * v, 0) * 10) / 10;
  const TOC_TRUYEN = {
    uchiha: { ten: 'Uchiha', vi: 'Đã bị diệt tộc trong một đêm. Muốn có Sharingan phải đi đường phản làng.' },
    uzumaki: { ten: 'Uzumaki', vi: 'Làng đã mất, người còn sống tan tác khắp nơi. Gặp trong truyện phong ấn.' },
    senju: { ten: 'Senju', vi: 'Dòng của Hokage Đệ Nhất, còn rất ít người. Mộc Độn chỉ mình ông có.' },
    jugo: { ten: 'Tộc của Jūgo', vi: 'Nguồn gốc của ấn nguyền. Gặp trong truyện hang của thầy rắn.' }
  };
  const tocCua = lang => Object.keys(TOC).filter(k => TOC[k].lang === lang).map(k => ({ id: k, ...TOC[k] }));
  return { LANG, VAI, TOC, TOC_TRUYEN, NANG, TEN_LOI, tocCua, diemLoi };
});
