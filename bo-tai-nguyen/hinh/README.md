# Phong Vân · Bộ hình thử 01

Giải nén toàn bộ rồi mở **xem.html**. Đổi cảnh ở góc trên, chọn tư thế, kéo nhân vật ngang màn hình, lật hướng hoặc ẩn nhân vật phụ. Nhấn “Nền cảnh” để lần lượt thử nền sáng, tối, ca rô. Chọn 32 × 32 để thử kích thước nút rồi bấm vào biểu tượng để mở PNG tương ứng.

## Tệp dùng thử

- scenes/ gồm làng, rừng trúc, đền trăng và sân học viện. Mỗi ảnh 1672 × 941. Khi hiển thị ở 1366 × 768, đặt chân tại y = 570 tính từ trên. Sử dụng toàn ảnh. Mỗi ảnh là một cảnh riêng.
- sprites/ có 16 PNG trong suốt 384 × 320. Neo tại (192, 304) tính từ góc trên trái. Đặt góc trên trái tại (x − 192s, y − 304s) với s là hệ số phóng. Thử s = 0,457 cho học viên. Tư thế nhảy và hồn lửa cần nâng lên khỏi mặt đất. Dáng gục và lao dùng chung mốc chân dưới của ảnh.
- icons/ và icons32/ có 16 mẫu ở 320 × 320 và 32 × 32. Hai cuộn giấy khác nhau ở dấu sáp đỏ và dây buộc xanh.
- atlas/ giữ hai bảng AI chưa tách. manifest.json lưu khung cắt [x, y, rộng, cao], vị trí đặt trong PNG [x, y], điểm neo và hướng. Không chia bảng thành 16 ô đều vì sẽ lẹm mũi kunai.
- SHA256SUMS dùng để kiểm tra các tệp sau khi giải nén.

## Phạm vi và nguồn

Bản 1.1, ngày 24/12/2026 theo máy làm việc. Tạo bằng công cụ hình ảnh ChatGPT, dựa trên bốn ảnh chủ dự án gửi qua trò chuyện gồm rừng và đền, nhân vật, biểu tượng và làng. Chưa có tệp gốc để xác nhận SHA-256 hoặc quyền phát hành của mẫu. Dải vải đỏ là chi tiết tạo hình. Chưa xác định cấp bậc nhân vật.

Đã đối chiếu kích thước bản chơi đơn de4208b. Các hình mới có bố cục riêng. Không ghi đè hero.png, land.png hoặc moon.png của bản chơi đơn. Đây là mẫu hình tĩnh để duyệt. Hai dáng chạy dài còn khá giống nhau, cần phân biệt rõ tay chân đối bên khi làm hoạt ảnh. 16 biểu tượng chỉ bao phủ nhóm trong ảnh mẫu. Chưa thay toàn bộ 32 biểu tượng của trò chơi.

Đã kiểm tra kích thước, vùng trong suốt, điểm dưới ở ngưỡng alpha trên 125 và tính khác biệt của 48 PNG xuất riêng. Trước khi bổ sung học viện, đã thử trang xem qua HTTP cục bộ trên Chromium với 3 cảnh, 8 dáng, lật hướng, các lớp nền và khổ rộng 375 px. Nếu trình duyệt chặn mở tệp trực tiếp, dùng máy chủ tĩnh trong thư mục này.
