# Phong Vân · Bộ sân tập

![Nút và thanh trạng thái](giao-dien.png)

## Giao diện · 0.41.2

Bản thử độc lập cho sân học viện màn ngang. [Danh sách ảnh](giao-dien.json) tra theo mã, đường dẫn tính từ thư mục này. [PNG rời](png/) có nền trong suốt, không kèm chữ, phím tắt hoặc số cố định. Tên và các giá trị trên tờ xem nhanh là ví dụ.

- Sáu nút tròn và tám ô vuông. Mỗi nút có ba ảnh 100 × 100. Gán `thuong`, `nhan`, `cho` lần lượt vào `texture_normal`, `texture_pressed`, `texture_disabled` của TextureButton. Bật ignore_texture_size và giữ tỉ lệ. Cỡ thử 50 × 50, riêng Đánh có thể tăng lên 80. Đồng hồ trên nút chờ chỉ là ký hiệu. Thời gian còn lại lấy từ trận.
- Bố trí mẫu gồm cần bên trái, năm ô thuật giữa đáy và nhóm hành động bên phải. Các ô là lựa chọn để lắp thử. Không tự mở thuật, không đổi phím. Phân Thân Bóng dành cho P05. Hợp kích thay hình nút gọi bóng khi luật cho phép. Đổi chỗ chỉ dùng khi né đủ điều kiện.
- Đặt `ten` trước hai `mang`. Dùng `mau` và `chakra` làm phần đầy của TextureProgressBar, lùi 9 px từ mép trái và trên ở độ phân giải gốc. Với `dich` và `mau-dich` lùi 3 px. Chữ tên, nhiệm vụ và số cơm nắm là các nhãn riêng. Ảnh xuất ở tỉ lệ 2 lần cỡ thử.
- Dấu xanh `minh` chỉ người điều khiển thấy trên đầu nhân vật thật. Không gắn lên bản sao, không gửi vị trí dấu này cho đối thủ. Tam giác vàng `muc-tieu` chỉ đối tượng được chọn. Hai dấu neo giữa cạnh dưới, tách khỏi thanh máu.

## Nguồn và kiểm tra

Codex vẽ mới bằng hình học ngày 25/12/2026 theo mẫu 2 và quyết định PT-01, PT-02 trong kho. Không trích ảnh từ mẫu. Tài nguyên thử trong dự án, chưa duyệt phát hành, chưa gắn vào trận. Mã SHA-256 từng tệp nằm trong `kiem-thu/danh-muc.sha256` của kho.

Chạy `python ve.py` để dựng lại từ nguồn trong thư mục này với Python 3, Pillow, Playwright, Chromium và phông DejaVu Sans Bold. Chạy `python kiem.py` với Pillow để kiểm ảnh. Dùng Python ở chế độ thường, không tắt assert.
