# Sân học viện B18 · Mẫu duy nhất đã duyệt

![Sân học viện B18 · Mẫu duy nhất đã duyệt](anh-mau/san-nam-nguoi-b18.png)

[Xem bố trí và cách điều khiển](DIEU-KHIEN-B18.md)

25/12/2026 · Dùng B18 gốc đã duyệt, tăng nét nhẹ trên kênh độ sáng bằng ImageMagick. Giữ kích thước 1670 × 942 và bố cục. Không dùng bản vẽ lại ở 168f56f. Ảnh dùng làm mẫu nội bộ, chưa xác minh quyền phát hành.

- B18 gốc từ ImageGen, SHA-256 `3a533cfea9bff4164868be10f3eb6e6facb7bf550e61aae955eb4c54cfc16918`.
- Bộ lọc áp dụng một lần trên ảnh gốc với `-colorspace YCbCr -channel R -unsharp 0x0.8+0.42+0.012 +channel -colorspace sRGB -depth 8`.
- PNG hiện hành, SHA-256 `e7d688aa20f47e9ddbdc1ab2d7915932100ed6cddf0515d5a8ec39ad116dda94`.

Các ảnh sân cũ có thể khôi phục từ commit `2acf941`. Tệp man-hinh-2.png chỉ còn phục vụ công cụ dựng tài nguyên cũ.
