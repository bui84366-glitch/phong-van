# Tiếp tục dự án · Mốc 0.12

**Bắt đầu ở giai đoạn 01.** Chủ dự án dùng tiếng Việt, muốn được hỏi từng quyết định, chưa cho viết mã sản phẩm mới trước khi làm rõ yêu cầu, phạm vi và kế hoạch. Chưa có tên thương mại, ngày phát hành hay ngân sách đã chốt.

## Cách tiếp tục trong phiên mới

1. Chọn nhánh `codex/phoi-hop-game` tách từ `e195efa`. Đọc [quy tắc](AGENTS.md), [tiến độ](PROJECT_STATUS.md), [yêu cầu](YEU-CAU.md), [việc tiếp theo](TODO.md), [lỗi](BUGS.md), [thay đổi](CHANGELOG.md) và [kiểm thử](TEST_REPORT.md). Dùng `git log -1 --oneline` để xác định commit thực tế.
2. Nếu đang ở bản cục bộ, kiểm tra lại kho GitHub. Kết nối đã đọc được danh sách nhưng lần tạo kho bị từ chối 403. Không đẩy vào một kho tên gần giống. Khi người dùng xác định đúng kho riêng tư, kiểm tra quyền ghi, địa chỉ và lịch sử trước. Nếu chưa có origin, chỉ gắn địa chỉ vừa xác nhận. Không ghi đè lịch sử khác.
3. Khi đích sẵn sàng, trên đúng nhánh sạch chạy `git push -u origin HEAD:refs/heads/codex/phoi-hop-game`. Đối chiếu `git ls-remote origin refs/heads/codex/phoi-hop-game` với `git rev-parse HEAD`. Chủ dự án cho phép đẩy nhánh làm việc. Không tự gộp vào main, không phát hành. Cập nhật trạng thái kết nối và sáu tệp khi có tiến triển.
4. Dùng [bảng chọn kỹ năng](tai-lieu/BO-KY-NANG.md). Chỉ giao những phần đang cần. Xem [kết nối](tai-lieu/KET-NOI.md) trước khi dùng công cụ. Không tự bật dịch vụ trả phí.
5. Nếu câu 07 chưa có đáp án, hỏi số người cùng chơi trong đợt thử đầu. Không hỏi lại bốn nền tảng hay thay MMO bằng phòng riêng. Sau đó làm rõ lần lượt phạm vi và kế hoạch.

## Những điểm dễ làm sai

- Chủ dự án muốn thế giới và quá trình trưởng thành lấy cảm hứng từ phim. Ngọc Rồng Online là ví dụ tham khảo. Dùng nội dung, nhân vật và âm thanh gốc hoặc tư liệu phù hợp được cung cấp.
- Làng trước gia tộc. Thiên hướng ngẫu nhiên một lần, giữ kín đến thử giấy, có thể học thêm hệ. Chưa chọn thời điểm thử.
- Tổ có ba Hạ nhẫn và một thầy. Đồng đội AI bổ sung chỉ trong cốt truyện. Nội bộ và liên làng là điều kiện riêng. Xem [bảng tình huống](tai-lieu/LUONG-CHOI.md).
- `ban-thu/` là bản web chơi đơn tham chiếu, dữ liệu `phongvan-save-v1` trong trình duyệt. Không di chuyển hoặc xóa dữ liệu người dùng. Mốc `45ad900` sử dụng được ngay cả khi kho mới chưa có thẻ cục bộ.
- Mốc này không yêu cầu gói tư liệu riêng. Sáu tệp trên cùng nhánh là đầu mối phối hợp. Muốn AI khác đọc trực tiếp, công cụ đó cần quyền đọc kho và phải chọn đúng nhánh.
