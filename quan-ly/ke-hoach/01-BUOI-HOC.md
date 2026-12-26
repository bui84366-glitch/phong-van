# 01 · Người mới tự hoàn thành hai bài đầu

[Kế hoạch](README.md) · [Cách chạy](../../README.md) · [Tìm tệp theo lỗi](../BAN-DO.md) · [Tiếp theo, học viện](02-HOC-VIEN.md)

**Đích thử trên bản tải sạch** · Tạo học viên → gặp thầy → làm quen → đánh mộc nhân → cộng điểm → thoát → chơi tiếp. Dùng hồ sơ thử riêng. Giữ bản trước để kiểm nâng cấp. Cảnh thử là [Buổi học](../../godot/canh/buoi_hoc.tscn). F5 mở sân phân thân.

## Kiểm ngay trên bản hiện có

**Bằng chứng hỗ trợ cho K04–K07** · [36 hồ sơ thử](../../kiem-thu/README.md#lưu-giữa-buổi-trên-36-hồ-sơ-thử) đạt ở tầng dữ liệu Godot trên Linux. [Kết quả 0.43.94](../TEST_REPORT.md#04394--26122026). Giữ ô trống để kiểm trực tiếp trên Windows, gồm cả thoát hẳn và mở lại từ tệp lệnh.

Người kiểm độc lập ghi phiên bản, máy, bước làm, ảnh trước và sau, kết quả mong đợi và thực tế. Claude xử lý lỗi đã xác nhận. Nếu lệch hồ sơ hoặc nhân đôi thưởng, dừng ghép phần phụ thuộc đến khi kiểm lại đạt.

- [ ] K01 · Mở bản giải nén trên Windows với Godot. Thử cả bốn tệp chạy từ thư mục có dấu và khoảng trắng. Từng tệp mở đúng cảnh trong [bảng hướng dẫn](../../README.md).
- [ ] K02 · Vào Buổi học. Đổi làng khi đã chọn tộc, hủy tạo mới rồi quay lại. Tộc không hợp lệ phải được bỏ chọn. Hồ sơ cũ còn nguyên.
- [ ] K03 · Tạo hồ sơ thử ở Làng Lá, đi A/D, nhảy Space qua bậc, chọn dòng nhiệm vụ, bấm E với thầy Bạch Mộc. Chỉ dẫn trỏ đúng người và chuyển đến việc gặp bạn. Khi thử làng khác, [đối chiếu tên thầy theo làng](../../tai-nguyen/nhan-vat/README.md#tên-trong-buổi-học-và-bản-mô-phỏng). Kiểm hình riêng với tên.
- [ ] K04 · Gặp đúng hai bạn, thoát hẳn và mở lại. Còn đúng hai tên đã gặp. Nói lặp một người và chọn khách trong tranh đều không tăng số.
- [ ] K05 · Gặp đủ Lá, Đấu, Kính, Bím, báo thầy hai lần và tải lại. Chỉ có một lần thưởng và mở đúng bài 2.
- [ ] K06 · Bấm J ngoài tầm rồi đánh trúng mộc nhân chín đòn. Tải lại, kiểm số 9. Đòn hụt không tính, đòn thứ mười mới cho báo thầy.
- [ ] K07 · Báo thầy, ghi chỉ số trước và sau khi cộng tiềm năng. Mở lại hai lần, điểm còn đúng, không tiêu quá số dư.
- [ ] K08 · Trên bản sao hồ sơ, mô phỏng ghi dở và hỏng bản chính. Kiểm [khôi phục](../../godot/thu/thu_khoi_phuc.gd) từ dự phòng, báo rõ nếu cả hai hỏng. Không tự xóa bản lỗi.
- [ ] K09 · Cho người mới thử lại từ cổng, không chỉ tay. Ghi chỗ họ dừng và lý do. Mỗi lỗi có mã, ảnh, bước tái hiện và lần thử lại cùng thao tác.
- [ ] K10 · Gắn bằng chứng K01–K09 vào [báo cáo](../TEST_REPORT.md). Đối chiếu [hồ sơ](../../godot/luat/ho_so.gd), [buổi học](../../godot/thu/buoi.gd) và [các tình huống](../../tai-lieu/LUONG-CHOI.md) trước khi nối bài 3.

## Kiểm hình trước khi sản xuất thêm

Codex quản lý [thư viện](../../tai-nguyen/TRA-NHANH.md). Có thể làm song song K01–K10. Cần ghi nguồn, quyền dùng, người duyệt và kết quả xem trong sân. Mỗi lần sửa tạo bản mới để so. [Hướng D](../../game/PHONG-CACH-D.md), [B18](../../tai-nguyen/nhan-vat/kiem-b18/README.md) và [biên bản 117](../../tai-nguyen/nhan-vat/KIEM-01-117.md) là căn cứ.

- [x] A01 · Lập bảng nối mã trong [83 hồ sơ luật](../../game/luat/nguoi.js) với 117 mẫu, tên hiển thị và làng. Ghi rõ vai chưa có ảnh, ảnh chưa có vai và tên trùng. Không ghép theo số thứ tự. [Bảng đối chiếu](../../tai-nguyen/nhan-vat/README.md#cách-đọc-mã) · [Kiểm 0.43.92](../TEST_REPORT.md#04392--26122026).
- [x] A02 · So năm dáng Hạ Phong B, Tiểu Mai, thầy Bạch Mộc, Chú Tín, Thanh Trúc ở cỡ chơi. Che tên vẫn phân biệt được. Giữ mức tăng 5% của năm người trên B18. [Đã so trong sân HTML](../TEST_REPORT.md#04393--26122026) · [Ảnh nhỏ](../../kiem-thu/bang-chung/b18-093-don-sac.png). Đánh giá của người chơi mới ở Q08 vẫn cần thử riêng.
- [ ] A03 · Kiểm riêng cổ tay Đấu 08 ở đứng, chạy và đấm. Duyệt dải so sánh trước khi thay khung có băng tay bị mất.
- [ ] A04 · Kiểm râu và tuổi mặt thầy Mộc Vân 46 qua ba động tác. Chọn bản giữ diện mạo đã duyệt và xem lại trong sân.
- [ ] A05 · Đối chiếu 01–50 ở 256 × 192. Kiểm mép dưới hàng 180, chân không trượt khi chuyển tư thế. Phân biệt 36 người đánh và 14 vai hỗ trợ.
- [ ] A06 · Tách thử một ảnh nền đục trong 51–60 sau duyệt. Kiểm viền tóc và đạo cụ trên cả nền sáng lẫn tối. Đạt rồi mới làm lần lượt chín ảnh còn lại, giữ đủ mười bản gốc.
- [ ] A07 · Kiểm 61–117 ở 384 × 320, mép dưới hàng 304. So thân người của mẫu 65 có ghế và 115 có hơi nước, tránh lấy chiều cao đạo cụ để co nhân vật.
- [ ] A08 · Kiểm lớp tóc, dấu tộc, tay cầm vũ khí và trang phục khi quay trái, phải ở [NV-05](../../tai-nguyen/nhan-vat/nv05/README.md). Duyệt một tổ hợp mỗi tộc trước khi nhân rộng.
- [ ] A09 · Rà chỗ còn thiếu của bốn làng ngoài Lá với [danh sách nghề](../../tai-nguyen/nhan-vat/NGHE-NAM-LANG.md). Chốt danh sách cần sửa hoặc bổ sung trước khi vượt mẫu 117.
- [ ] A10 · Đặt năm dáng thử lên từng [phông nhiệm vụ](../../tai-nguyen/mau-2/README.md#phông-nhiệm-vụ). Đi tới hai mép, nhảy, va chạm, so độ tương phản và mốc chân ở 640 × 360 lẫn màn thật. Ghi riêng kết quả năm phông.
- [ ] A11 · Dùng [danh mục](../../tai-nguyen/mau-2/tra-cuu.json) so mã ấn, thuật, hiệu ứng và âm với nguồn. Chạy kiểm ảnh, ghi tệp thiếu, trùng vai hoặc thiếu giấy phép trước khi giao Claude.
- [ ] A12 · Ghép thử đúng một nhân vật đã duyệt qua đứng, chạy, nhảy, ném, kết ấn, đánh, trúng đòn. Xem các khung ở tốc độ thật và quay chậm. Ghi vị trí tay, chân, thời điểm va chạm cho từng động tác còn thiếu.

## Điều khiển và màn hình

Claude ghép trên cảnh thử riêng sau khi kiểm K. Codex đối chiếu [B18](../../game/DIEU-KHIEN-B18.md), [bảng chức năng](../../game/GIAO-DIEN-CHUC-NANG.md) và [ảnh mẫu](../../game/giao-dien/README.md). Giữ đường mở từng cảnh để so hồi quy.

- [ ] U01 · Vẽ đường vào game, tạo nhân vật, tiếp tục, chọn cảnh, quay lại. Thử nút quay lại ở từng màn. Không bỏ hồ sơ khi thoát hộp thoại.
- [ ] U02 · Gắn tên, máu, chakra, vị trí và mục tiêu với dữ liệu thật. Đổi người và đổi nhiệm vụ, mọi dòng đổi đúng và không che mặt thầy.
- [ ] U03 · Giữ cần trái, chạm nhảy và đánh bằng ngón khác. Trượt ngón ra ngoài rồi chuyển ứng dụng. Khi quay lại không kẹt chạy hoặc đánh.
- [ ] U04 · Đổi mục tiêu giữa hai mộc nhân, ra ngoài tầm rồi quay lại. Dấu chọn, thanh máu và số sát thương đều theo đúng mục tiêu.
- [ ] U05 · Gắn năm ô thuật, thời gian hồi và cơm. Thử thiếu chakra, hết cơm, nhấn nhanh hai lần. Trừ đúng tài nguyên và giải thích thao tác bị từ chối.
- [ ] U06 · Mở Nhiệm vụ, chọn mục tiêu để dẫn đường, hủy giữa chừng rồi tự đi. Chỉ dẫn dừng khi tới nơi hoặc bị chặn.
- [ ] U07 · Mở Hành trang và xem chỉ số so sánh bằng dữ liệu thử. Đóng cửa sổ không làm nhân vật đánh theo cú chạm cuối.
- [ ] U08 · Mở Kỹ năng, đổi vị trí một thuật, tải lại và kiểm đúng năm ô. Tách thuật khóa, đang mượn và tự học.
- [ ] U09 · Mở Chức năng, đổi âm lượng, tắt nhạc riêng, tắt tất cả rồi bật lại. Giữ thiết lập sau khởi động, không phát hai lần.
- [ ] U10 · Kiểm toàn bộ K03–K07 bằng điều khiển chạm trên máy thật, màn nhỏ, có tai thỏ và màn rộng. Ghi ảnh các nút bị che cùng cách sửa.
