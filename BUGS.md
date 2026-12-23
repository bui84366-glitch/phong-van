# Lỗi và trở ngại · 0.15

## Rà soát 0.15

- **DOC-04 · Đã xử lý.** Căn cứ cũ của 09 và mục lục 0.14 vượt phạm vi mới. Đã thay bằng Naruto 26, 158 và Shippuden 452–453, giới hạn hai chỉ mục ở 220 + 500 tập. Lịch sử Git vẫn giữ dấu vết thay đổi.
- **DOC-05 · Đã giảm rủi ro.** Hồ sơ phân tán khiến AI sau có thể bỏ sót phương án bị sửa hoặc tài nguyên cục bộ. Đã thêm nhật ký, danh mục SHA-256 và kiểm tra ngoại tuyến. Chưa có bản chép nguyên văn 01–06 hay tệp ảnh gốc. Không thể phát hiện bằng mã những gì chưa từng được lưu.
- **Khác biệt phạm vi.** [Bản cũ](tai-lieu/DOI-CHIEU.md) cho đổi hệ và tăng hạng theo bước truyện. Giữ trạng thái tham chiếu, không tự sửa sản phẩm. GH-02 và UX-01 vẫn mở. GitHub Actions hiện có 0 quy trình. Chưa xác minh lại quyền quản trị.
- **Nguồn ngoài.** Hai trang NRO trả 403, dùng các nguồn thay thế đã ghi trong [nghiên cứu](tai-lieu/NRO.md). Chưa đủ thông tin về mọi luật ghép người, giao dịch và tải máy chủ.

## Rà soát 0.14

- **DOC-03 · Đã sửa.** Câu 09 trộn thứ tự thử nghiệm với hành trình đã duyệt, đồng thời số phương án trong hồ sơ và cuộc trò chuyện khác nhau. Đã ghi một kết luận thống nhất theo phim tại [mục 09](YEU-CAU.md) và [luồng chơi](tai-lieu/LUONG-CHOI.md).
- **Bàn giao.** Bản sao GitHub trước đây thiếu ba bài kiểm tra tài nguyên. Đã viết lại và chạy từ kho. Không có các tệp gốc trên máy cũ để so từng dòng. [Ảnh dựng lại](tai-lieu/anh-dung-lai/README.md) dùng để đối chiếu. Bảng nhân vật nền trắng không thể thay trực tiếp cho bảng trong suốt đang chạy.
- Không thay mã game. GH-02 và UX-01 vẫn mở, chưa kiểm tra lại ở mốc này.

## Rà soát 0.13

GH-02 vẫn tái hiện với quyền hiện tại. UX-01 chưa đo lại trên nền thực. Hai phông có tên tệp dễ gây nhầm khi thay thế, đã ghi tên và độ đậm thực trong [bàn giao](HANDOFF.md). Trình duyệt tải được cả hai. Chưa phát hiện lỗi game mới trong phạm vi đã thử, chưa sửa mã sản phẩm.

## Đang mở

| Mã | Cách gặp và ảnh hưởng | Cách xử lý và điều kiện đóng |
|---|---|---|
| GH-02 | GitHub Actions trả về 0 quy trình. API đọc cấu hình quyền trả HTTP 403. | Quyền đọc và ghi mã nguồn vẫn hoạt động. Chưa xác minh quyền quản trị Actions và chưa chạy tự động. |
| UX-01 | Kiểm chữ trắng ở hai màu thành phần của thanh máu và chakra cho kết quả thấp hơn 4,5 trên 1. Có nguy cơ khó đọc chữ nhỏ. | Chưa xác định lỗi hiển thị của toàn thanh vì có viền và nền nhiều màu. Kiểm trên cảnh sáng, tối, thanh gần cạn và đầy. Nếu cần, đề xuất nền chữ ổn định rồi đo lại sau khi duyệt. |

## Đã xử lý

- **FIG-01** — Đã đọc được thông tin của hai kết nối Figma sau khi chỉ định đúng tài khoản cho mỗi lần kiểm tra. Chưa thử ghi hoặc xác nhận nơi lưu thiết kế.
- **UIP-01** — UiProbe đã trả kết quả cho truy vấn theo tên dự án. Chưa có phép so sánh phù hợp. Vẫn cần khung thiết kế và trang thử được phép truy cập.

- **GH-01** — Chủ dự án tạo kho riêng tư sau khi ứng dụng bị từ chối quyền tạo. Đã cấu hình origin, đẩy nhánh và xác minh GitHub cùng máy đều có commit `4961a93`. Tải lại nhánh và kiểm tra sáu tệp thành công. Không thay đổi quyền tạo kho.

- **DOC-01** — Quy định cũ cấm tự đồng bộ mâu thuẫn với yêu cầu mới. Đã cập nhật mục 6–7 của [hồ sơ](YEU-CAU.md) và [quy tắc](AGENTS.md) cho nhánh làm việc.
- **DOC-02** — Lượt đối chiếu độc lập phát hiện thiếu vai trò 13 ở chặng 1. Đã thêm, làm rõ điều kiện đẩy nhánh, cách kiểm cục bộ và phân biệt các lớp công nghệ.

## Giới hạn đã biết

Google Drive, Supabase và Neon đã phản hồi khi đọc. Quyền ghi và kết nối từ game chưa được kiểm tra. Nhánh mặc định trên GitHub chỉ có README khởi tạo. Nhánh làm việc và main chưa có commit chung. Đọc trực tiếp nhánh làm việc để thấy toàn bộ dự án. Bản cũ chơi đơn, cho tự chọn hệ và lên hạng theo nhiệm vụ. Đây là khác biệt với phạm vi mới. Chưa có yêu cầu sửa trực tiếp bản cũ. Không phát hiện lỗi chạy trong các ca mô phỏng và trình duyệt đã thử. Chưa có lỗi mã game nào được sửa trong mốc này.
