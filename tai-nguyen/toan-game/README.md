# Hình thử toàn game · mẫu 2

Codex, 25/12/2026. Dùng nội bộ, chưa duyệt phát hành. Mã SHA-256 trong danh mục kho. Ảnh mới tạo bằng ImageGen hoặc mã vẽ trong thư mục này. Chạy các tệp cjs từ đây với Node 24 và @napi-rs/canvas. Tên khung đọc theo hàng từ trái sang phải. Không đổi luật, chưa gắn vào cảnh.

## 01 · Người chơi

![Nữ](nguoi-choi/nu.png)

[Thứ tự động tác và tọa độ](nguoi-choi/neo.json). Bảng nữ ImageGen 4 × 4, ô 384 × 320, neo chân (192,304). Nam dùng lại [16 ảnh rời](../nhan-vat/hoc-vien/) theo tên trong pose. Chồng đúng ô trong [băng nam](nguoi-choi/bang-nam.png) hoặc [băng nữ](nguoi-choi/bang-nu.png) sau tốt nghiệp. Giữ trán trần ở học viện.

[Phụ kiện](nguoi-choi/phu-kien.png) gồm 5 ô 32 × 32 theo layers. Mỗi dòng toa gồm x, y trán, góc theo độ, rồi 4 cặp tọa độ vai, cổ tay, đai, ống giày. Nhân tọa độ và kích thước phụ kiện với 4 khi ghép ở độ phân giải gốc. Dùng huy hiệu thay giáp vai. [Nguồn](nguoi-choi/ghep.cjs). Đây là lớp phủ bổ sung. 20 mảnh thay thân trong nhóm 07 cũ vẫn cần khớp từng tư thế.
