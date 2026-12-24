# Phong Vân · Bảng ảnh cho game

## Mốc 04 · Kiểm tra ảnh trước khi ghép

Bộ thử dùng PNG RGBA kèm JSON. Mỗi bảng có cạnh tối đa 2048 px. Giữ nguyên bốn cảnh ở thư mục hinh/scenes để tránh phải tải tất cả khi chỉ cần một cảnh. Tên công cụ “atrast ultra” chưa xác minh được. Bản này dùng cách đóng gói atlas phổ biến.

- core/actors gồm 16 hình gốc, mốc chân (192, 304) trong ô 384 × 320. Không đổi tên nhân vật theo chỉ số. Ảnh mèo không thay nhân vật Rin.
- core/effects gồm 22 chuỗi 12 khung, có animations và timing. Giữ nguyên điểm neo từ bản 03. clone là ảo ảnh học viện, shadow là hiệu ứng phân thân của bản cũ.
- src/art giữ nguyên hai bảng mới do ChatGPT dựng dựa trên hình của dự án, gồm các tư thế học viên và biểu tượng. src/controls chứa 10 nét vẽ SVG điều khiển của đợt này.

Dùng frame để lấy vùng PNG chưa xoay. Vẽ nó tại tọa độ đích cộng với (spriteSourceSize.x − anchorPx[0], spriteSourceSize.y − anchorPx[1]) nhân cùng tỷ lệ. pivot là điểm neo chia theo kích thước trước khi cắt. Khi quay trái, phản chiếu quanh tọa độ đích. Cách này giữ bàn chân tại cùng mốc, kể cả khi hai khung rộng khác nhau.

Mỗi khung dành biên 4 px mỗi bên, trong đó 2 px sát hình lặp màu biên để hạn chế lem khi lọc tuyến tính. Ưu tiên lấy mẫu điểm gần nhất khi phóng lớn. Nên tắt mipmap nếu thu nhỏ sâu và chưa thử trên thiết bị đích.

Mốc 04 tạo ngày 24/12/2026 theo máy làm việc, từ bộ hình và hiệu ứng ở a1ba294. Chưa xác nhận quyền phát hành chung. Chưa đổi tệp bản chơi đơn. Mã SHA-256 được lưu cùng bàn giao. Dùng Node.js 24 và pngjs 7.0.0 khi cần xuất lại bằng src/pack.cjs. Chạy node src/checkpack.cjs core từ thư mục atlas để thử đối chiếu.

## Mốc 05 · Học viên và giao diện

- core/trainee gồm 16 tư thế ô 384 × 320. Neo (192, 304), hướng phải. Có 6 chuỗi mẫu đứng thở, chạy, nhảy, phòng thủ, đấm đá và né. timingMs cho thời gian giữ từng khung. Chuyển động trên sân do trình xem điều khiển. Các dáng tĩnh chưa thay thế hoạt ảnh của bản chơi đơn.
- core/icons và core/icons32 có 38 tên ở hai cỡ 256 px và 32 px. 32 tên khớp tên icon chính của bản cũ, 6 tên bổ sung trong catalog.json. Bản nhỏ chừa ít nhất 2 px mỗi bên để không lẹm viền. Ảnh riêng trong loose. Hình ngôi sao vàng là reward, phi tiêu là star.
- core/catalog.json dùng để đối chiếu 11 kỹ năng. Đọc tên âm thanh trong hieu-ung/wav của gói. Kỹ năng không có âm riêng ghi null. Không suy ra cấp bậc từ dải vải đỏ của học viên.
- src/export.cjs dùng sharp 0.35.5 và pngjs 7.0.0 để xuất ảnh từ hai bảng nguồn, hình của mốc 01 và SVG gốc. Giữ cả PNG lớn và nhỏ để chọn theo mật độ điểm ảnh. Đối chiếu bằng node src/checkpack.cjs core. Cần cấu trúc nguồn đầy đủ khi chạy kiểm thử.
