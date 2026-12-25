# Hình lớp học và biểu tượng

Dùng [sân B18](../../game/anh-mau/san-nam-nguoi-b18.png) làm mẫu giao diện duy nhất.

## Bốn chuẩn hình ảnh

Đây là [bản dựng lại](../../tai-lieu/anh-dung-lai/README.md). Vẫn thiếu bốn tệp gốc để kiểm từng điểm ảnh. Nếu khác nhau, ưu tiên [mô tả của chủ dự án](../../input/anh-mau/README.md).

| 01 · Làng ban ngày | 02 · Rừng trúc và đêm trăng |
|---|---|
| <img src="../../tai-lieu/anh-dung-lai/lang.png" width="320" alt="Làng bên thác"> | <img src="../../tai-lieu/anh-dung-lai/rung-dem.png" width="320" alt="Hai bối cảnh riêng"> |
| Sân học viện giữ chiều sâu, hoa và lối đi. Quán và cổng thuộc cảnh làng. | Giữ hai bảng màu và hai khung cảnh riêng cho bản đồ ngoài làng. Chưa thử trong cảnh học viện. |
| **03 · Nhân vật** | **04 · Biểu tượng** |
| <img src="../../tai-lieu/anh-dung-lai/nhan-vat.png" width="320" alt="Nhân vật chibi"> | <img src="../../tai-lieu/anh-dung-lai/bieu-tuong.png" width="320" alt="Biểu tượng trên nền sẫm"> |
| Giữ hình dáng và nhận diện khi thu nhỏ. Tách trang phục học viên và Hạ nhẫn. | Mỗi ô cần có hình dễ nhìn trên nền sẫm. Hai ô sửa riêng bên dưới. |

## Lớp học

| [Bản trước](../canh/phong-hoc.png) | [Bản sửa](phong-hoc.png) |
|---|---|
| ![Sàn đá rêu](../canh/phong-hoc.png) | ![Sàn và dầm gỗ](phong-hoc.png) |

Bỏ đá và rêu trong lớp. Giữ cửa nhìn ra thác, tán anh đào, nét mái và đèn. Ván sáng làm đường đi, phần dưới dùng dầm gỗ sẫm để tách nền. Bản mới 1672 × 941, khác chiều rộng cũ một điểm ảnh. Kiểm lại vị trí chân và va chạm trước khi dùng.

## Hai ô cần thay trong bảng biểu tượng học viện

![Trái là giấy ướt, phải là ba học viên](giay-thuy-va-nhom-tap.png)

| Vị trí trong [bảng cũ](../bang-goc/bieu-tuong-hoc-vien.png) | Hình thử mới | Phần cần kiểm khi dùng |
|---|---|---|
| Hàng 2 cột 2 | Giấy Thủy vẫn có màu giấy, vết ngấm nâu sẫm và giọt nước xanh. | Ở 32 điểm ảnh còn nhận ra giấy ướt, không đọc thành băng. |
| Hàng 4 cột 2 | Ba học viên không có băng trán, tóc buộc cao, khăn đỏ ở cổ. | Nhìn rõ ba gương mặt. Đây là nhóm tập chứ chưa lập tổ Hạ nhẫn. |

Ảnh PNG trong suốt 1774 × 887. Hai ô vuông 887 × 887, góc trái trên lần lượt tại (0,0) và (887,0). Khe giữa 16 cột có alpha tối đa 1/255. Dùng vùng ảnh độc lập, giữ 14 ô còn lại của bảng cũ. Đã xem trên nền xanh đen và vàng nhạt. Ở 24 điểm ảnh, nhóm tập khó phân biệt. Ở 32, thấy giọt nước và cụm người. Cỡ 48 và 64 thấy rõ ba gương mặt hơn. Đề xuất thử cỡ 48 trước, so hai biểu tượng với B18 và kiểm trên máy thật.

## Nhận diện tệp

- `phong-hoc.png` · SHA-256 `96537b989af9ec60edfabd9ecd72445f3f8c435af90dde289ef12f71b39d0fee`
- `giay-thuy-va-nhom-tap.png` · SHA-256 `a322641acd53ed08b74c2e2e7646aad02f17feeb8d3b325a731e50e1c42ef1b8`
