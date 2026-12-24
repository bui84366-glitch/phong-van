// Nhân vật: vai như phim, tên riêng của Phong Vân. Muốn đổi tên ai chỉ sửa tệp này.
(function (goc, tao) {
  if (typeof module === 'object' && module.exports) module.exports = tao(require('./lang.js'));
  else goc.Nguoi = tao(goc.Lang);
})(this, function (L) {
  'use strict';
  const NOI_KHAC = { 'khap-noi': 'Đi khắp nơi', mua: 'Làng Mưa', 'am-thanh': 'Làng Âm Thanh', sat: 'Thiết Quốc', 'nui-coc': 'Núi Cóc', chung: 'Làng nào cũng có' };
  const NHOM = { 'truong-lang': 'Trưởng làng', thay: 'Thầy Học viện', 'thay-cao': 'Thầy dạy thuật cao', ban: 'Bạn cùng lứa', 'giup-do': 'Người giúp đỡ', dich: 'Đối thủ', nghe: 'Người làm nghề' };
  // Sáu nghề làng nào cũng cần, tương ứng các cửa hàng và chỗ nhận việc của NRO.
  const NGHE = {
    'ban-viec': { ten: 'Người giữ bàn nhiệm vụ', lam: 'Giao việc hằng ngày, phát lương' }, mi: { ten: 'Chủ quán mì', lam: 'Bán mì cho no, no thì luyện nhanh hơn' }, ren: { ten: 'Thợ rèn', lam: 'Nâng đồ, khảm đá, sửa đồ' },
    'y-si': { ten: 'Y sĩ nhà thương', lam: 'Đón người gục, bán thuốc' }, cho: { ten: 'Chủ tiệm nhẫn cụ', lam: 'Bán đồ, nhận ký gửi' }, chim: { ten: 'Người nuôi chim đưa thư', lam: 'Gửi thư, gửi đồ, đưa đi xa' }
  };
  // id: tên, vai, nhóm, ở đâu, tập phim gợi vai này xuất hiện lần đầu.
  const BANG = {
    // Học viện
    'bach-moc': ['Thầy Bạch Mộc', 'Thầy chủ nhiệm hay mắng mà thương trò', 'thay', 'la', 'N1'], 'lam-chi': ['Cô Lam Chi', 'Cô dạy ném nhẫn cụ', 'thay', 'la', 'N3'],
    'hoang-sa': ['Thầy Hoàng Sa', 'Thầy ít nói, hay thử lòng trò', 'thay', 'cat', 'N37'], 'moc-huong': ['Bà Mộc Hương', 'Bà dạy nối dây chakra', 'thay', 'cat', 'S9'],
    'hai-van': ['Thầy Hải Vân', 'Thầy bịt một mắt, dạy nghe tiếng trong sương', 'thay', 'suong', 'S199'], 'tuyet-ngan': ['Cô Tuyết Ngân', 'Cô dạy chakra, ghét kỳ thi tàn nhẫn ngày xưa', 'thay', 'suong', 'S199'],
    'loi-hac': ['Thầy Lôi Hạc', 'Thầy điềm tĩnh, nói gì cũng xin lỗi trước', 'thay', 'may', 'S199'], 'kim-vu': ['Cô Kim Vũ', 'Cô dạy kiếm, nghiêm và công bằng', 'thay', 'may', 'S156'],
    'thach-son': ['Thầy Thạch Sơn', 'Thầy to như tảng đá, hiền', 'thay', 'da', 'S199'], 'hong-ngoc': ['Cô Hồng Ngọc', 'Cô cháu gái trưởng làng, nói thẳng', 'thay', 'da', 'S199'],
    // Hai người bạn của truyện, cảnh lớn mới gặp
    'nhat-minh': ['Nhật Minh', 'Cậu bé bị cả làng xa lánh, mang cáo chín đuôi', 'ban', 'la', 'N1'], 'lanh-phong': ['Lãnh Phong', 'Người giỏi nhất khóa, sống để trả thù', 'ban', 'la', 'N1'], 'dao-chi': ['Đào Chi', 'Cô bạn giỏi giữ chakra, sau thành y sĩ', 'ban', 'la', 'N1'],
    // Làng Lá
    'co-tung': ['Ông Cổ Tùng', 'Hokage Đệ Tam', 'truong-lang', 'la', 'N1'], 'hoang-quang': ['Hoàng Quang', 'Hokage Đệ Tứ, mất đêm Cửu Vĩ', 'giup-do', 'la', 'N1'], 'ngoc-lien': ['Bà Ngọc Liên', 'Nữ y sư mê cờ bạc, sau là Hokage Đệ Ngũ', 'thay-cao', 'la', 'N83'],
    'ngan-hac': ['Thầy Ngân Hạc', 'Thượng nhẫn che một mắt, luôn tới trễ', 'thay-cao', 'la', 'N3'], 'van-du': ['Thầy Vân Du', 'Tiên nhân cóc đi khắp nơi viết sách', 'thay-cao', 'nui-coc', 'N52'], 'lam-yen': ['Thầy Lam Yên', 'Thầy hút thuốc, mê đánh cờ', 'thay-cao', 'la', 'N3'],
    'thanh-ho': ['Thầy Thanh Hổ', 'Bậc thầy thể thuật, nói câu nào cũng hăng', 'thay-cao', 'la', 'N21'], 'thiet-dien': ['Thầy Thiết Diện', 'Giám khảo vòng viết', 'giup-do', 'la', 'N21'], 'xa-vu': ['Cô Xà Vũ', 'Giám khảo rừng tử thần', 'giup-do', 'la', 'N21'],
    'tieu-ho': ['Tiểu Hổ', 'Cậu bé không dùng được thuật, chỉ luyện thể thuật', 'ban', 'la', 'N21'], 'bach-duc': ['Hyūga Bạch Dực', 'Thiên tài tin vào số phận', 'ban', 'la', 'N21'], 'nguyet-ha': ['Hyūga Nguyệt Hà', 'Cô bé nhút nhát mà không bỏ cuộc', 'ban', 'la', 'N1'],
    'anh-loc': ['Nara Ảnh Lộc', 'Lười nhất lớp, nghĩ nhanh nhất lớp', 'ban', 'la', 'N1'], 'dai-phuc': ['Akimichi Đại Phúc', 'Ăn khỏe, quý bạn', 'ban', 'la', 'N1'], 'lan-huong': ['Yamanaka Lan Hương', 'Con gái tiệm hoa', 'ban', 'la', 'N1'],
    'da-lang': ['Inuzuka Dã Lang', 'Đi đâu cũng có chó đi cùng', 'ban', 'la', 'N1'], 'tinh-lam': ['Aburame Tĩnh Lâm', 'Kín đáo, nuôi bọ', 'ban', 'la', 'N1'], 'mac-hoa': ['Mặc Họa', 'Họa sĩ không biết cười thật', 'ban', 'la', 'S32'], 'moc-van': ['Thầy Mộc Vân', 'Người giữ Mộc Độn, thay thầy dẫn tổ', 'thay-cao', 'la', 'S34'],
    'loc-son': ['Nara Lộc Sơn', 'Người bày trận của cả liên quân', 'giup-do', 'la', 'N59'], 'tieu-diep': ['Tiểu Diệp', 'Cậu nhóc cháu Hokage, thích bày trò', 'ban', 'la', 'N2'],
    // Làng Cát
    'sa-lam': ['Sa Lam', 'Cậu bé cát, sau là Kazekage', 'truong-lang', 'cat', 'N20'], 'phong-cam': ['Phong Cầm', 'Chị cả, đánh quạt lớn', 'thay-cao', 'cat', 'N20'], 'moc-khoi': ['Mộc Khôi', 'Anh hai, múa rối', 'thay-cao', 'cat', 'N20'], 'ba-xuyen': ['Bà Xuyến', 'Cố vấn già, bậc thầy rối và thuốc độc', 'giup-do', 'cat', 'S9'],
    // Làng Sương Mù
    'dung-hoa': ['Bà Dung Hoa', 'Mizukage, người chấm dứt thời sương máu', 'truong-lang', 'suong', 'S199'], 'song-ngu': ['Song Ngư', 'Kiếm khách rụt rè mang kiếm đôi', 'thay-cao', 'suong', 'S199'], 'vu-dao': ['Vụ Đao', 'Kiếm khách sương mù bỏ làng', 'dich', 'suong', 'N6'], 'bang-nhi': ['Băng Nhi', 'Cậu bé gương băng đi theo Vụ Đao', 'dich', 'suong', 'N9'],
    // Làng Mây
    'loi-dinh': ['Ông Lôi Đình', 'Raikage, nóng tính, khỏe nhất năm làng', 'truong-lang', 'may', 'S152'], 'bat-am': ['Bát Âm', 'Người mang Bát Vĩ, nói gì cũng thành vè', 'thay-cao', 'may', 'S142'],
    // Làng Đá
    'thach-lao': ['Ông Thạch Lão', 'Tsuchikage, đau lưng mà không chịu nghỉ', 'truong-lang', 'da', 'S199'], 'cu-thach': ['Cự Thạch', 'Vệ sĩ to lớn, nặn người đá', 'thay-cao', 'da', 'S199'],
    // Người của chương sau
    'xa-nhan-goc': ['Xà Nhân', 'Kẻ muốn học hết mọi thuật trên đời', 'dich', 'am-thanh', 'N27'], 'kinh-nguyet': ['Kính Nguyệt', 'Y sư hai mặt', 'dich', 'am-thanh', 'N23'], 'lanh-nguyet': ['Lãnh Nguyệt', 'Anh của Lãnh Phong', 'dich', 'khap-noi', 'N80'], 'chi-dien': ['Chỉ Diên', 'Cô gái giấy của Làng Mưa', 'dich', 'mua', 'S125'],
    'truong-vu': ['Trường Vũ', 'Người ngồi sau sáu thân', 'dich', 'mua', 'S128'], 'anh-khong': ['Ảnh Không', 'Người đeo mặt nạ xoắn', 'dich', 'khap-noi', 'S32'], 'thiet-tam': ['Tướng Thiết Tâm', 'Thủ lĩnh kiếm sĩ, giữ công bằng giữa năm làng', 'giup-do', 'sat', 'S199']
  };
  // Người làm nghề: mỗi làng một bộ tên, chung vai.
  const NGHE_LANG = {
    la: { 'ban-viec': 'Chú Mã Đề', mi: 'Bác Nhất Lạc', ren: 'Ông Hồng Lô', 'y-si': 'Chị Tịnh An', cho: 'Cô Thiên Nhật', chim: 'Chú Cát Cánh' },
    cat: { 'ban-viec': 'Chú Sa Bàn', mi: 'Bác Hạt Kê', ren: 'Ông Đồng Lô', 'y-si': 'Chị Lô Hội', cho: 'Cô Hổ Phách', chim: 'Chú Ưng Sa' },
    suong: { 'ban-viec': 'Chú Hải Đăng', mi: 'Bác Rong Biển', ren: 'Ông Thủy Lô', 'y-si': 'Chị Bạch Liên', cho: 'Cô San Hô', chim: 'Chú Hải Âu' },
    may: { 'ban-viec': 'Chú Vân Đài', mi: 'Bác Gạo Nương', ren: 'Ông Lôi Lô', 'y-si': 'Chị Tuyết Trà', cho: 'Cô Kim Ngân', chim: 'Chú Vân Yến' },
    da: { 'ban-viec': 'Chú Bàn Thạch', mi: 'Bác Khoai Lang', ren: 'Ông Thạch Lô', 'y-si': 'Chị Địa Hoàng', cho: 'Cô Cẩm Thạch', chim: 'Chú Dơi Núi' }
  };
  const PHIM_NGHE = { 'ban-viec': 'N3', mi: 'N52', ren: 'N21', 'y-si': 'N85', cho: 'N21', chim: 'S199' };
  // Bốn bạn cùng lớp có sẵn hình, làng nào cũng gặp nhưng mỗi làng gọi một tên.
  const LOP = { 'ban-toc-nau': 'Cô bé kẹp lá', 'ban-luc-si': 'Cậu bé khỏe tay', 'ban-kinh-do': 'Cậu bé kính đỏ', 'ban-bim-cam': 'Cô bé bím tóc cam' };
  const TEN_LOP = { la: ['Diệp Thảo', 'Trọng Nghĩa', 'Trúc Lâm', 'Cẩm Tú'], cat: ['Thảo Nguyên', 'Đại Mạc', 'Tiên Nhân Chưởng', 'Hoàng Yến'], suong: ['Thủy Thảo', 'Hải Triều', 'Lục Bình', 'Hải Quỳ'], may: ['Vân Thảo', 'Sơn Hùng', 'Thanh Tùng', 'Hồng Hạc'], da: ['Rêu Xanh', 'Thạch Dũng', 'Ngọc Bích', 'Hồng Mai'] };

  const NGUOI = {};
  for (const [id, [ten, vai, nhom, o, phim]] of Object.entries(BANG)) NGUOI[id] = { ten, vai, nhom, o, phim };
  for (const [l, b] of Object.entries(NGHE_LANG)) for (const [g, ten] of Object.entries(b)) NGUOI[g + '-' + l] = { ten, vai: NGHE[g].ten, nhom: 'nghe', nghe: g, o: l, phim: PHIM_NGHE[g] };
  const trongLang = l => Object.entries(NGUOI).filter(([, n]) => n.o === l).map(([id, n]) => ({ id, ...n }));
  const banCungLop = l => Object.entries(LOP).map(([hinh, dang], i) => ({ hinh, dang, ten: TEN_LOP[l][i] }));
  return { NGUOI, NHOM, NGHE, NOI_KHAC, LOP, trongLang, banCungLop };
});
