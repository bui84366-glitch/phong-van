// Quái và boss: theo từng chương của phim, ra trên bản đồ chung và rơi đồ theo kiểu NRO.
(function (goc, tao) {
  if (typeof module === 'object' && module.exports) module.exports = tao(require('./suc-manh.js'));
  else goc.Quai = tao(goc.SucManh);
})(this, function (M) {
  'use strict';
  const LOAI = { moc: 'Đồ tập', thu: 'Thú rừng', 'thu-lon': 'Thú khổng lồ', nguoi: 'Người', roi: 'Con rối', 'ban-sao': 'Bản sao', 'hoi-sinh': 'Người bị gọi hồn', 'quai-thu': 'Quái thú', bong: 'Bóng và ảo ảnh' };
  // Mỗi kiểu đánh bắt người chơi phản ứng khác nhau, nên đánh quái lâu không bị một màu.
  const KIEU = {
    dung: 'Đứng yên hoặc quay vòng, đánh trúng nhịp mới không bị bật lại', lao: 'Cúi đầu rồi lao thẳng, né sang bên thì nó choáng', vo: 'Áp sát rồi vồ hai nhịp', ban: 'Đứng xa bắn, phải áp sát',
    nhay: 'Nhảy lên rồi giáng xuống, có bóng báo chỗ rơi', 'don-tho': 'Chui đất rồi trồi lên dưới chân', bay: 'Lượn cao rồi sà xuống, ném phi tiêu mới tới', no: 'Gục là nổ, đánh xong phải lùi',
    tach: 'Bị đánh mạnh thì tách làm hai', khien: 'Đỡ mặt trước, phải đánh sau lưng', hoi: 'Đứng sau hồi máu cho đồng bọn, hạ trước', an: 'Ẩn đi, đánh lén từ sau lưng', keo: 'Kéo người ở xa lại gần', doc: 'Để lại vũng độc'
  };
  // id: tên, loại, hệ, kiểu đánh, tập phim gợi ý. Thứ tự: ba thường, tinh anh, đầu đàn, quái đêm.
  const BANG = {
    HV: [['moc-nhan', 'Mộc nhân tập đấm', 'moc', '', 'dung', 'N1'], ['lon-rung', 'Lợn rừng', 'thu', '', 'lao', 'N4'], ['cao-rung', 'Cáo rừng', 'thu', '', 'vo', 'N4'], ['moc-xoay', 'Mộc nhân xoay tay', 'moc', '', 'khien', 'N22'], ['lon-nanh', 'Lợn nanh dài', 'thu', '', 'lao', 'N4'], ['doi-dem', 'Dơi đêm', 'thu', '', 'bay', 'N4']],
    P01: [['cuop-duong', 'Cướp đường', 'nguoi', '', 'vo', 'N6'], ['linh-thue', 'Lính đánh thuê', 'nguoi', '', 'khien', 'N19'], ['anh-em-vuot', 'Kẻ mang vuốt xích', 'nguoi', '', 'keo', 'N6'], ['cam-dau-cuop', 'Cầm đầu toán cướp', 'nguoi', '', 'nhay', 'N19'], ['ban-sao-nuoc', 'Bản sao nước', 'ban-sao', 'thuy', 'tach', 'N7'], ['ma-suong', 'Bóng trong sương', 'bong', 'thuy', 'an', 'N7']],
    P02: [['ret-rung', 'Rết khổng lồ', 'thu', '', 'don-tho', 'N27'], ['dia-rung', 'Đỉa rừng già', 'thu', '', 'nhay', 'N27'], ['ninja-mua-la', 'Thí sinh bịt mặt', 'nguoi', 'thuy', 'an', 'N28'], ['ho-rung', 'Hổ rừng tử thần', 'thu', '', 'vo', 'N26'], ['ran-lon', 'Trăn nuốt người', 'thu-lon', '', 'keo', 'N28'], ['gau-dem', 'Gấu lửng đêm', 'thu', '', 'lao', 'N31']],
    P03: [['ninja-xam-nhap', 'Ninja xâm nhập', 'nguoi', 'phong', 'ban', 'N68'], ['ran-tuong', 'Rắn phá tường', 'thu-lon', '', 'keo', 'N68'], ['linh-cat', 'Lính cát', 'nguoi', 'phong', 'khien', 'N68'], ['chi-huy-gia', 'Chỉ huy giả dạng', 'nguoi', '', 'an', 'N68'], ['ran-ba-dau', 'Rắn ba đầu', 'thu-lon', '', 'doc', 'N70'], ['do-tham-dem', 'Kẻ dò thám đêm', 'nguoi', '', 'an', 'N72']],
    P04: [['tay-chan-song', 'Tay chân sòng bạc', 'nguoi', '', 'vo', 'N91'], ['ke-doi-no', 'Kẻ đòi nợ', 'nguoi', '', 'lao', 'N86'], ['oc-sen-doc', 'Sên độc đường mòn', 'thu', 'thuy', 'doc', 'N95'], ['ve-si-song', 'Vệ sĩ to xác', 'nguoi', '', 'nhay', 'N91'], ['chu-song', 'Chủ sòng bạc gian', 'nguoi', '', 'keo', 'N91'], ['ran-thuoc', 'Rắn thí nghiệm', 'thu', '', 'don-tho', 'N93']],
    P05: [['linh-canh-am', 'Lính canh làng Âm Thanh', 'nguoi', 'phong', 'ban', 'N115'], ['nhen-to', 'Nhện nhả tơ', 'thu', '', 'keo', 'N117'], ['quy-dat', 'Quỷ đất triệu hồi', 'quai-thu', '', 'lao', 'N119'], ['nhac-cong', 'Kẻ thổi sáo mê', 'nguoi', '', 'hoi', 'N122'], ['quy-khong-lo', 'Ba quỷ khổng lồ', 'quai-thu', '', 'nhay', 'N122'], ['xac-dem', 'Lính canh vô hồn', 'nguoi', '', 'tach', 'N127']],
    P10: [['bo-cap-cat', 'Bọ cạp cát', 'thu', 'tho', 'don-tho', 'S13'], ['roi-go', 'Rối gỗ hỏng', 'roi', '', 'doc', 'S26'], ['chim-no', 'Chim đất sét lạc', 'quai-thu', 'tho', 'bay', 'S3'], ['ban-sao-doi-thu', 'Bản sao gương mặt mình', 'ban-sao', '', 'an', 'S19'], ['roi-khong-lo', 'Rối bọ cạp giáp sắt', 'roi', '', 'khien', 'S20'], ['ma-sa-mac', 'Bóng ma sa mạc', 'bong', 'phong', 'an', 'S11']],
    P11: [['ran-trang', 'Rắn trắng', 'thu', '', 'don-tho', 'S41'], ['bay-tuong', 'Tượng canh hang', 'moc', 'tho', 'dung', 'S49'], ['linh-an', 'Lính mang ấn', 'nguoi', '', 'tach', 'S117'], ['thi-nghiem', 'Vật thí nghiệm sổng chuồng', 'quai-thu', '', 'nhay', 'S116'], ['ran-tram-mat', 'Rắn trăm vảy', 'thu-lon', '', 'doc', 'S42'], ['cao-do', 'Bóng cáo đỏ', 'bong', 'hoa', 'lao', 'S42']],
    P12: [['xac-dung', 'Xác bị dựng dậy', 'hoi-sinh', 'tho', 'vo', 'S55'], ['trom-mo', 'Kẻ trộm mộ', 'nguoi', '', 'an', 'S56'], ['moc-nhan-he', 'Mộc nhân năm hệ', 'moc', '', 'dung', 'S55'], ['ve-binh-cu', 'Vệ binh sống lại', 'hoi-sinh', 'loi', 'khien', 'S60'], ['khoi-xac', 'Đống xác biết đi', 'hoi-sinh', 'tho', 'tach', 'S62'], ['ho-ly-lua', 'Cáo lửa chập chờn', 'bong', 'hoa', 'bay', 'S65']],
    P13: [['san-thuong', 'Kẻ săn tiền thưởng', 'nguoi', '', 'ban', 'S78'], ['mat-na-gio', 'Mặt nạ Gió', 'quai-thu', 'phong', 'bay', 'S84'], ['mat-na-set', 'Mặt nạ Sét', 'quai-thu', 'loi', 'nhay', 'S84'], ['mat-na-lua', 'Mặt nạ Lửa', 'quai-thu', 'hoa', 'ban', 'S85'], ['mat-na-nuoc', 'Mặt nạ Nước', 'quai-thu', 'thuy', 'hoi', 'S85'], ['tin-do', 'Tín đồ áo đen', 'nguoi', '', 'an', 'S73']],
    P15: [['linh-mua', 'Lính canh Làng Mưa', 'nguoi', 'thuy', 'ban', 'S129'], ['ca-sau-ong', 'Cá sấu ống ngầm', 'thu', 'thuy', 'keo', 'S129'], ['cua-bot', 'Cua phun bọt', 'thu-lon', 'thuy', 'doc', 'S130'], ['cho-tach', 'Chó đẻ thêm đầu', 'thu-lon', '', 'tach', 'S131'], ['te-giac', 'Tê giác húc', 'thu-lon', '', 'lao', 'S131'], ['giay-dem', 'Bướm giấy canh đêm', 'bong', '', 'bay', 'S130']],
    P17: [['ret-gai', 'Rết gai phá nhà', 'thu-lon', '', 'don-tho', 'S157'], ['bo-huc', 'Bò tót triệu hồi', 'thu-lon', '', 'lao', 'S157'], ['chim-mo', 'Chim mỏ khoan', 'thu-lon', '', 'bay', 'S158'], ['tac-ke-an', 'Tắc kè tàng hình', 'thu-lon', '', 'an', 'S159'], ['gau-truc', 'Gấu trúc triệu hồi', 'thu-lon', '', 'khien', 'S132'], ['bong-que-sat', 'Bóng cầm que sắt', 'bong', '', 'ban', 'S167']],
    P19: [['soi-tuyet', 'Sói tuyết', 'thu', 'thuy', 'vo', 'S199'], ['trang-ban-sao', 'Người trắng mọc từ đất', 'ban-sao', 'tho', 'don-tho', 'S204'], ['samurai', 'Kiếm sĩ giáp sắt', 'nguoi', '', 'khien', 'S202'], ['doi-can-ve', 'Cận vệ đeo mặt nạ', 'nguoi', 'phong', 'ban', 'S209'], ['tuong-tuyet', 'Tướng giáp tuyết', 'nguoi', 'thuy', 'nhay', 'S203'], ['ma-tuyet', 'Bóng trong bão tuyết', 'bong', 'thuy', 'an', 'S205']],
    P21: [['muc-lon', 'Mực khổng lồ', 'thu-lon', 'thuy', 'keo', 'S243'], ['vuon-dao', 'Vượn đảo sấm', 'thu-lon', 'tho', 'nhay', 'S244'], ['trang-gia-dang', 'Người trắng giả đồng đội', 'ban-sao', 'tho', 'an', 'S279'], ['soc-khong-lo', 'Sóc khổng lồ', 'thu-lon', 'loi', 'lao', 'S243'], ['vua-vuon', 'Vua vượn đảo', 'thu-lon', 'tho', 'vo', 'S244'], ['thac-ma', 'Bóng dưới thác', 'bong', '', 'tach', 'S243']],
    P22: [['linh-hoi-hon', 'Lính bị gọi hồn', 'hoi-sinh', '', 'vo', 'S261'], ['cung-thu', 'Cung thủ hồi hồn', 'hoi-sinh', 'phong', 'ban', 'S268'], ['no-xac', 'Xác mang bùa nổ', 'hoi-sinh', 'hoa', 'no', 'S266'], ['doi-truong-hon', 'Đội trưởng hồi hồn', 'hoi-sinh', 'loi', 'khien', 'S270'], ['tuong-quan-hon', 'Tướng quân tham vàng', 'hoi-sinh', '', 'keo', 'S269'], ['suong-kiem', 'Kiếm khách trong sương', 'hoi-sinh', 'thuy', 'an', 'S277']],
    P24: [['ngao-ao', 'Ngao nhả ảo ảnh', 'bong', 'thuy', 'doc', 'S300'], ['bong-dau', 'Người bong bóng dầu', 'ban-sao', 'thuy', 'no', 'S300'], ['trang-gia-y-si', 'Kẻ giả y sĩ', 'ban-sao', '', 'hoi', 'S278'], ['bui-vuong', 'Lính khối bụi', 'hoi-sinh', 'tho', 'bay', 'S301'], ['cat-vang', 'Sóng cát vàng', 'hoi-sinh', 'phong', 'lao', 'S302'], ['me-cung', 'Bóng mê cung', 'bong', '', 'tach', 'S300']],
    P25: [['ran-da', 'Rắn đá canh hang', 'moc', 'tho', 'dung', 'S335'], ['ban-sao-trum', 'Bản sao ghép mảnh', 'ban-sao', '', 'tach', 'S337'], ['ran-tien', 'Rắn tiên hóa trắng', 'thu', '', 'doc', 'S335'], ['am-thanh-xuong', 'Bóng ca nương', 'ban-sao', 'phong', 'hoi', 'S337'], ['xuong-hon', 'Bộ xương múa kiếm', 'ban-sao', '', 'nhay', 'S337'], ['quan-tai', 'Quan tài biết mở', 'hoi-sinh', '', 'keo', 'S336']],
    P27: [['manh-to', 'Mảnh quái thú to', 'quai-thu', '', 'nhay', 'S364'], ['manh-nho', 'Mảnh quái thú nhỏ', 'quai-thu', '', 'lao', 'S364'], ['gai-go', 'Gai gỗ bay', 'quai-thu', 'tho', 'ban', 'S363'], ['manh-ghep', 'Mảnh ghép ba thân', 'quai-thu', '', 'tach', 'S364'], ['duoi-quai', 'Đuôi quái thú', 'quai-thu', 'loi', 'dung', 'S362'], ['tro-tan', 'Tro tàn mắt đỏ', 'bong', 'hoa', 'bay', 'S363']],
    P28: [['nguoi-xoan', 'Người mặt xoắn', 'ban-sao', 'tho', 'khien', 'S344'], ['re-hut', 'Rễ cây hút chakra', 'quai-thu', 'tho', 'keo', 'S379'], ['bong-khong-gian', 'Bóng lọt khe', 'bong', '', 'an', 'S375'], ['moc-khong-lo', 'Người gỗ khổng lồ', 'quai-thu', 'tho', 'nhay', 'S367'], ['que-den', 'Que đen vây quanh', 'bong', '', 'ban', 'S388'], ['mat-na-vo', 'Mặt nạ vỡ', 'bong', '', 'tach', 'S374']],
    P30: [['cau-den', 'Cầu đen lơ lửng', 'quai-thu', '', 'no', 'S391'], ['bong-vo-hinh', 'Bóng vô hình', 'bong', '', 'an', 'S392'], ['ken-nguoi', 'Kén người treo', 'quai-thu', 'tho', 'hoi', 'S426'], ['rong-set-den', 'Rồng sét đen', 'quai-thu', 'loi', 'bay', 'S414'], ['hoa-than-cay', 'Hóa thân cây thần', 'quai-thu', 'tho', 'keo', 'S426'], ['trang-do', 'Mắt trăng đỏ', 'bong', '', 'ban', 'S425']],
    P33: [['tho-tuyet', 'Thỏ tuyết khổng lồ', 'thu-lon', 'thuy', 'lao', 'S470'], ['da-song', 'Đá sống cõi hoang', 'quai-thu', 'tho', 'nhay', 'S459'], ['axit', 'Vũng axit biết bò', 'quai-thu', 'thuy', 'doc', 'S470'], ['y-chi-den', 'Bóng đen thì thầm', 'bong', '', 'an', 'S463'], ['lua-coi', 'Rồng dung nham', 'quai-thu', 'hoa', 'don-tho', 'S459'], ['tuyet-dem', 'Kẻ gọi bão tuyết', 'bong', 'thuy', 'ban', 'S470']],
    P34: [['tay-chakra', 'Cánh tay chakra', 'quai-thu', '', 'keo', 'S473'], ['cau-truy-tim', 'Cầu đen truy đuổi', 'quai-thu', '', 'no', 'S474'], ['ky-uc-thu', 'Ký ức hận thù', 'bong', 'hoa', 'vo', 'S476'], ['ban-sao-xua', 'Mình của ngày xưa', 'ban-sao', '', 'tach', 'S476'], ['tuong-vo', 'Hai pho tượng thung lũng', 'moc', 'tho', 'dung', 'S476'], ['set-den', 'Ngàn chim đen', 'bong', 'loi', 'bay', 'S477']]
  };
  // Phim không có những con này, thêm vào cho đủ quái. Tập phim chỉ gợi bối cảnh.
  const THEM = 'lon-rung cao-rung moc-xoay lon-nanh doi-dem ma-suong do-tham-dem oc-sen-doc ran-thuoc xac-dem bo-cap-cat ma-sa-mac bay-tuong ran-tram-mat moc-nhan-he ho-ly-lua san-thuong tin-do ca-sau-ong bong-que-sat soi-tuyet tuong-tuyet ma-tuyet soc-khong-lo me-cung ran-da quan-tai re-hut que-den ken-nguoi axit da-song'.split(' ');
  const BAC = ['thuong', 'thuong', 'thuong', 'tinh-anh', 'dau-dan', 'thuong'];
  const QUAI = {};
  for (const [chang, ds] of Object.entries(BANG)) ds.forEach(([id, ten, loai, he, kieu, phim], i) => { QUAI[id] = { ten, loai, he: he || null, kieu, phim, chang, bac: BAC[i], dem: i === 5, them: THEM.includes(id) }; });
  const cuaChang = chang => Object.entries(QUAI).filter(([, q]) => q.chang === chang).map(([id, q]) => ({ id, ...q }));

  // Mánh: cơ chế riêng của từng boss. Đủ sức mạnh mà không hiểu mánh thì vẫn thua.
  const MANH = {
    'gia-dang': 'Giả dạng người quen', guong: 'Ẩn trong gương', 'cam-cu': 'Không hạ được, phải sống sót', 'khien-cat': 'Cát tự đỡ đòn', 'hoi-mau': 'Tự lành vết thương', 'an-nguyen': 'Nửa máu thì đổi dạng', 'ba-lop': 'Ba lớp vỏ', 'lot-xac': 'Lột xác sống lại',
    'dong-bon': 'Phải hạ đồng bọn trước', 'vong-mau': 'Vòng tròn phản đòn', 'nhieu-tim': 'Năm trái tim', 'chung-mat': 'Nhìn chung một mắt', 'mat-gia': 'Chết rồi lại tỉnh', 'chinh-minh': 'Bản sao của chính mình', 'phong-an': 'Phải phong ấn mới gục hẳn', 'ao-canh': 'Hình thật giấu ở chỗ khác',
    'choi-mat': 'Phải nhắm mắt mà đánh', 'lien-quan': 'Cần cả đoàn cùng đánh một chỗ', xuyen: 'Đòn đi xuyên qua người', 'hut-thuat': 'Hút mọi nhẫn thuật', 'doi-coi': 'Đổi thế giới dưới chân', 'giay-no': 'Giấy nổ vô tận', 'no-minh': 'Tự nổ', 'nuoc-day': 'Dâng nước nhấn chìm', 'mat-do': 'Nhìn vào mắt là mê', 'giao-dau': 'Đấu tay đôi công bằng', 'chim-no': 'Bom bay đuổi theo', 'trang-len': 'Mạnh dần theo trăng', 'toi-den': 'Đánh trong bóng tối', 'tach-bay': 'Tan ra thành bầy', 'ba-bong': 'Ba bóng một người', 'anh-trang': 'Tránh ánh trăng'
  };
  // Mỗi dòng: tên, chặng, mánh, cách thắng, nghỉ (giờ), nơi ra, phim, thêm.
  const BANG_BOSS = {
    'hac-van': ['Thầy Hắc Vân', 'HV', 'gia-dang', 'Hắn mượn mặt thầy của bạn. Hỏi chuyện ngày đầu nhập học, ai trả lời sai thì đánh người đó.', [1, 2], ['rung-sau-nui', 'hang-cuon-cam'], 'N1'],
    'kiem-suong': ['Kiếm khách sương mù', 'P01', 'guong', 'Sương dày thì lắng tiếng bước chân. Cậu bé gương băng vào trận thì phá đúng tấm gương có bóng người.', [2, 4], ['cau-lon', 'ben-song-suong', 'rung-ven-bien'], 'N6–19', { kiem: 'dao-chem-dau', lang: ['la', 'suong'] }],
    'cuop-ao-anh': ['Trùm cướp ảo ảnh', 'P01', 'ao-canh', 'Nắng trên cát làm hiện ra ba tên giống hệt nhau. Tên nào có bóng đổ dưới chân mới là thật.', [2, 4], ['duong-lac-da', 'hem-da-gio'], 'N216–219', { lang: ['cat'] }],
    'trom-cuon': ['Kẻ trộm cuộn phong ấn', 'P01', 'hut-thuat', 'Cuộn giấy hút mọi thuật ném tới. Đánh tay cho hắn rơi cuộn rồi hãy ra thuật.', [2, 4], ['thung-lung-sam', 'cau-may'], 'S269', { lang: ['may'] }],
    'tho-set-tre': ['Học trò đất sét bỏ làng', 'P01', 'chim-no', 'Chim đất bay theo và nổ khi chạm người. Ném phi tiêu cho nó nổ sớm rồi áp sát.', [2, 4], ['mo-da-cu', 'cau-treo-da'], 'S280', { lang: ['da'] }],
    'xa-nhan': ['Xà Nhân', 'P02', 'cam-cu', 'Chưa ai hạ nổi hắn lúc này. Sống sót chín mươi giây, cứu bạn khỏi bị nuốt là thắng.', [2, 4], ['rung-tu-than', 'thap-giua-rung', 'bai-xuong-ran'], 'N28–30'],
    'cau-be-cat': ['Cậu bé cát và quái thú', 'P03', 'khien-cat', 'Cát tự đỡ mọi đòn chậm. Đánh liền ba đòn nhanh hoặc làm ướt cát rồi hãy ra thuật.', [2, 4], ['rung-ngoai-lang', 'vach-da-gio', 'cong-lang-vo'], 'N75–80'],
    'y-su': ['Y sư phản làng', 'P04', 'hoi-mau', 'Hắn tự lành khi được đứng yên ba giây. Bám sát, đừng để hắn dừng tay.', [2, 4], ['thi-tran-song-bac', 'lau-dai-co', 'dong-thuoc'], 'N93–95'],
    'thieu-chu': ['Lãnh Phong mang ấn', 'P05', 'an-nguyen', 'Còn nửa máu thì ấn lan khắp người, mạnh gấp rưỡi trong một phút. Giữ thế thân cho phút đó.', [3, 5], ['thung-lung-cuoi', 'dong-co-am', 'rung-nhen'], 'N128–134'],
    'bon-thuoc-ha': ['Bốn thuộc hạ Âm Thanh', 'P05', 'dong-bon', 'Bốn người bốn kiểu đánh, che nhau rất kín. Tách từng người ra góc riêng rồi hạ.', [2, 4], ['rung-nhen', 'dong-co-am', 'vach-da-gio'], 'N109–127'],
    'mua-roi': ['Người múa rối cát đỏ', 'P10', 'ba-lop', 'Vỡ rối bọ cạp thì tới rối sắt, cuối cùng mới lộ người thật. Mỗi lớp có một loại độc, mang thuốc giải.', [3, 5], ['hang-da-kin', 'sa-mac-gio', 'nui-roi-cu'], 'S20–27', { nhan: 'ngoc' }],
    'tho-dat-set': ['Thợ đất sét', 'P10', 'no-minh', 'Máu cạn thì hắn tự nổ cả một vùng. Hạ xong là chạy thật xa.', [3, 5], ['sa-mac-gio', 'mai-lang-cat', 'rung-nam'], 'S3–6, S123–124', { nhan: 'thanh' }],
    'xa-nhan-2': ['Xà Nhân lột xác', 'P11', 'lot-xac', 'Hạ lần nào hắn chui ra khỏi da lần đó, ba lần mới gục. Đốt lớp da cũ để hắn không hồi.', [3, 6], ['cau-hai-bo', 'hang-ran', 'ho-kin'], 'S40–43, S113', { nhan: 'khong' }],
    'cuu-ve-binh': ['Cựu vệ binh gọi xác', 'P12', 'dong-bon', 'Bốn xác nối với hắn bằng dây đất. Cắt dây trước, đánh hắn khi xác còn đứng thì vô ích.', [3, 5], ['chua-lua', 'mo-co', 'rung-nam-thac'], 'S60–68'],
    'bat-tu': ['Kẻ bất tử', 'P13', 'vong-mau', 'Hắn nếm máu ai rồi đứng vào vòng tròn thì đánh hắn là đau chính người đó. Kéo hắn ra khỏi vòng.', [3, 6], ['tram-doi-tien', 'rung-huou', 'chua-lua'], 'S77–88', { nhan: 'tam' }],
    'nhieu-tim': ['Kẻ nhiều tim', 'P13', 'nhieu-tim', 'Năm trái tim, mỗi tim một hệ. Dùng hệ khắc để hạ từng mặt nạ, tim nào còn thì hắn chưa chết.', [4, 8], ['tram-doi-tien', 'rung-huou', 'nui-san-thuong'], 'S84–89', { nhan: 'bac', tim: true }],
    'co-giay': ['Cô gái giấy', 'P15', 'giay-no', 'Mặt hồ toàn bùa nổ xếp bằng giấy. Dầu và nước làm giấy dính lại, đốt lúc đó mới trúng.', [4, 7], ['ho-lang-mua', 'thap-mua', 'ong-ngam'], 'S130, S252', { nhan: 'bach' }],
    'ba-than': ['Ba thân mắt vòng', 'P15', 'cam-cu', 'Trận này không thắng được. Tìm cho ra bí mật của ba thân rồi thoát ra báo tin.', [4, 7], ['thap-mua', 'ong-ngam', 'ho-lang-mua'], 'S130–133'],
    'sau-than': ['Sáu thân một ý chí', 'P17', 'chung-mat', 'Sáu thân nhìn chung nên không đánh lén được. Hạ thân hồi sinh trước, rồi che mắt từng thân.', [4, 8], ['lang-do-nat', 'vach-nui-kage', 'rung-vong-ngoai'], 'S157–169', { nhan: 'linh' }],
    'nguoi-ca-map': ['Người cá mập', 'P19', 'nuoc-day', 'Thanh đao hút chakra. Hắn dâng cả một hồ nước rồi đánh dưới nước, leo lên mặt nước mà đánh.', [4, 8], ['dao-rua', 'ho-treo', 'bien-dong'], 'S205–207, S250', { nhan: 'nam', kiem: 'da-ca-map' }],
    'lao-tay-mat': ['Lão già một tay đầy mắt', 'P19', 'mat-gia', 'Mười lần gục là mười lần tỉnh lại, mỗi lần nhắm một con mắt. Đếm cho đủ và giữ sức tới lần cuối.', [4, 8], ['cau-samurai', 'nui-tuyet', 'dien-hoi-nghi'], 'S209–211'],
    'chinh-minh': ['Bóng của chính mình', 'P21', 'chinh-minh', 'Nó có đúng năm thuật bạn đang mang. Đổi bộ thuật khắc lại chính mình rồi hãy vào.', [4, 7], ['thac-su-that', 'dao-rua', 'dien-trong-thac'], 'S243–244'],
    'chan-kep': ['Kiếm khách kim khâu', 'P22', 'phong-an', 'Dây thép khâu mọi người lại với nhau. Chém đứt dây, rồi phong ấn khi hắn ngã.', [3, 6], ['chien-truong-suong', 'thung-lung-kiem', 'bai-cat-trang'], 'S265–266, S288', { kiem: 'kim-khau' }],
    'chan-set': ['Cô gái nanh sét', 'P22', 'phong-an', 'Cặp kiếm dẫn sét từ trời. Đứng trên đất khô, đừng đứng trong vũng nước.', [3, 6], ['chien-truong-suong', 'thung-lung-kiem', 'doi-sam'], 'S265–266, S289', { kiem: 'nanh-set-doi' }],
    'chan-no': ['Kiếm khách bùa nổ', 'P22', 'phong-an', 'Mỗi nhát chém là một cuộn bùa nổ. Đỡ là chết, chỉ có né.', [3, 6], ['chien-truong-suong', 'bai-cat-trang', 'doi-sam'], 'S265–266, S288', { kiem: 'bua-cuon' }],
    'chan-bua': ['Kiếm khách búa rìu', 'P22', 'phong-an', 'Búa và rìu nối dây, phá mọi tường chắn. Áp sát khi hắn vừa ném búa.', [3, 6], ['thung-lung-kiem', 'bai-cat-trang', 'doi-sam'], 'S265–266', { kiem: 'bua-riu' }],
    'chan-song-kiem': ['Kiếm khách kiếm đôi', 'P22', 'giao-dau', 'Thanh kiếm đổi hình theo chakra của hắn. Hắn chỉ đấu với một người, ai xen vào thì hắn hồi đầy máu.', [3, 6], ['thung-lung-kiem', 'chien-truong-suong', 'lang-nuoc'], 'S199, S265', { kiem: 'song-kiem' }],
    'nguoi-anh': ['Người anh mắt đỏ', 'P17', 'mat-do', 'Đừng nhìn vào mắt. Nhìn bàn chân mà đánh, có bạn vỗ vai gọi tỉnh thì khỏi mê.', [5, 9], ['rung-qua', 'dien-uchiha', 'cau-hai-bo'], 'S135–138, S298', { nhan: 'chu' }],
    'ong-ngao': ['Thủ lĩnh sương cũ', 'P24', 'ao-canh', 'Hình đang đánh chỉ là ảo ảnh. Tìm con ngao giấu trong cảnh và phá nó.', [4, 8], ['bai-cat-trang', 'sa-mac-gio', 'chien-truong-suong'], 'S299–301'],
    'goi-hon': ['Người gọi hồn', 'P25', 'choi-mat', 'Ánh sáng và tiếng rung làm mù cả hai bên. Nhắm mắt, một người giữ, một người đánh.', [5, 9], ['hang-nui-goi-hon', 'hang-ran', 'mo-co'], 'S335–338'],
    'quai-khong-lo': ['Quái thú khổng lồ', 'P27', 'lien-quan', 'Hai mươi người cùng đánh một chiếc đuôi trong mười giây mới gãy. Gãy đủ mười đuôi thì nó gục.', [6, 12], ['chien-truong-lon', 'dong-bang-tro', 'bien-dong'], 'S363–366'],
    'deo-mat-na': ['Kẻ đeo mặt nạ', 'P28', 'xuyen', 'Đòn đi xuyên qua. Hắn chỉ có thật đúng lúc hắn chạm vào bạn, đánh trả ngay nhịp đó.', [5, 10], ['coi-hop-da', 'chien-truong-lon', 'rung-qua'], 'S343–345, S375'], // giữ chiếc nhẫn Ngọc sau người múa rối, nên không tính thêm nhẫn mới
    'manh-nhat': ['Kẻ mạnh nhất thời loạn', 'P30', 'hut-thuat', 'Mọi nhẫn thuật ném tới đều bị hút. Chỉ thể thuật mới chạm được hắn, coi chừng bốn cái bóng vô hình.', [6, 12], ['dong-bang-tro', 'cay-than', 'chien-truong-lon'], 'S322, S392, S414–424'],
    'nguoi-hai-mau': ['Người hai màu', 'P28', 'dong-bon', 'Bản sao mọc khắp nơi và mang mặt người quen. Đánh cho hết bản sao thì hắn mới ló ra.', [4, 8], ['rung-nam', 'dong-bang-tro', 'cay-than'], 'S204, S272, S316', { nhan: 'hoi' }],
    'ba-to': ['Bà tổ chakra', 'P33', 'doi-coi', 'Bà đổi cả thế giới dưới chân: dung nham, băng, axit, nơi nặng gấp mười. Học cách đứng ở từng nơi.', [8, 12], ['coi-dung-nham', 'coi-bang', 'coi-nang'], 'S459–473'],
    'ba-to-2': ['Bà tổ hóa thỏ mười đuôi', 'P34', 'lien-quan', 'Hai người phải chạm vào bà cùng một lúc từ hai phía. Lệch nửa giây là hỏng.', [8, 12], ['coi-loi', 'cay-than', 'coi-nang'], 'S473–474'],
    'lanh-phong-cuoi': ['Lãnh Phong trận cuối', 'P34', 'giao-dau', 'Một chọi một, không thuốc, không thú, không ai giúp. Ai còn đứng dậy được thì thắng.', [6, 12], ['thung-lung-cuoi', 'coi-loi', 'dien-uchiha'], 'S476–477'],
    // Boss đêm: chỉ ra từ 18 giờ tới 6 giờ, không nằm trong bước truyện nào.
    'cat-duoi-trang': ['Cậu bé cát dưới trăng', 'P03', 'trang-len', 'Trăng càng lên cao hắn càng mạnh. Kéo hắn vào bóng cây, nơi trăng không soi tới.', [2, 4], ['mai-nha-lang', 'rung-ngoai-lang'], 'N76', { dem: true }],
    'toan-tat-den': ['Kẻ tắt đèn cả làng', 'P12', 'toi-den', 'Đèn tắt hết, chỉ thấy vòng sáng quanh mình. Phá đủ bốn trụ chắn thì đèn sáng lại và hắn lộ mặt.', [3, 5], ['lang-tat-den', 'mo-co'], 'S65', { dem: true }],
    'bay-qua': ['Bầy quạ mắt đỏ', 'P17', 'tach-bay', 'Đánh vào bầy thì nó tan ra thành mười. Tìm con duy nhất có mắt đỏ.', [3, 5], ['rung-qua', 'vach-nui-kage'], 'S13, S152', { dem: true }],
    'muon-mat': ['Kẻ mượn mặt trong trại', 'P22', 'gia-dang', 'Trong đoàn có một người là giả. Cùng làm một ấn hiệu, ai làm sai chính là hắn.', [3, 6], ['trai-y-si', 'chien-truong-suong'], 'S278–281, S296', { dem: true }],
    'kiem-trang': ['Kiếm khách dưới trăng khuyết', 'P24', 'ba-bong', 'Ba bóng cùng chém một lúc. Bóng nào ho khẽ thì đó là người thật.', [3, 6], ['doi-trang', 'bai-cat-trang'], 'N54, S307–308', { dem: true }],
    'nguoi-ngu': ['Đoàn người mộng du', 'P30', 'anh-trang', 'Trăng đỏ soi tới ai người đó ngủ. Đứng trong bóng râm mà đánh, đừng bước ra ánh trăng.', [4, 7], ['dong-bang-tro', 'cay-than'], 'S426', { dem: true }]
  };
  const BOSS = {};
  for (const [id, [ten, chang, manh, cach, nghi, noi, phim, them]] of Object.entries(BANG_BOSS)) BOSS[id] = { ten, chang, manh, cach, nghi, noi, phim, sm: M.CHANG.find(c => c.id === chang).sm, ...them };
  // Boss trong truyện của một chặng. Ở chuyến đi đầu tiên mỗi làng gặp boss riêng của làng mình.
  const bossCua = (chang, lang) => Object.entries(BOSS).filter(([, b]) => b.chang === chang && !b.dem && (!lang || !b.lang || b.lang.includes(lang))).map(([id, b]) => ({ id, ...b }));
  // Càng đông người đánh boss càng dai, ít người thì vẫn tính như bốn người.
  function sucBoss(id, nguoi = 8) { const s = M.quai(BOSS[id].sm, 'trum', Math.max(4, nguoi)); return { hp: s.hp, sat: s.sat, nang: Math.round(M.chuan(BOSS[id].sm).hp * .45) }; }
  // Mạnh hơn boss quá năm lần thì đánh nhẹ đi và không lấy đồ, để boss còn cho người đúng chặng.
  const quaManh = (sm, id) => sm > 5 * BOSS[id].sm;

  // Số ngẫu nhiên có hạt giống: cùng boss, cùng khu thì máy nào tính cũng ra một lịch.
  function hat(chu) { let h = 2166136261; for (const c of chu) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; }
  // KHU: bản đồ nào cũng mở ít nhất năm khu. O_LAI: boss đứng đợi 45 phút nếu chưa ai hạ.
  const KHU = 5, O_LAI = .75, laDem = gio => { const h = ((gio % 24) + 24) % 24; return h >= 18 || h < 6; };
  // chia: chìa bí mật chỉ máy chủ giữ, để không ai tính trước được giờ boss.
  function lichBoss(id, khu, tuGio, soGio, chia = '') {
    const b = BOSS[id], [min, max] = b.nghi, ra = [], den = tuGio + soGio;
    const theoNgay = ngay => hat(id + '#' + khu + '#' + ngay + chia);
    for (let ngay = Math.floor(tuGio / 24); ngay * 24 < den; ngay++) {
      // Cố định lần đầu mỗi ngày để xem từng đoạn vẫn ra cùng một lịch.
      const r = theoNgay(ngay), mai = (ngay + 1) * 24 + theoNgay(ngay + 1)() * min;
      let g = ngay * 24 + r() * min;
      while (g < den) {
        const noi = b.noi[Math.floor(r() * b.noi.length)];
        if (g >= tuGio && (!b.dem || laDem(g))) ra.push({ gio: g, noi });
        const con = mai - g;
        if (con <= max) break;
        // Giữ khoảng nghỉ ngẫu nhiên nếu phần còn lại chia được thành các khoảng hợp lệ tới ngày mai.
        const nghi = min + r() * (max - min);
        const soKhoangSau = Math.max(Math.ceil(con / max) - 1, Math.floor((con - nghi) / min));
        g += Math.max(con - soKhoangSau * max, Math.min(nghi, con - soKhoangSau * min));
      }
    }
    return ra;
  }
  function dangRa(id, khu, gio, chia) {
    const ngay = Math.floor(gio / 24) * 24;
    return [...lichBoss(id, khu, ngay - 24, 24, chia), ...lichBoss(id, khu, ngay, 24, chia)].filter(x => x.gio <= gio && gio - x.gio < O_LAI).pop() || null;
  }
  // Đồ về người đánh cú cuối. Nhiệm vụ truyện tính cho mọi người có góp sức, đông thì mức góp hạ xuống.
  function chiaThuong(ds, cuoi) {
    const t = ds.reduce((x, y) => x + y.dau, 0);
    if (t <= 0) return { doVe: null, tinhViec: [] };
    const can = t * Math.min(.03, .5 / ds.length);
    return { doVe: cuoi, tinhViec: ds.filter(x => x.dau >= can || x.ten === cuoi).map(x => x.ten) };
  }
  return { LOAI, KIEU, QUAI, MANH, BOSS, KHU, O_LAI, cuaChang, bossCua, sucBoss, quaManh, laDem, lichBoss, dangRa, chiaThuong, hat };
});
