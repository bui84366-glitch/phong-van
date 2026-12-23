# Kết nối phục vụ từng chặng

## Kiểm tra lại ở mốc 0.15 · 23/12/2026

**[32 vai trò](BO-KY-NANG.md) có đủ 32 tệp hướng dẫn cục bộ.** Đã so số, tên và đường dẫn từng tệp. Đây là tài liệu phân công, không cần kết nối mạng để đọc. Việc có tệp không kích hoạt 32 dịch vụ, cấp quyền hay tạo 32 tác nhân chạy nền.

| Dịch vụ hoặc công cụ | Phạm vi đã kiểm tra |
|---|---|
| GitHub | Tài khoản kết nối đúng chủ kho riêng tư, có quyền đọc và đẩy nhánh. Chỉ dùng nhánh làm việc. |
| Figma | Hai liên kết đều trả kết quả kiểm tra tài khoản sau khi thử lại. Chưa ghi thiết kế, chưa chọn tài khoản lưu. |
| Google Drive, Supabase, Neon | Danh mục tiện ích trong phiên này báo chưa cài và không có công cụ tương ứng để gọi. Chưa xác nhận truy cập hiện tại. |
| UiProbe, Coding Agent, Code Generator, UX Prototype | Không thấy công cụ đúng tên trong phiên. Không suy ra đã ngắt dịch vụ bên ngoài. |
| Công cụ cục bộ | Python, Node.js, Playwright và Chromium chạy được kiểm tra. Chưa dùng dịch vụ trả phí hoặc triển khai hạ tầng. |

## Lịch sử trước đây

**Kết quả ở mốc 0.12.2**. Công cụ đã cài vẫn có thể cần đăng nhập lại. Không ghi khóa truy cập trong tài liệu. Kiểm tra trạng thái ở phiên đang dùng trước khi thao tác.

| Công cụ | Ưu tiên | Kết quả thực tế | Khi dùng tiếp |
|---|---|---|---|
| GitHub | Rất cao | Kho riêng tư [bui84366-glitch/phong-van](https://github.com/bui84366-glitch/phong-van/tree/codex/phoi-hop-game). Đã đẩy nhánh và kiểm tra đọc lại sáu tệp qua ChatGPT. | Chỉ định nhánh `codex/phoi-hop-game` khi đọc. Không đẩy hay gộp vào main. |
| Figma | Rất cao | Truy vấn thông tin tài khoản và gói làm việc thành công trên cả hai kết nối. Chưa tạo tệp. | Xác định đúng tài khoản trước khi ghi. Dùng [luồng chơi](LUONG-CHOI.md) để dựng khung khi đến bước thiết kế. |
| Google Drive | Cao | Đọc được hồ sơ và tìm theo tên dự án. Truy vấn tên không thấy mục phù hợp. Không chuyển tệp. | Chỉ dùng thư mục được xác nhận khi cần chia sẻ ảnh gốc. Giữ sáu báo cáo trong Git. |
| Coding Agent | Cao | Dịch vụ lập kế hoạch trả kết quả. Áp dụng thứ tự ưu tiên mất dữ liệu, phân loại kiểm thử, trường hợp biên và chạy độc lập cho bản cũ. | Chỉ triển khai mã khi đã rõ phạm vi. Dùng lệnh đúng dự án. Bản thử không có gói npm để chạy npm test. |
| Code Generator | Cao | Đã dùng để tạo [khuôn bản ghi kiểm thử](../kiem-thu/game-test-record.schema.json) từ sáu trường mẫu. | Kiểm dữ liệu trước khi tổng hợp kết quả. Chưa tạo mã game. |
| UX Prototype | Cao | Đã đo bốn cặp màu và thử thêm một phương án nền tối từ [game.css](../ban-thu/game.css). Xem [kết quả](../TEST_REPORT.md). | Kiểm tra lại trên nền thực tế và các trạng thái tương tác khi làm giao diện. |
| UiProbe | Trung bình | Truy vấn theo tên dự án thành công, chưa có phép so sánh phù hợp. | Cần một khung Figma và trang web tương ứng trước khi kiểm tra giao diện. Không tự công khai trang. |

## Công cụ bổ sung

| Công cụ | Trạng thái thực tế |
|---|---|
| GitHub Actions | Đọc được danh sách gồm 0 quy trình. Không đọc được thiết lập quyền của kho qua ứng dụng. Chưa có kiểm thử chạy tự động trên GitHub. |
| Supabase và Neon | Supabase trả danh sách dự án, Neon trả kết quả đếm dự án. Cả hai chỉ được kiểm tra ở mức đọc thông tin quản lý. Chưa chọn dịch vụ, chưa tạo dự án hay truy cập bảng dữ liệu. |
| Godot và Node.js | Đã kiểm tra tại máy, Godot 4.7.2 và Node.js 24.22.3 có thể gọi được. Chưa dựng game Godot. |
| Go, PostgreSQL | Lệnh go hiện mở trò chơi cờ vây. Chưa thấy bộ lập trình Go, lệnh psql hoặc máy chủ postgres trên đường dẫn thực thi. WebSocket là giao thức truyền dữ liệu, không đòi hỏi liên kết tài khoản riêng. |
| Aseprite và Audacity | Không tìm thấy trình kết nối theo tên hoặc lệnh tương ứng trên máy. Chưa mua phần mềm hay cài ứng dụng máy tính. |

## Đủ để tiếp tục giai đoạn 01

Chưa cần thêm ứng dụng cho phỏng vấn, kiểm tra tài liệu hoặc chạy bản thử. Kết quả trên chỉ áp dụng cho phiên được cấp quyền. AI tiếp theo cần quyền đọc đúng nhánh GitHub. Không chuyển mật khẩu hoặc mã truy cập qua trò chuyện. Chỉ yêu cầu xác thực dịch vụ khác khi công việc thực sự cần.

## Phạm vi nghiên cứu

**Các công cụ đồ họa và âm thanh**. Đã tra danh mục cho sprite, pixel art, hoạt ảnh và hiệu ứng tiếng. Có công cụ media tổng hợp như Runway và kho như Shutterstock. Chưa xác nhận công cụ chuyên xuất đúng dạng khung hình, chi phí hoặc quyền dùng tài sản. Không tự cài thêm, mua hay chuyển tài liệu dự án qua các dịch vụ đó.

**Môi trường công nghệ**. Godot 4.x, GDScript, Go hoặc Node.js, WebSocket và PostgreSQL là phương án trong ảnh. Xem [đề xuất từng phần](LUONG-CHOI.md). Không có máy chủ game được triển khai ở mốc này. Các hướng dẫn trên đĩa chỉ được dùng theo công việc, không duy trì 32 tiến trình.
