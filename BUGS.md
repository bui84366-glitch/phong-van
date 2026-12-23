# Lỗi và trở ngại · 0.12.1

## Đang mở

| Mã | Cách gặp và ảnh hưởng | Cách xử lý và điều kiện đóng |
|---|---|---|
| GH-02 | GitHub Actions trả về 0 quy trình. API đọc cấu hình quyền trả HTTP 403. | Quyền đọc và ghi mã nguồn vẫn hoạt động. Chưa xác minh quyền quản trị Actions và chưa chạy tự động. |
| FIG-01 | Figma đã cài. Kiểm tra tài khoản và hồ sơ nhiều lần chỉ nhận yêu cầu xác thực lại. Không có mã tệp để thao tác. | Kết nối lại tài khoản, kiểm tra đọc được thông tin tài khoản và nơi lưu. Chưa tạo tệp. |
| UIP-01 | UiProbe đã cài. Liệt kê phép so sánh yêu cầu xác thực lặp lại. | Kết nối lại và thử liệt kê. Việc so giao diện cần riêng khung thiết kế và trang tương ứng được phép sử dụng. |
| UX-01 | Kiểm chữ trắng ở hai màu thành phần của thanh máu và chakra cho kết quả thấp hơn 4,5 trên 1. Có nguy cơ khó đọc chữ nhỏ. | Chưa xác định lỗi hiển thị của toàn thanh vì có viền và nền nhiều màu. Kiểm trên cảnh sáng, tối, thanh gần cạn và đầy. Nếu cần, đề xuất nền chữ ổn định rồi đo lại sau khi duyệt. |

## Đã xử lý

- **GH-01** — Chủ dự án tạo kho riêng tư sau khi ứng dụng bị từ chối quyền tạo. Đã cấu hình origin, đẩy nhánh và xác minh GitHub cùng máy đều có commit `4961a93`. Tải lại nhánh và kiểm tra sáu tệp thành công. Không thay đổi quyền tạo kho.

- **DOC-01** — Quy định cũ cấm tự đồng bộ mâu thuẫn với yêu cầu mới. Đã cập nhật mục 6–7 của [hồ sơ](YEU-CAU.md) và [quy tắc](AGENTS.md) cho nhánh làm việc.
- **DOC-02** — Lượt đối chiếu độc lập phát hiện thiếu vai trò 13 ở chặng 1. Đã thêm, làm rõ điều kiện đẩy nhánh, cách kiểm cục bộ và phân biệt các lớp công nghệ.

## Giới hạn đã biết

Google Drive, Supabase và Neon chưa kết nối. Nhánh mặc định trên GitHub chỉ có README khởi tạo. Nhánh làm việc và main chưa có commit chung. Đọc trực tiếp nhánh làm việc để thấy toàn bộ dự án. Bản cũ chơi đơn, cho tự chọn hệ và lên hạng theo nhiệm vụ. Đây là khác biệt với phạm vi mới. Chưa có yêu cầu sửa trực tiếp bản cũ. Không phát hiện lỗi chạy trong các ca mô phỏng và trình duyệt đã thử. Chưa có lỗi mã game nào được sửa trong mốc này.
