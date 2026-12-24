// Bộ thuật: tên tiếng Việt, ấn và nguồn theo phim, giá và cấp theo kiểu NRO.
// Sức của thuật tính từ thời gian chờ và chakra phải trả, nên không thuật nào vượt trội vô cớ.
(function (goc, tao) {
  if (typeof module === 'object' && module.exports) module.exports = tao(require('./suc-manh.js'), require('./lang.js'));
  else goc.Thuat = tao(goc.SucManh, goc.Lang);
})(this, function (M, L) {
  'use strict';
  const AN = { TY: 'Tý', SU: 'Sửu', DA: 'Dần', MA: 'Mão', TH: 'Thìn', TI: 'Tỵ', NG: 'Ngọ', MU: 'Mùi', TA: 'Thân', DU: 'Dậu', TU: 'Tuất', HO: 'Hợi', CT: 'Chữ thập', CH: 'Chắp tay' };
  const HE = {
    hoa: { ten: 'Hỏa', mau: '#e2572b', khac: 'phong' }, phong: { ten: 'Phong', mau: '#7cc6a4', khac: 'loi' }, loi: { ten: 'Lôi', mau: '#f2c94c', khac: 'tho' },
    tho: { ten: 'Thổ', mau: '#a87c4f', khac: 'thuy' }, thuy: { ten: 'Thủy', mau: '#3f8fd0', khac: 'hoa' }
  };
  const khac = (danh, chiu) => !danh || !chiu ? 1 : HE[danh].khac === chiu ? 1.3 : HE[chiu].khac === danh ? .75 : 1;
  const NHOM = {
    'co-ban': 'Cơ bản', 'di-chuyen': 'Di chuyển', 'the-thuat': 'Thể thuật', 'nhan-cu': 'Nhẫn cụ', hoa: 'Hỏa Độn', phong: 'Phong Độn', loi: 'Lôi Độn', tho: 'Thổ Độn', thuy: 'Thủy Độn',
    'ao-thuat': 'Ảo thuật', 'y-thuat': 'Y thuật', 'phong-an': 'Phong ấn', truyen: 'Thuật trong truyện', toc: 'Thuật gia tộc'
  };
  // nhan: hệ số sức. 0 là thuật không gây sát thương.
  const KIEU = {
    danh: { ten: 'Đánh gần', nhan: 1.1 }, cau: { ten: 'Bắn xa', nhan: 1 }, duong: { ten: 'Xuyên thẳng', nhan: .95 }, vung: { ten: 'Cả vùng', nhan: .8 }, troi: { ten: 'Giữ chân', nhan: .5 },
    ao: { ten: 'Ảo giác', nhan: .4 }, tuong: { ten: 'Dựng tường', nhan: 0 }, hoi: { ten: 'Hồi sức', nhan: 0 }, cuong: { ten: 'Tăng sức', nhan: 0 }, goi: { ten: 'Gọi ra', nhan: 0 },
    doi: { ten: 'Đổi chỗ', nhan: 0 }, an: { ten: 'Ẩn mình', nhan: 0 }, go: { ten: 'Gỡ bỏ', nhan: 0 }, phong: { ten: 'Phong ấn', nhan: .4 }, 'bi-dong': { ten: 'Luôn có', nhan: 0 }
  };
  const HIEU = { chay: 'Cháy', cham: 'Chậm', te: 'Tê', troi: 'Trói', choang: 'Choáng', doc: 'Độc', mu: 'Mù', hat: 'Hất văng', hut: 'Hút chakra', ao: 'Rối trí', lun: 'Lún' };
  // Mỗi dòng: tên, nhóm, bậc, chặng thầy dạy, kiểu, chakra (%), chờ (giây), ấn, trạng thái, tập phim (N: Naruto, S: Shippuden).
  const BANG = {
    'phan-than': ['Phân Thân', 'co-ban', 'E', 'HV', 'goi', 6, 10, 'MU TI DA', '', 'N1'],
    'bien-than': ['Biến Thân', 'co-ban', 'E', 'HV', 'an', 5, 12, 'TU HO MU', '', 'N1'],
    'the-than': ['Thế Thân', 'co-ban', 'E', 'HV', 'doi', 5, 6, 'DA HO SU TU TI', '', 'N3'],
    'don-chakra': ['Dồn Chakra', 'co-ban', 'E', 'HV', 'hoi', 0, 1, 'DA', '', 'N10'],
    giai: ['Giải', 'co-ban', 'E', 'P01', 'go', 4, 8, 'DA', '', 'N67'],
    'trieu-hoi': ['Triệu Hồi', 'co-ban', 'C', 'P03', 'goi', 15, 60, 'HO TU DU TA MU', '', 'N57'],
    'chay-cay': ['Chạy Trên Cây', 'di-chuyen', 'D', 'P01', 'bi-dong', 1, 1, '', '', 'N10'],
    'chay-nuoc': ['Chạy Trên Nước', 'di-chuyen', 'D', 'P02', 'bi-dong', 1, 1, '', '', 'N53'],
    'thuan-than': ['Thuấn Thân', 'di-chuyen', 'D', 'P02', 'doi', 6, 8, 'DA', '', 'N1'],
    'buoc-coi': ['Bước Qua Cõi', 'di-chuyen', 'S', 'P33', 'doi', 20, 45, '', '', 'S473'],
    'loc-la': ['Gió Lốc Lá', 'the-thuat', 'D', 'P01', 'danh', 4, 7, '', 'hat', 'N22'],
    'nhap-tran': ['Đá Bay Nhập Trận', 'the-thuat', 'D', 'P02', 'danh', 5, 9, '', 'choang', 'N85'],
    'su-tu': ['Sư Tử Liên Đòn', 'the-thuat', 'C', 'P02', 'danh', 8, 12, '', '', 'N39'],
    'sen-dau': ['Hoa Sen Trước', 'the-thuat', 'B', 'P04', 'danh', 14, 22, '', 'choang', 'N31'],
    'loc-manh': ['Gió Lốc Mạnh', 'the-thuat', 'B', 'P05', 'vung', 8, 12, '', 'hat', 'S82'],
    'sen-nguoc': ['Hoa Sen Ngược', 'the-thuat', 'A', 'P13', 'danh', 22, 40, '', 'choang', 'N50'],
    'cong-sang': ['Công Buổi Sớm', 'the-thuat', 'A', 'P22', 'vung', 26, 50, '', 'chay', 'S15'],
    'ho-trua': ['Hổ Ban Trưa', 'the-thuat', 'A', 'P28', 'duong', 30, 60, '', 'hat', 'S250'],
    'rong-dem': ['Rồng Đêm Đỏ', 'the-thuat', 'S', 'P33', 'danh', 45, 120, '', '', 'S421'],
    'phi-tieu': ['Ném Phi Tiêu', 'nhan-cu', 'E', 'HV', 'cau', 0, 1.2, '', '', 'N1'],
    kunai: ['Ném Kunai', 'nhan-cu', 'E', 'HV', 'cau', 0, 1.8, '', '', 'N1'],
    'bua-no': ['Bùa Nổ', 'nhan-cu', 'D', 'P01', 'vung', 4, 9, '', 'chay', 'N13'],
    'coi-xay': ['Ba Lưỡi Cối Xay Gió', 'nhan-cu', 'C', 'P02', 'duong', 7, 12, '', 'troi', 'N30'],
    'day-thep': ['Bẫy Dây Thép', 'nhan-cu', 'C', 'P03', 'troi', 6, 14, '', 'troi', 'N30'],
    'song-long': ['Song Long Thăng Thiên', 'nhan-cu', 'B', 'P05', 'vung', 10, 18, 'DA TH TA MA TI', '', 'N43'],
    'phi-tieu-bong': ['Phi Tiêu Phân Bóng', 'nhan-cu', 'A', 'P12', 'cau', 12, 16, 'SU TU TH TY TU HO TI DA', '', 'N69'],
    'trang-khuyet-vu': ['Điệu Vũ Trăng Khuyết', 'nhan-cu', 'A', 'P17', 'danh', 15, 24, '', '', 'N54'],
    'cau-lua': ['Cầu Lửa', 'hoa', 'C', 'P01', 'cau', 8, 8, 'TI MU TA HO NG DA', 'chay', 'N5'],
    'hoa-lua': ['Hoa Lửa', 'hoa', 'C', 'P04', 'cau', 7, 8, 'TY DA TU SU MA DA', '', 'N28'],
    'rong-lua': ['Rồng Lửa', 'hoa', 'C', 'P11', 'duong', 12, 14, 'TI TH MA DA', 'chay', 'N30'],
    'tro-no': ['Tro Nổ', 'hoa', 'B', 'P17', 'vung', 14, 18, 'TI TY TI DA', 'chay', 'S77'],
    'bien-lua': ['Biển Lửa', 'hoa', 'B', 'P24', 'vung', 20, 28, 'NG', 'chay', 'S322'],
    'gio-lon': ['Gió Lớn', 'phong', 'C', 'P01', 'duong', 8, 9, 'DA SU TU MA TI', 'hat', 'N28'],
    'chuong-gio': ['Chưởng Gió', 'phong', 'C', 'P04', 'cau', 7, 8, 'TI MU HO NG DU CH', '', 'S128'],
    'dan-gio': ['Đạn Gió', 'phong', 'B', 'P11', 'cau', 11, 13, 'TY MA TU', '', 'S209'],
    'luoi-gio': ['Lưới Gió', 'phong', 'B', 'P17', 'vung', 14, 18, '', 'cham', 'S301'],
    'luoi-bay': ['Lưỡi Gió Én Bay', 'phong', 'B', 'P24', 'cuong', 18, 40, '', '', 'S81'],
    'nanh-set': ['Nanh Sét', 'loi', 'C', 'P01', 'cau', 8, 9, 'SU NG TH', 'te', 'N67'],
    'kim-set': ['Kim Sét', 'loi', 'B', 'P04', 'cau', 7, 8, '', '', 'S123'],
    'ngan-chim': ['Ngàn Chim', 'loi', 'A', 'P11', 'danh', 14, 16, 'SU MA TA', 'te', 'N67'],
    'dong-set': ['Dòng Sét', 'loi', 'A', 'P17', 'vung', 14, 18, '', 'te', 'S52'],
    'bon-cot-set': ['Bốn Cột Sét', 'loi', 'A', 'P24', 'troi', 18, 28, 'MU HO TU DU MA', 'te', 'S160'],
    'keo-dat': ['Kéo Xuống Đất', 'tho', 'D', 'P01', 'troi', 7, 10, '', 'troi', 'N5'],
    'tuong-dat': ['Tường Đất', 'tho', 'B', 'P04', 'tuong', 9, 14, 'DA MA HO TU', '', 'N71'],
    'rong-dat-dan': ['Đạn Rồng Đất', 'tho', 'B', 'P11', 'cau', 11, 13, 'MU NG TH', '', 'N69'],
    'dam-lay': ['Đầm Lầy', 'tho', 'A', 'P17', 'vung', 14, 20, 'HO DA', 'lun', 'N94'],
    'vo-da': ['Vỏ Đá', 'tho', 'B', 'P24', 'cuong', 18, 40, 'TI', '', 'S73'],
    'song-du': ['Sóng Dữ', 'thuy', 'C', 'P01', 'duong', 8, 9, 'TH DA MA', 'hat', 'S128'],
    'tuong-nuoc': ['Tường Nước', 'thuy', 'B', 'P04', 'tuong', 9, 14, 'DA TI TY TI DA', '', 'N71'],
    'nguc-nuoc': ['Ngục Nước', 'thuy', 'C', 'P11', 'troi', 11, 18, 'TI MU NG MA MU NG MA', 'troi', 'N8'],
    'rong-nuoc': ['Rồng Nước', 'thuy', 'B', 'P17', 'duong', 15, 18, 'SU TA MA TY HO DU', 'hat', 'N9'],
    'thac-lon': ['Thác Lớn', 'thuy', 'A', 'P24', 'vung', 20, 28, 'DA SU TA MA MU HO', 'hat', 'N9'],
    'ao-canh': ['Ảo Cảnh Địa Ngục', 'ao-thuat', 'D', 'P02', 'ao', 6, 12, 'TI TY', 'ao', 'N5'],
    'canh-gia': ['Cảnh Giả', 'ao-thuat', 'C', 'P03', 'an', 7, 20, '', '', 'N21'],
    'cay-troi': ['Cây Trói', 'ao-thuat', 'B', 'P05', 'troi', 9, 16, 'TU TI TA SU DA', 'troi', 'N81'],
    'long-vu': ['Lông Vũ Ru Ngủ', 'ao-thuat', 'A', 'P13', 'ao', 14, 25, 'DA', 'choang', 'N67'],
    'man-dem': ['Màn Đêm', 'ao-thuat', 'A', 'P17', 'ao', 14, 24, 'DA', 'mu', 'N72'],
    'suong-mu': ['Sương Mù', 'ao-thuat', 'D', 'P02', 'an', 7, 20, 'SU TI MU', 'mu', 'N7'],
    'ban-tay-lanh': ['Bàn Tay Lành', 'y-thuat', 'A', 'P04', 'hoi', 10, 12, 'SU DA', '', 'N36'],
    'dao-chakra': ['Dao Chakra', 'y-thuat', 'B', 'P05', 'danh', 8, 10, 'DA NG MA TY TU', 'te', 'N93'],
    'rut-doc': ['Rút Độc', 'y-thuat', 'B', 'P10', 'go', 8, 12, '', '', 'S9'],
    'truyen-chakra': ['Truyền Chakra', 'y-thuat', 'B', 'P13', 'hoi', 15, 30, '', '', 'S155'],
    'tram-ngay': ['Dấu Trăm Ngày', 'y-thuat', 'S', 'P27', 'cuong', 30, 180, 'DA', '', 'S333'],
    'cuon-phong': ['Phong Vào Cuộn', 'phong-an', 'C', 'P04', 'phong', 6, 16, '', '', 'N43'],
    'khoa-ngu-hanh': ['Khóa Năm Ngón', 'phong-an', 'A', 'P11', 'phong', 12, 20, '', 'hut', 'N29'],
    'bon-lua-tim': ['Bốn Ngọn Lửa Tím', 'phong-an', 'B', 'P15', 'tuong', 16, 35, 'TI CH', 'chay', 'N68'],
    'vong-tay': ['Vòng Tay Đá', 'phong-an', 'A', 'P19', 'troi', 14, 25, 'DA TU NG TH HO', 'troi', 'S149'],
    'xich-phong': ['Xích Phong Ấn', 'phong-an', 'A', 'P27', 'troi', 20, 35, '', 'hut', 'S246'],
    'cau-xoay': ['Cầu Xoáy', 'truyen', 'A', 'P04', 'danh', 12, 14, '', 'hat', 'N86'],
    'phan-than-bong': ['Phân Thân Bóng', 'truyen', 'B', 'P05', 'goi', 15, 25, 'CT', '', 'N1'],
    'cau-xoay-lon': ['Cầu Xoáy Lớn', 'truyen', 'A', 'P10', 'danh', 18, 22, '', 'hat', 'S15'],
    'cau-xoay-he': ['Cầu Xoáy Mang Hệ', 'truyen', 'S', 'P13', 'cau', 24, 35, '', '', 'S87'],
    'ky-lan': ['Kỳ Lân Sấm', 'truyen', 'S', 'P17', 'vung', 35, 90, '', 'te', 'S138', { he: 'loi' }],
    'don-doi': ['Đòn Đôi', 'truyen', 'A', 'P28', 'duong', 25, 45, '', 'hat', 'S381'],
    'nhu-quyen': ['Nhu Quyền', 'toc', 'C', 'P01', 'danh', 6, 8, '', 'hut', 'N46'],
    'hoi-thien': ['Hồi Thiên', 'toc', 'B', 'P10', 'vung', 14, 18, '', 'hat', 'N61'],
    'sau-tu-chuong': ['Sáu Mươi Tư Chưởng', 'toc', 'A', 'P24', 'danh', 24, 34, '', 'hut', 'N61'],
    'bong-troi': ['Bóng Trói', 'toc', 'C', 'P01', 'troi', 7, 11, 'TY', 'troi', 'N33'],
    'bong-bop': ['Bóng Bóp Cổ', 'toc', 'B', 'P10', 'troi', 13, 18, 'TH DA TY', 'troi', 'N79'],
    'bong-khau': ['Bóng Khâu', 'toc', 'A', 'P24', 'vung', 22, 30, 'TY DU', 'troi', 'S84'],
    'phinh-to': ['Phình To', 'toc', 'C', 'P01', 'cuong', 8, 18, 'MU', '', 'N33'],
    'xe-lan': ['Bánh Xe Thịt', 'toc', 'B', 'P10', 'duong', 13, 16, '', 'hat', 'N33'],
    'canh-buom': ['Đấm Cánh Bướm', 'toc', 'A', 'P24', 'danh', 26, 40, '', 'choang', 'N114'],
    'nanh-xoay': ['Nanh Xoáy', 'toc', 'C', 'P01', 'duong', 7, 9, '', '', 'N44'],
    'nguoi-cho': ['Người Chó Đổi Dạng', 'toc', 'B', 'P10', 'goi', 13, 25, 'DA', '', 'N44'],
    'soi-hai-dau': ['Sói Hai Đầu', 'toc', 'A', 'P24', 'duong', 24, 34, 'DA', 'hat', 'N120'],
    'chuyen-tam': ['Chuyển Tâm', 'toc', 'C', 'P01', 'ao', 8, 14, '', 'ao', 'N41'],
    'loan-tam': ['Loạn Tâm', 'toc', 'B', 'P10', 'ao', 13, 20, '', 'ao', 'S79'],
    'truyen-tam': ['Nối Tâm Cả Đội', 'toc', 'A', 'P24', 'cuong', 22, 45, '', '', 'S364'],
    'dan-bo': ['Đàn Bọ Hút', 'toc', 'C', 'P01', 'cau', 7, 9, '', 'hut', 'N40'],
    'tuong-bo': ['Phân Thân Bọ', 'toc', 'B', 'P10', 'goi', 13, 20, '', 'hut', 'N74'],
    'cau-bo': ['Cầu Bọ', 'toc', 'A', 'P24', 'troi', 22, 32, '', 'hut', 'S139'],
    'khien-cat': ['Khiên Cát', 'toc', 'C', 'P01', 'tuong', 7, 11, '', '', 'N34'],
    'quan-tai-cat': ['Quan Tài Cát', 'toc', 'B', 'P10', 'troi', 13, 18, '', 'troi', 'N34'],
    'mo-cat': ['Thác Cát Chôn Vùi', 'toc', 'A', 'P24', 'vung', 24, 34, 'CH HO TA TY', 'lun', 'N126'],
    'roi-qua': ['Rối Quạ', 'toc', 'C', 'P01', 'cau', 6, 8, '', 'doc', 'N41'],
    'roi-kien': ['Rối Bụng Rỗng', 'toc', 'B', 'P10', 'troi', 13, 18, '', 'troi', 'N125'],
    'tram-roi': ['Trăm Con Rối', 'toc', 'S', 'P24', 'vung', 26, 38, '', 'doc', 'S26'],
    'quat-bao': ['Quạt Lưỡi Hái', 'toc', 'C', 'P01', 'vung', 7, 9, '', 'hat', 'N43'],
    'chon-gio': ['Chồn Gió', 'toc', 'B', 'P10', 'duong', 13, 17, 'TI TH DU', '', 'N125'],
    'quat-lon': ['Bão Lưỡi Hái Lớn', 'toc', 'A', 'P24', 'vung', 24, 34, '', 'hat', 'S203'],
    'hoa-nuoc': ['Hóa Nước', 'toc', 'C', 'P01', 'doi', 7, 11, '', '', 'S115'],
    'tay-nuoc': ['Cánh Tay Nước', 'toc', 'B', 'P10', 'danh', 13, 16, 'TH DU TU', 'hat', 'S115'],
    'sung-nuoc': ['Súng Nước', 'toc', 'B', 'P24', 'duong', 22, 30, 'MU DU HO TA MU', '', 'S300'],
    'kim-nuoc': ['Nghìn Kim Nước', 'toc', 'C', 'P01', 'vung', 7, 9, '', '', 'N13'],
    'guong-bang': ['Gương Băng', 'toc', 'A', 'P10', 'cuong', 15, 30, '', 'cham', 'N13'],
    'rong-bang': ['Giáo Băng Khổng Lồ', 'toc', 'A', 'P24', 'duong', 24, 34, '', 'cham', 'S17'],
    'dieu-lieu': ['Điệu Vũ Cây Liễu', 'toc', 'C', 'P01', 'danh', 6, 8, '', '', 'N121'],
    'dieu-tra-mi': ['Điệu Vũ Hoa Trà', 'toc', 'B', 'P10', 'danh', 13, 16, '', 'choang', 'N121'],
    'rung-xuong': ['Rừng Xương', 'toc', 'A', 'P24', 'vung', 26, 38, '', 'troi', 'N127'],
    'don-kim': ['Đòn Kìm', 'toc', 'C', 'P01', 'danh', 6, 9, '', 'hat', 'S143'],
    'vat-sam': ['Vật Sấm', 'toc', 'B', 'P10', 'danh', 14, 18, '', 'choang', 'S203'],
    'ao-set': ['Áo Giáp Sét', 'toc', 'A', 'P24', 'cuong', 24, 45, '', 'te', 'S202'],
    'mat-me': ['Mắt Mê Hoặc', 'toc', 'C', 'P01', 'ao', 7, 13, '', 'ao', 'S484'],
    'nuoc-do': ['Roi Nước Đỏ', 'toc', 'B', 'P10', 'duong', 13, 17, '', 'cham', 'S487'],
    'rong-do': ['Rồng Nước Đỏ', 'toc', 'A', 'P24', 'vung', 25, 36, '', 'hat', 'S488'],
    'trang-khuyet': ['Chém Trăng Lưỡi Liềm', 'toc', 'C', 'P01', 'danh', 6, 8, '', '', 'S262'],
    'chem-doi': ['Chém Ngược Trước Sau', 'toc', 'B', 'P10', 'danh', 13, 16, '', 'choang', 'S262'],
    'kiem-set': ['Kiếm Lửa Mây', 'toc', 'A', 'P24', 'duong', 23, 32, '', 'chay', 'S269'],
    'mat-dinh': ['Mật Dính', 'toc', 'C', 'P01', 'troi', 7, 11, '', 'cham', 'N149'],
    'phan-than-sap': ['Phân Thân Sáp Ong', 'toc', 'B', 'P10', 'goi', 13, 20, '', '', 'N150'],
    'nghin-ngoi': ['Nghìn Ngòi Ong', 'toc', 'A', 'P24', 'vung', 24, 34, 'TI SU TU MU DU NG DA', 'doc', 'N150'],
    'chim-dat': ['Chim Đất Sét', 'toc', 'C', 'P01', 'cau', 8, 9, 'TI DA', '', 'S3'],
    'nhen-no': ['Nhện Đất Sét', 'toc', 'B', 'P10', 'vung', 14, 18, 'TI DA', 'chay', 'S5'],
    'rong-dat': ['Rồng Đất Sét', 'toc', 'A', 'P24', 'vung', 26, 38, 'DA TI DU TI', 'chay', 'S123'],
    'da-nhe': ['Đá Nhẹ Như Lông', 'toc', 'B', 'P01', 'doi', 7, 11, '', '', 'S204'],
    'da-nang': ['Đá Nặng Như Núi', 'toc', 'B', 'P10', 'danh', 14, 18, 'TI', 'lun', 'S204'],
    'khoi-tran': ['Khối Bụi Tan Rã', 'toc', 'S', 'P24', 'cau', 28, 40, 'TY HO TI', '', 'S204']
  };
  const chuThuat = {};
  for (const [k, t] of Object.entries(L.TOC)) for (const id of t.thuat) chuThuat[id] = k;
  const THUAT = {};
  for (const [id, [ten, nhom, hang, mo, kieu, ck, hoi, an, hieu, phim, them]] of Object.entries(BANG))
    THUAT[id] = { ten, nhom, hang, mo, kieu, ck, hoi, an: an ? an.split(' ') : [], hieu, phim, he: HE[nhom] ? nhom : null, toc: chuThuat[id] || null, ...them };

  // Sức một lần ra thuật, tính bằng số đòn đánh thường. Trạng thái đi kèm đổi lấy một phần sức.
  const PHI = { choang: .75, troi: .85, te: .85, ao: .85, mu: .85, lun: .85, cham: .9, hat: .92, hut: .92, doc: .92, chay: .92 };
  const suc = t => KIEU[t.kieu].nhan === 0 ? 0 : Math.round((.9 + .22 * t.hoi + .09 * t.ck) * KIEU[t.kieu].nhan * (PHI[t.hieu] || 1) * 100) / 100;
  const CAP = 7;
  const thuTu = id => M.CHANG.findIndex(c => c.id === id), dauChang = i => i <= 0 ? 0 : M.CHANG[i - 1].sm;
  // Cấp c của một thuật: cần bao nhiêu sức mạnh, tốn bao nhiêu tiềm năng, mạnh hơn cấp một bao nhiêu lần.
  function cap(id, c) {
    if (!Object.hasOwn(THUAT, id) || !Number.isInteger(c) || c < 1 || c > CAP) return null;
    const t = THUAT[id];
    const i = Math.min(M.CHANG.length - 1, thuTu(t.mo) + Math.floor((c - 1) * 1.5)), G = M.CHANG[i].sm - (dauChang(i) || M.DAU);
    return { sm: dauChang(i), tn: Math.round(G * .035 * (1 + .1 * c)), suc: Math.round((1 + .15 * (c - 1)) * 100) / 100, hoi: Math.round(t.hoi * (1 - .03 * (c - 1)) * 10) / 10 };
  }
  function hocDuoc(S, id) {
    const t = THUAT[id], can = cap(id, 1);
    if (!can) return { ok: false, vi: 'Không có thuật này' };
    if (t.toc && t.toc !== S.toc) return { ok: false, vi: 'Chỉ gia tộc ' + L.TOC[t.toc].ten + ' học được' };
    if (t.he && !(S.he || []).includes(t.he)) return { ok: false, vi: 'Cần có hệ ' + HE[t.he].ten };
    if (S.sm < can.sm) return { ok: false, vi: 'Cần ' + M.so(can.sm) + ' sức mạnh' };
    return { ok: true, tn: can.tn };
  }
  const O_THUAT = 5;
  function doiO(S, o, id) {
    if (S.dangDanh || !Number.isInteger(o) || o < 0 || o >= O_THUAT || !cap(id, S.thuat?.[id])) return false;
    const cu = S.o.indexOf(id); if (cu >= 0) S.o[cu] = null;
    S.o[o] = id; return true;
  }
  return { AN, HE, NHOM, KIEU, HIEU, THUAT, CAP, O_THUAT, khac, suc, cap, hocDuoc, doiO };
});
