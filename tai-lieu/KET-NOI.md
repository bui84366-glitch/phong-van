# Kiểm tra kết nối · 24/12/2026

**0.31** · GitHub xác nhận kho công khai, có quyền đọc và đẩy. Đã lấy lại lịch sử đến 84a36b4 trên codex/phoi-hop-game sau khi kết nối lại. Các kết quả bên dưới là lịch sử. Kiểm tra quyền trước khi đưa nội dung lên nhánh vì ai cũng có thể xem.

## Kiểm tra trước đây

**Lượt 0.27** · Đọc GitHub và đẩy nhánh được. Google Drive không có kết quả khi tìm theo tên dự án. Hai kết nối Figma đọc được thông tin tài khoản. UiProbe không có bản so phù hợp. UX Prototype kiểm lại hai cặp màu. Coding Agent và Code Generator trả trạng thái khả dụng. Các lệnh kiểm tra này không tạo thiết kế, tài khoản hay máy chủ. Dùng ImageGen cho ảnh sửa. 32 hướng dẫn là 32 vai trò, không tương ứng với 32 dịch vụ ngoài.

Có 32 [hướng dẫn công việc](BO-KY-NANG.md) trong kho. Đã kiểm lại 32 tệp và đối chiếu từng vai trò với giai đoạn hiện tại. Các dịch vụ bên ngoài có quyền truy cập riêng theo phiên. Không có danh sách 32 tài khoản cần đăng nhập trong hai ZIP.

| Công cụ | Thao tác và kết quả thực tế |
|---|---|
| GitHub | Xác nhận đúng kho riêng. Đẩy và tải lại c2607c8, sau đó 57848d0 trên codex/phoi-hop-game. Không thay main. |
| GitHub Actions | Lần kiểm 0.17 cho thấy 0 tệp kết quả và quyền cấu hình trả 403. Nhánh hiện tại chưa có quy trình chạy tự động. |
| Google Drive | Truy vấn tên dự án, biến thể tên, tên tệp kiểm thử và mẫu ảnh trong phạm vi có thể đọc. Hai lượt không trả tệp phù hợp. Những tệp có tên khác hoặc nằm ngoài quyền truy cập có thể vẫn tồn tại. |
| Figma | Một kết nối xác nhận được tài khoản. Kết nối thứ hai vẫn yêu cầu xác thực lại sau khi thử lại. Chưa đọc hoặc thay đổi thiết kế. |
| Supabase | Danh sách dự án phản hồi. Chưa xác định được dự án tương ứng với Phong Vân. Không đọc bảng dữ liệu, không tạo dịch vụ. |
| Neon | Truy vấn tên dự án theo từ khóa Phong phản hồi, không có kết quả. Không tạo hoặc thay đổi cơ sở dữ liệu. |
| Python, Node.js, Playwright, Chromium | Đã chạy bộ [kiểm tra](../quan-ly/TEST_REPORT.md) có sẵn trên bản tải lại. Thử trình duyệt bằng máy chủ tạm cục bộ. |
| UiProbe, Coding Agent, Code Generator, UX Prototype | Chưa có công cụ gọi được theo đúng các tên này. |
| Godot | Có lệnh trên máy. Chưa chọn công nghệ, tạo dự án hay chạy game bằng Godot. |

Giữ thông tin tài khoản, mã truy cập và tên các dự án khác ngoài kho. Kiểm tra lại đúng dịch vụ khi có việc cần dùng. Không tự cài hàng loạt hoặc mở dịch vụ trả phí.
