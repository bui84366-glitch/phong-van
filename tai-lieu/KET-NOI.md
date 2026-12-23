# Kết nối phục vụ từng chặng

**Kết quả ở mốc 0.12.1**. Công cụ đã cài vẫn có thể cần đăng nhập lại. Không ghi khóa truy cập trong tài liệu. Kiểm tra trạng thái ở phiên đang dùng trước khi thao tác.

| Công cụ | Ưu tiên | Kết quả thực tế | Khi dùng tiếp |
|---|---|---|---|
| GitHub | Rất cao | Kho riêng tư [bui84366-glitch/phong-van](https://github.com/bui84366-glitch/phong-van/tree/codex/phoi-hop-game). Đã đẩy nhánh và kiểm tra đọc lại sáu tệp qua ChatGPT. | Chỉ định nhánh `codex/phoi-hop-game` khi đọc. Không đẩy hay gộp vào main. |
| Figma | Rất cao | Đã cài. Cả kiểm tra tài khoản và hồ sơ đều trả yêu cầu xác thực lặp lại. Chưa có tệp thiết kế trên Figma. | Kết nối lại, xác nhận đọc được tài khoản. Dựa vào [luồng chơi](LUONG-CHOI.md) để làm sơ đồ, khung HUD và menu khi đến bước thiết kế. |
| Google Drive | Cao | Chưa kết nối tài khoản. Chưa chuyển dữ liệu. | Khi có quyền, dùng thư mục riêng được chỉ định để lưu tài liệu và tài nguyên lớn. Giữ sáu tệp tiến độ trong Git. |
| Coding Agent | Cao | Dịch vụ lập kế hoạch trả kết quả. Áp dụng thứ tự ưu tiên mất dữ liệu, phân loại kiểm thử, trường hợp biên và chạy độc lập cho bản cũ. | Chỉ triển khai mã khi đã rõ phạm vi. Dùng lệnh đúng dự án. Bản thử không có gói npm để chạy npm test. |
| Code Generator | Cao | Đã dùng để tạo [khuôn bản ghi kiểm thử](../kiem-thu/game-test-record.schema.json) từ sáu trường mẫu. | Kiểm dữ liệu trước khi tổng hợp kết quả. Chưa tạo mã game. |
| UX Prototype | Cao | Đã đo bốn cặp màu và thử thêm một phương án nền tối từ [game.css](../ban-thu/game.css). Xem [kết quả](../TEST_REPORT.md). | Kiểm tra lại trên nền thực tế và các trạng thái tương tác khi làm giao diện. |
| UiProbe | Trung bình | Đã cài. Truy vấn danh sách phép so sánh trả yêu cầu xác thực lặp lại. Chưa thực hiện so sánh. | Sau kết nối lại, cần khung Figma và trang web cùng phiên bản có quyền truy cập. Không tự công khai trang. |

## Công cụ bổ sung

| Công cụ | Trạng thái thực tế |
|---|---|
| GitHub Actions | Đọc được danh sách gồm 0 quy trình. Không đọc được thiết lập quyền của kho qua ứng dụng. Chưa có kiểm thử chạy tự động trên GitHub. |
| Supabase và Neon | Có trình kết nối trong danh mục. Chưa kết nối tài khoản hoặc tạo dự án. Hai dịch vụ đều có thể cung cấp PostgreSQL, chỉ cần chọn một khi làm máy chủ. |
| Godot và Node.js | Đã kiểm tra tại máy, Godot 4.7.2 và Node.js 24.22.3 có thể gọi được. Chưa dựng game Godot. |
| Go, PostgreSQL | Lệnh go hiện mở trò chơi cờ vây. Chưa thấy bộ lập trình Go, lệnh psql hoặc máy chủ postgres trên đường dẫn thực thi. WebSocket là giao thức truyền dữ liệu, không đòi hỏi liên kết tài khoản riêng. |
| Aseprite và Audacity | Không tìm thấy trình kết nối theo tên hoặc lệnh tương ứng trên máy. Chưa mua phần mềm hay cài ứng dụng máy tính. |

## Những thao tác cần tài khoản của chủ dự án

Trong ChatGPT, mở **Cài đặt → Ứng dụng**, tìm từng dịch vụ và chọn **Kết nối** hoặc **Kết nối lại**. Hoàn tất xác thực trực tiếp ở nhà cung cấp. Không dán mật khẩu hay mã truy cập vào trò chuyện. Ưu tiên Figma, UiProbe và Google Drive. Sau đó kiểm tra quyền đọc trước khi dùng tài liệu riêng.

## Phạm vi nghiên cứu

**Các công cụ đồ họa và âm thanh**. Đã tra danh mục cho sprite, pixel art, hoạt ảnh và hiệu ứng tiếng. Có công cụ media tổng hợp như Runway và kho như Shutterstock. Chưa xác nhận công cụ chuyên xuất đúng dạng khung hình, chi phí hoặc quyền dùng tài sản. Không tự cài thêm, mua hay chuyển tài liệu dự án qua các dịch vụ đó.

**Môi trường công nghệ**. Godot 4.x, GDScript, Go hoặc Node.js, WebSocket và PostgreSQL là phương án trong ảnh. Xem [đề xuất từng phần](LUONG-CHOI.md). Không có máy chủ game được triển khai ở mốc này. Các hướng dẫn trên đĩa chỉ được dùng theo công việc, không duy trì 32 tiến trình.
