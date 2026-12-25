# Hình thử toàn game · mẫu 2

Codex, 25/12/2026. Dùng nội bộ, chưa duyệt phát hành. Mã SHA-256 trong danh mục kho. Ảnh mới tạo bằng ImageGen hoặc mã vẽ trong thư mục này. Chạy các tệp cjs từ đây với Node 24 và @napi-rs/canvas. Tên khung đọc theo hàng từ trái sang phải. Không đổi luật, chưa gắn vào cảnh.

## 01 · Người chơi

![Nữ](nguoi-choi/nu.png)

[Thứ tự động tác và tọa độ](nguoi-choi/neo.json). Bảng nữ ImageGen 4 × 4, ô 384 × 320, neo chân (192,304). Nam dùng lại [16 ảnh rời](../nhan-vat/hoc-vien/) theo tên trong pose. Chồng đúng ô trong [băng nam](nguoi-choi/bang-nam.png) hoặc [băng nữ](nguoi-choi/bang-nu.png) sau tốt nghiệp. Giữ trán trần ở học viện.

[Phụ kiện](nguoi-choi/phu-kien.png) gồm 5 ô 32 × 32 theo layers. Mỗi dòng toa gồm x, y trán, góc theo độ, rồi 4 cặp tọa độ vai, cổ tay, đai, ống giày. Nhân tọa độ và kích thước phụ kiện với 4 khi ghép ở độ phân giải gốc. Dùng huy hiệu thay giáp vai. [Nguồn](nguoi-choi/ghep.cjs). Đây là lớp phủ bổ sung. 20 mảnh thay thân trong nhóm 07 cũ vẫn cần khớp từng tư thế.

## 02 · Đối thủ

[Tra hàng và cột](doi-thu/muc.json) theo mã [luật](../../game/luat/quai.js). Mỗi khóa là tên bảng PNG trong doi-thu. Mỗi hàng một mã ids, mỗi cột một tư thế poses, ô 112 × 112, neo (56,100). Cỡ nhỏ để thử màn ngang. Không phải khung nguồn 384 × 320. [Quái P01](doi-thu/quai-P01.png) · [Trùm P01](doi-thu/trum-P01.png).

126 quái × 4 tư thế, 42 trùm × 8 tư thế. HV dùng lại [sáu bộ cũ](../san-tap/hoc-vien/) và 05-001 đến 008 của [Hắc Vân](../anh-phong-van-25-12/). Hình dựng theo nhóm cơ thể để thử đủ mã, chưa thể hiện hết đặc điểm của từng đòn hay các thân phụ của trùm. Nguồn doi-thu/tao.cjs. Kiểm bằng node kiem.cjs với pngjs.

Bảng nữ mốc 0.42.1 đã được đóng gói lại ở 0.42.2 để loại nền trắng khi ghép ô. Dùng bản hiện tại.

## 03 · Nhân vật và gia tộc

[Danh mục theo mã](dan/muc.json). 82 nhân vật × 4 dáng, mỗi hàng một người, các cột đứng, hai bước, chào. Ô 96 × 96 neo (48,88). Bạch Mộc dùng 04-017 đến 024 cũ. Các tên mô tả như ban-la trong bộ 04 chưa có đối chiếu chắc chắn với tên riêng. [Nhóm nghề](dan/nghe.png) · [Thầy cô](dan/thay.png).

[18 huy hiệu](dan/huy-hieu.png) và [18 mảnh nhận diện](dan/dau-toc.png) cùng thứ tự huyHieu, 6 cột × 3 hàng, ô 64 × 64. [Vị trí gợi ý](dan/neo.json) cần chỉnh theo gương mặt và trang bị. Mảnh lưng vẽ trước thân. Mỗi gia tộc mới có dấu chính, chưa đủ mọi đặc điểm phụ. Nguồn dan/tao.cjs.

## 04 · Ô thuật

[128 ô thử](bieu-tuong/thuat.png) · [Tra theo mã thuật](bieu-tuong/muc.json). Mỗi ô 64 × 64 tính từ góc trên trái (x, y). Chạy `node bieu-tuong/tao.cjs` rồi `node kiem.cjs`. Sáu hình dùng biểu tượng trong [bộ có sẵn](../../bo-tai-nguyen/hinh/icons/). Các ô còn lại lấy khung rõ từ [hiệu ứng riêng](../hieu-ung/thuat.json). Các nét mảnh cần duyệt ở cỡ chạm thật. Giữ riêng ô đang chọn và số hồi chiêu để vẽ lúc chạy.
