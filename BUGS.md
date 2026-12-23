# Lỗi và trở ngại · 0.12

## Đang mở

| Mã | Cách gặp và ảnh hưởng | Cách xử lý và điều kiện đóng |
|---|---|---|
| GH-01 | Không có địa chỉ kho GitHub trong Git. Kết nối đọc được tài khoản nhưng không thấy kho game khớp. Tạo kho riêng bằng GitHub CLI và REST bị từ chối quyền tạo, REST trả 403. Chưa có lần đẩy nhánh tới kho đích. | Giữ commit cục bộ. Cần đường dẫn kho Private đúng dự án có quyền ghi. Đóng khi mã commit trên nhánh làm việc từ xa khớp máy. |
| FIG-01 | Figma đã cài. Kiểm tra tài khoản và hồ sơ nhiều lần chỉ nhận yêu cầu xác thực lại. Không có mã tệp để thao tác. | Kết nối lại tài khoản, kiểm tra đọc được thông tin tài khoản và nơi lưu. Chưa tạo tệp. |
| UIP-01 | UiProbe đã cài. Liệt kê phép so sánh yêu cầu xác thực lặp lại. | Kết nối lại và thử liệt kê. Việc so giao diện cần riêng khung thiết kế và trang tương ứng được phép sử dụng. |
| UX-01 | Kiểm chữ trắng ở hai màu thành phần của thanh máu và chakra cho kết quả thấp hơn 4,5 trên 1. Có nguy cơ khó đọc chữ nhỏ. | Chưa xác định lỗi hiển thị của toàn thanh vì có viền và nền nhiều màu. Kiểm trên cảnh sáng, tối, thanh gần cạn và đầy. Nếu cần, đề xuất nền chữ ổn định rồi đo lại sau khi duyệt. |

## Đã xử lý trong tài liệu

- **DOC-01** — Quy định cũ cấm tự đồng bộ mâu thuẫn với yêu cầu mới. Đã cập nhật mục 6–7 của [hồ sơ](YEU-CAU.md) và [quy tắc](AGENTS.md) cho nhánh làm việc.
- **DOC-02** — Lượt đối chiếu độc lập phát hiện thiếu vai trò 13 ở chặng 1. Đã thêm, làm rõ điều kiện đẩy nhánh, cách kiểm cục bộ và phân biệt các lớp công nghệ.

## Giới hạn đã biết

Google Drive chưa cài. Bản cũ chơi đơn, cho tự chọn hệ và lên hạng theo nhiệm vụ. Đây là khác biệt với phạm vi mới. Chưa có yêu cầu sửa trực tiếp bản cũ. Không phát hiện lỗi chạy trong các ca mô phỏng và trình duyệt đã thử. Chưa có lỗi mã game nào được sửa trong mốc này.
