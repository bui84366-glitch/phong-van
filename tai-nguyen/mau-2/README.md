# Tài nguyên Phong Vân theo mẫu 2

![Hạ Phong](dung.png) ![Bạch Mộc](thay.png) ![Mộc nhân](moc.png) ![Đấm](dam.png) ![Đá](da.png)

Bản 0.42.7 ngày 25/12/2026. Ba dáng đứng lấy từ [ảnh mẫu của chủ dự án](https://github.com/bui84366-glitch/phong-van/blob/cebaf96/game/anh-mau/man-hinh-2.png). [Chín tư thế](dong-tac.png) do ImageGen dựng theo ảnh ấy. Dùng trong sân thử nội bộ. Chưa duyệt quyền phát hành. SHA-256 theo [danh mục](../../kiem-thu/danh-muc.sha256).

Giữ ba tệp dáng đứng đã tách sẵn. Để tạo lại chín tư thế động, chạy `node tai-nguyen/mau-2/khung.cjs` ở gốc kho với @napi-rs/canvas. Mỗi ô 160 × 144, neo chân (80,136), nhìn phải. [Ảnh trong sân web](https://github.com/bui84366-glitch/phong-van/blob/cebaf96/game/san-thu/xem.png). Đã có [sáu dáng bổ sung](ha-phong/muc.json) để thay các dáng tạm khi tích hợp. Mảnh đỏ trên trán theo mẫu minh họa, cần tách ra khi ghép trang bị theo tiến độ học viện.

## Sàng lọc toàn kho tại 35f6c7e

Đã đọc được 1.022 ảnh PNG, JPG và WebP, so theo bảng thu nhỏ. Ảnh ghép nhiều ô vẫn cần duyệt từng động tác. Khi chọn ưu tiên khuôn mặt và tỉ lệ trong cảnh, sau đó đến màu, đường viền và độ rõ ở cỡ chơi.

| Nhóm | Dùng cho sân | Để riêng |
|---|---|---|
| Người và mộc nhân | Ba dáng từ mẫu và các khung trên | Bộ học viên cũ, thầy 04-017, nhân vật tóc đen và các bản ghép thử có khuôn mặt khác |
| Nền | [Ba nền đã tách](../../bo-tai-nguyen/hinh/scenes/) có đường ngang thoáng | Ảnh đã có sẵn chữ, nhân vật, nút và bản ghép nhiều cảnh |
| Đối thủ | Lợn rừng và Hắc Vân bộ 05 dùng thử với Godot | [Bảng toàn game](../toan-game/) có nhiều dáng cùng hình thân, cần làm rõ từng loài trước khi đưa vào cảnh |
| Nút và thuật | [Nút chạm](../san-tap/png/) và [ô thuật](../toan-game/bieu-tuong/) | Hình phóng to từ ô 32 và các bản nút cùng chức năng khác phong cách |
| Hiệu ứng | [Bộ 128 thuật](../hieu-ung/) tra theo mã | Các khung rời trong bộ cũ cần so chuyển động, không chọn bằng kích thước tệp |

## Bộ bàn giao riêng cho Claude

Từ 0.42.8 chỉ bổ sung tài nguyên. Mỗi bảng do ImageGen tạo cho Phong Vân ngày 25/12/2026, dùng thử nội bộ, chưa duyệt phát hành. Mã SHA-256 trong danh mục kho. Đọc từ trái sang phải rồi xuống hàng. Neo tính trong từng ô, tỉ lệ gợi ý trên màn 1366 × 768. Giữ ba tệp dáng đứng đã tách sẵn. Để tạo lại chín tư thế động, chạy `node tai-nguyen/mau-2/kiem.cjs` với pngjs để kiểm trùng tệp PNG, trùng nội dung giữa các ô mới, độ phủ và mép. Dáng gần giống cần so thêm bằng mắt.

## 0.42.8 · Sáu tư thế thầy Bạch Mộc theo mẫu áo xanh ngọc

[Bảng PNG](bach-moc/bang.png) · [Tọa độ và thứ tự](bach-moc/muc.json). Gậy xoắn cùng phía trong cả sáu dáng. Dùng bảng này thay các tư thế tương ứng trong nhóm 04 khi thử mẫu 2. Trao cuộn giấy khác với trao băng tốt nghiệp.

## 0.42.9 · Bổ sung dáng di chuyển và đánh cho tám thú triệu hồi

[Bảng PNG](trieu-hoi/bang.png) · [Tọa độ và thứ tự](trieu-hoi/muc.json). Đủ tám mã THU trong game/luat/thu.js. Giữ [dáng chờ đã có](../san-tap/thu/thu.png). Dùng hai hàng trên khi di chuyển, hai hàng dưới khi đánh. Đã bổ sung hai dáng ở 0.42.10.

## 0.42.10 · Dáng phòng thủ và trúng đòn cho tám thú

[Bảng PNG](bao-ve/bang.png) · [Tọa độ và thứ tự](bao-ve/muc.json). Hai hàng trên đỡ đòn, hai hàng dưới trúng đòn, cùng thứ tự với bảng di chuyển. Khiên xanh đã vẽ trên ô đỡ, tránh chồng thêm hiệu ứng khiên.

## 0.42.11 · Biểu tượng học viện và chặng P01 đến P19

[Bảng PNG](hanh-trinh-a/bang.png) · [Tọa độ và thứ tự](hanh-trinh-a/muc.json). Hai mươi biểu tượng dùng trong sổ hành trình, neo tâm. HV là học viện, P01 là nhiệm vụ đầu tiên. Tách biểu tượng khỏi tranh nền và hiệu ứng chiến đấu.

## 0.42.12 · Hoàn tất biểu tượng hành trình P20 đến P38 và bìa sổ

[Bảng PNG](hanh-trinh-b/bang.png) · [Tọa độ và thứ tự](hanh-trinh-b/muc.json). Đủ 38 biểu tượng theo thứ tự truyện, thêm HV và bìa sổ. Hai bảng cùng cỡ ô 320 × 320. Biểu tượng sổ hành trình chưa thay cho phông cảnh từng chặng.

## 0.42.13 · Bảng ấn 64 × 64 theo 14 mã luật

[Bảng PNG](an/bang.png) · [Tọa độ và thứ tự](an/muc.json). Mười hai ấn đầu dùng linh vật gợi nhớ, Mão dùng thỏ. Hai ấn đặc biệt dùng tay, hai ô cuối là nắm và mở bàn tay. Các đầu linh vật chỉ là ký hiệu nhận biết, cần hình ngón tay riêng cho bài dạy kết ấn.

## 0.42.14 · Bổ sung sáu dáng còn thiếu của Hạ Phong

[Bảng PNG](ha-phong/bang.png) · [Tọa độ và thứ tự](ha-phong/muc.json). Né, ngồi thiền, viết bài, cúi chào, mừng và kiệt sức. Cộng với mười tư thế sẵn có thành 16 dáng. Dùng neo chân từng ô, kiểm khi chuyển dáng.

## Danh mục bàn giao 0.42.15

[Tra 1.489 mục trong 126 tệp](tra-cuu.json). Mỗi khóa chỉ một hình hoặc một vùng ảnh. Đường dẫn tính từ gốc kho. `cat` là x, y, rộng, cao theo pixel, null dùng cả tệp. `neo` tính từ góc trái trên của ô sau cắt. `tiLe` là gợi ý ban đầu. `thu` dùng thử, `nhap` chỉ so chuyển động và bố cục. Chưa có nhóm nào được duyệt phát hành.

| Nhóm | Số ô | Phạm vi |
|---|---:|---|
| ha-phong, bach-moc | 23 | 16 dáng học viên và 7 dáng thầy. Dùng dáng mẫu khi đứng. |
| thu | 40 | 8 loài, mỗi loài đứng, di chuyển, đánh, đỡ, trúng đòn |
| chang, an, thuat | 184 | 38 chặng, học viện, sổ, 14 ấn, 2 dấu tay, 128 thuật |
| toc, dan | 346 | 18 huy hiệu và 82 nhân vật khác, mỗi người 4 dáng thử |
| quai, trum | 872 | 132 quái và 43 trùm. Mộc nhân đứng theo mẫu, ba dáng khác vẫn là bản cũ. |
| dao-cu, canh | 24 | 16 đạo cụ và 8 cảnh tham khảo từ bộ gốc 05, 01 và 02 |

Tra hiệu ứng và âm thanh cùng mã trong [bảng hình](../hieu-ung/thuat.json) và [bảng tiếng](../am-thanh/thuat.json). Các cập nhật sau mốc này được liệt kê bên dưới. Không dùng biểu tượng chặng thay phông chơi. Cần duyệt lại nét vẽ của nhóm nháp, chuyển động giữa khung, điểm chân và tỉ lệ khi ghép từng cảnh.

## 0.42.16 · Ba kiểu tóc mỗi giới và 16 tư thế học viên nữ

[Đầu và tóc](toc/bang.png) · [Neo cổ](toc/muc.json) · [Bảng nữ đã có](../toan-game/nguoi-choi/nu.png). Tra kieu-toc theo hàng nam rồi nữ. Tra hoc-vien-nu cho 16 dáng gốc, neo chân (192,304). Bảng đầu gồm cả mặt để chọn nhân vật, giữ trán trần.

Chỉ ghép đầu với thân đã tách. Tránh đè lên đầu vẽ liền của bảng nữ.

## 0.42.17 · Ba bộ trang phục ghép được với sáu mẫu đầu

[Bảng thân](than/bang.png) · [Điểm chân và cổ](than/muc.json) · [18 cách phối](than/so-dang.png). Học viện, Thanh Trúc và Xích Giáp có thân riêng cho nam và nữ. Hai tên sau là tên tạm cho bộ hình. Vẽ thân theo điểm chân neo và tỉ lệ 0,18. Đặt neo của đầu vào điểm co của thân với tỉ lệ đầu 0,16.

Dành cho dáng đứng. Các tư thế khác vẫn dùng hình liền thân.

## Phông nhiệm vụ

Trong tra-cuu.json, duong là hai mép trên và dưới của lối đi, chan là tung độ đặt chân đo từ đỉnh ảnh. Nhân các số với cùng hệ số thu phóng ảnh. Khi đổi khung nhìn, cộng thêm độ lệch đỉnh ảnh sau khi căn. Phông tĩnh chưa có va chạm, điểm xuất hiện hay lớp chuyển động riêng. Tạo bằng ImageGen dựa trên [cảnh gốc](../anh-phong-van-25-12/01-003-Lang-canh-suong.jpg) và tuyến nhiệm vụ trong [luật làng](../../game/luat/lang.js).

## 0.42.18 · Bến dựng cầu trong sương

[Xem phông](ban-do/cau-suong.png). Phông bến gỗ có cần cẩu và cầu đá đang xây cho nhiệm vụ hộ tống.

Khi ghép cảnh, dùng đường chân y = 604 px trên ảnh gốc.

## 0.42.19 · Hẻm bão cát lúc chiều tà

[Xem phông](ban-do/hem-bao-cat.png). Nền thử thách giữ nước ở Làng Cát. Chừa đường giữa mái bạt và cổng đá.

Khi ghép cảnh, dùng đường chân y = 643 px trên ảnh gốc.

## 0.43.87 · Thung lũng Sấm

[Phông thử](ban-do/thung-lung-sam.png) · ImageGen, 26/12/2026. Tháp trên biển mây, trống báo động và cờ chỉ gió ở hai mép. Đường chân y = 692 px. Giữ nguyên sân B18 và 117 mẫu. Đã so năm dáng đứng ở cỡ 640 × 360. Chưa duyệt phát hành.

Đối chiếu danh mục [Shippuden 143](https://naruto-official.com/en/anime/naruto2/list/01_587), mốc tham khảo vùng chiến đấu. Chưa xem trực tiếp cảnh phim. Địa hình và cách đặt đạo cụ do Phong Vân thiết kế theo luật làng.

## 0.43.88 · Lò gốm trong lòng núi

[Phông thử](ban-do/lo-gom.png) · ImageGen, 26/12/2026. Lò đất và tinh thể đánh dấu hai đầu đường tìm cuộn thuật. Đường chân y = 636 px. Giữ nguyên sân B18 và 117 mẫu. Đã so năm dáng đứng ở cỡ 640 × 360. Chưa duyệt phát hành.

Đối chiếu danh mục [Shippuden 255](https://naruto-official.com/en/anime/naruto2/list/01_699), mốc tham khảo chủ đề nghệ nhân. Chưa xem trực tiếp cảnh phim. Địa hình và cách đặt đạo cụ do Phong Vân thiết kế theo luật làng.

## 0.43.89 · Bãi luyện chuông ven suối

[Phông thử](ban-do/bai-chuong.png) · ImageGen, 26/12/2026. Hai chuông trang trí trên cây và giá tập ngoài lối đi. Đường chân y = 683 px. Giữ nguyên sân B18 và 117 mẫu. Đã so năm dáng đứng ở cỡ 640 × 360. Chưa duyệt phát hành.

Đối chiếu danh mục [Naruto 5](https://naruto-official.com/en/anime/naruto1/list/01_229), bài thử phối hợp. Chưa xem trực tiếp cảnh phim. Địa hình và cách đặt đạo cụ do Phong Vân thiết kế theo luật làng.
