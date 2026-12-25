# Hạ Phong và thầy Bạch Mộc

![Hạ Phong](dung.png) ![Bạch Mộc](thay.png) ![Mộc nhân](moc.png) ![Đấm](dam.png) ![Đá](da.png)

Bản 0.42.7 ngày 25/12/2026. Ba dáng đứng lấy từ [ảnh mẫu của chủ dự án](../../game/anh-mau/man-hinh-2.png). [Chín tư thế](dong-tac.png) do ImageGen dựng theo ảnh ấy. Dùng trong sân thử nội bộ. Chưa duyệt quyền phát hành. SHA-256 theo [danh mục](../../kiem-thu/danh-muc.sha256).

Chạy `node tai-nguyen/mau-2/khung.cjs` ở gốc kho với @napi-rs/canvas. Mỗi ô 160 × 144, neo chân (80,136), nhìn phải. [Ảnh trong sân web](../../game/san-thu/xem.png). Tư thế né tạm dùng bước chạy, kiệt sức dùng trúng đòn. Mảnh đỏ trên trán theo mẫu minh họa, cần tách ra khi ghép trang bị theo tiến độ học viện.

## Sàng lọc toàn kho tại 35f6c7e

Đã đọc được 1.022 ảnh PNG, JPG và WebP, so theo bảng thu nhỏ. Ảnh ghép nhiều ô vẫn cần duyệt từng động tác. Khi chọn ưu tiên khuôn mặt và tỉ lệ trong cảnh, sau đó đến màu, đường viền và độ rõ ở cỡ chơi.

| Nhóm | Dùng cho sân | Để riêng |
|---|---|---|
| Người và mộc nhân | Ba dáng từ mẫu và các khung trên | Bộ học viên cũ, thầy 04-017, nhân vật tóc đen và các bản ghép thử có khuôn mặt khác |
| Nền | [Ba nền đã tách](../../bo-tai-nguyen/hinh/scenes/) có đường ngang thoáng | Ảnh đã có sẵn chữ, nhân vật, nút và bản ghép nhiều cảnh |
| Đối thủ | Lợn rừng và Hắc Vân bộ 05 dùng thử với Godot | [Bảng toàn game](../toan-game/) có nhiều dáng cùng hình thân, cần làm rõ từng loài trước khi đưa vào cảnh |
| Nút và thuật | [Nút chạm](../san-tap/png/) và [ô thuật](../toan-game/bieu-tuong/) | Hình phóng to từ ô 32 và các bản nút cùng chức năng khác phong cách |
| Hiệu ứng | [Bộ 128 thuật](../hieu-ung/) tra theo mã | Các khung rời trong bộ cũ cần so chuyển động, không chọn bằng kích thước tệp |
