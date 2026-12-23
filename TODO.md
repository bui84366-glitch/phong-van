# Việc còn lại · 0.12.1

## Ưu tiên trước mắt

- [ ] **32 · Đồng bộ định kỳ.** Sau mỗi giai đoạn, xác nhận nhánh làm việc trên GitHub khớp máy. Trước khi đề xuất tích hợp vào main, xử lý riêng việc hai nhánh có lịch sử khởi tạo khác nhau.
- [ ] **22 · Thiết kế.** Figma và UiProbe cần kết nối lại. Kiểm tra thông tin tài khoản và danh sách phép so sánh. Khi có khung Figma và trang tương ứng, mới chạy đối chiếu. Kiểm tra viền chữ và nền thực của hai thanh trạng thái.
- [ ] **24 · Google Drive.** Chờ chủ dự án kết nối tài khoản trong ChatGPT. Xác nhận quyền và đúng thư mục riêng trước khi dùng. Chưa có tệp nào gửi lên Drive.
- [ ] **01 · Câu hỏi sản phẩm 07.** Chốt số người chơi cùng lúc trong đợt thử toàn thế giới. Các khoảng đã nêu là 10–50, 100–300, 500–1.000 hoặc hơn 1.000. Chấp nhận một số khác. Chưa chọn thay chủ dự án.

- [ ] **27 · Dữ liệu.** Kết nối Supabase hoặc Neon khi chủ dự án đã xác thực. Chưa tạo cơ sở dữ liệu, chưa kết nối dữ liệu thật. Đánh giá lựa chọn ở bước kiến trúc.
- [ ] **30 · GitHub Actions.** Chưa có quy trình tự động. Xác minh quyền và giới hạn miễn phí trước khi cấu hình ở bước kiểm thử tự động.

## Sau khi có quy mô

1. **01, 02, 03** làm rõ nhóm người chơi, vòng chơi đầu tiên, thứ tự bốn nền tảng, mục tiêu chi phí và thời gian. Hỏi lần lượt. Bổ sung nguồn cho các điểm còn hở.
2. **03, 05, 06, 13, 28** chốt phạm vi làng, gia tộc, lợi thế thiên hướng, mốc thử giấy và điều kiện tốt nghiệp. Trình nhiệm vụ nội bộ và liên làng để duyệt. Không đưa mọi cơ chế của bản cũ hoặc game tham khảo vào sản phẩm.
3. **01, 04, 25–27, 31** đề xuất bản chơi đầu, kiểm chứng hai phiên thật và phương án đo tải. Phản biện chi phí và khả năng làm bản iOS. Xin quyết định về kế hoạch và công nghệ trước khi lập trình.
4. **30, 32** kiểm tra lại, cập nhật sáu tệp, commit và đẩy sau mỗi giai đoạn. Ghi rõ phần chưa kiểm tra và trạng thái nhánh.

## Đã có trong mốc này

- [x] Xác nhận kho riêng tư, đẩy nhánh và kiểm tra bản sao mới tải từ GitHub. GH-01 đã đóng.

- [x] Kiểm kê 32 hướng dẫn và phân công theo sáu chặng.
- [x] Tách [điều kiện nghiệm thu mới](tai-lieu/LUONG-CHOI.md) khỏi [kiểm thử bản cũ](TEST_REPORT.md).
- [x] Rà bảy trình kết nối và ghi rõ giới hạn của từng công cụ.
