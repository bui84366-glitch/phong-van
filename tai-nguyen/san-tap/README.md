# Phong Vân · Bộ sân tập

[Tám thú triệu hồi](thu/README.md)

[Địch học viện và cách nhập Godot](hoc-vien/README.md)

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

## Phân thân · 0.41.3

![Bảy hiệu ứng chạy chậm](phan-than.gif)

Bản xem chạy chậm bốn lần, lấy mẫu 100 ms. [Bảng chỉ dẫn](phan-than/hieu-ung.json) chứa thời lượng thật và cách kích hoạt. [Nguồn dựng](phan_than.py) dùng chung công cụ với giao diện. Chạy `python phan_than.py` để xuất lại. Mỗi bảng là PNG 512 × 384, gồm 12 ô 128 × 128 từ trái qua phải, từ trên xuống. Điểm đặt ở giữa ô (64, 64). Hiệu ứng chỉ phát một lần.

| Hoạt ảnh | Điểm đặt | Khi nào dùng |
|---|---|---|
| [hien-ao](phan-than/hien-ao.png), [tan-ao](phan-than/tan-ao.png) | Giữa thân ảo ảnh | Khi gọi thành công và khi thu hồi hoặc hết hạn. Đòn xuyên qua không tạo va đập. |
| [hien-bong](phan-than/hien-bong.png), [tan-bong](phan-than/tan-bong.png) | Giữa thân bóng | Khi tạo và mất từng bóng. Khói tách ngang, không tô đổi màu bóng sau khi hiện. |
| [doi-cho](phan-than/doi-cho.png) | Hai vị trí trao đổi | Chỉ phát khi đổi chỗ thành công. Lật ngang ở đầu kia. Dấu cá nhân theo người thật ngay. |
| [lao](phan-than/lao.png) | Sau lưng người đang lao | Vẽ hướng phải, lật khi đi trái. Dừng nếu đã chạm hoặc hủy. Không tự phát cho người thật khi chỉ bấm gọi lần hai. |
| [cham-cuoi](phan-than/cham-cuoi.png) | Điểm tiếp xúc | Chỉ phát một lần khi xác nhận cú cuối trúng. Không vẽ khi hụt. |

Giữ thời điểm va chạm, xuất hiện và miễn đòn theo luật trận. Điều chỉnh tốc độ phát khói theo thời gian thật của từng bóng, không chờ hết hình mới cho di chuyển. Nếu đông, bỏ bớt vệt lao trước, giữ dấu mục tiêu, dấu cá nhân và báo nguy hiểm. Tránh phát trùng với hình gọi chung trong thư viện cũ.

### Dùng trong Godot 4.7.2

Chép nguyên thư mục [phan-than](phan-than/) vào dự án. Gán [phan-than.tres](phan-than/phan-than.tres) vào Sprite Frames của AnimatedSprite2D, bật Centered và chọn tên ở bảng trên. Ẩn hoặc giải phóng nút khi nhận animation_finished để không giữ khung cuối. Giữ các PNG cạnh tệp tres.

Để kiểm riêng, tạo một dự án Godot trống, chép cả thư mục san-tap vào cạnh project.godot. Từ gốc dự án trống chạy lần lượt hai lệnh sau và đọc cả nhật ký lỗi.

```sh
godot --headless --import
godot --headless -s res://san-tap/kiem_godot.gd
```

Bài kiểm đọc 54 ảnh giao diện, tên, số khung, thời lượng, chế độ lặp và vùng ảnh của bảy hoạt ảnh. Chưa kiểm va chạm, phím bấm hoặc hiệu năng sân thật.
