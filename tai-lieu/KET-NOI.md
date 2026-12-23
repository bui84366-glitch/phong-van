# Kết nối phục vụ từng chặng

**Kết quả ở mốc 0.12**. Công cụ đã cài vẫn có thể cần đăng nhập lại. Không ghi khóa truy cập trong tài liệu. Kiểm tra trạng thái ở phiên đang dùng trước khi thao tác.

| Công cụ | Ưu tiên | Kết quả thực tế | Khi dùng tiếp |
|---|---|---|---|
| GitHub | Rất cao | Đã đọc tài khoản và danh sách kho. Chưa xác định kho cho game. Tạo kho riêng bị từ chối HTTP 403. | Đọc sáu tệp ở nhánh làm việc, kiểm tra lịch sử, đẩy khi đã có kho đúng và xác minh mã commit. |
| Figma | Rất cao | Đã cài. Cả kiểm tra tài khoản và hồ sơ đều trả yêu cầu xác thực lặp lại. Chưa có tệp thiết kế trên Figma. | Kết nối lại, xác nhận đọc được tài khoản. Dựa vào [luồng chơi](LUONG-CHOI.md) để làm sơ đồ, khung HUD và menu khi đến bước thiết kế. |
| Google Drive | Cao | Chưa cài trong lần kiểm tra. Đã gửi đề nghị kết nối. Chưa chuyển dữ liệu. | Khi có quyền, dùng thư mục riêng được chỉ định để lưu tài liệu và tài nguyên lớn. Giữ sáu tệp tiến độ trong Git. |
| Coding Agent | Cao | Dịch vụ lập kế hoạch trả kết quả. Áp dụng thứ tự ưu tiên mất dữ liệu, phân loại kiểm thử, trường hợp biên và chạy độc lập cho bản cũ. | Chỉ triển khai mã khi đã rõ phạm vi. Dùng lệnh đúng dự án. Bản thử không có gói npm để chạy npm test. |
| Code Generator | Cao | Đã dùng để tạo [khuôn bản ghi kiểm thử](../kiem-thu/game-test-record.schema.json) từ sáu trường mẫu. | Kiểm dữ liệu trước khi tổng hợp kết quả. Chưa tạo mã game. |
| UX Prototype | Cao | Đã đo bốn cặp màu từ [game.css](../ban-thu/game.css). Xem [kết quả](../TEST_REPORT.md). | Kiểm tra lại trên nền thực tế và các trạng thái tương tác khi làm giao diện. |
| UiProbe | Trung bình | Đã cài. Truy vấn danh sách phép so sánh trả yêu cầu xác thực lặp lại. Chưa thực hiện so sánh. | Sau kết nối lại, cần khung Figma và trang web cùng phiên bản có quyền truy cập. Không tự công khai trang. |

**Các công cụ đồ họa và âm thanh**. Đã tra danh mục cho sprite, pixel art, hoạt ảnh và hiệu ứng tiếng. Có công cụ media tổng hợp như Runway và kho như Shutterstock. Chưa xác nhận công cụ chuyên xuất đúng dạng khung hình, chi phí hoặc quyền dùng tài sản. Không tự cài thêm, mua hay chuyển tài liệu dự án qua các dịch vụ đó.

**Môi trường công nghệ**. Godot 4.x, GDScript, Go hoặc Node.js, WebSocket và PostgreSQL là phương án trong ảnh. Xem [đề xuất từng phần](LUONG-CHOI.md). Không có máy chủ game được triển khai ở mốc này. Các hướng dẫn trên đĩa chỉ được dùng theo công việc, không duy trì 32 tiến trình.
