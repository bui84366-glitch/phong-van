# Phong Vân · Bốn bản đối chiếu hình ảnh

**Bộ tham khảo ưu tiên cho phong cách.** Chọn bốn ảnh này vì chúng cùng dùng nét viền đậm, điểm nhấn đỏ và thể hiện đủ nhân vật, địa điểm, vật phẩm theo [mẫu chủ dự án](../../input/anh-mau/README.md). Khi đối chiếu, dùng tên nhóm thay cho thứ tự ảnh trong chat.

| Cần xem | Bản dựng | Tệp chỉ dùng để kiểm lại bản chơi đơn |
|---|---|---|
| Hình dáng và động tác | [Nhân vật](nhan-vat.png) · khăn đỏ, tóc buộc cao, tám tư thế | [hero.png](../../ban-thu/assets/hero.png) có nền trong suốt, bố cục ba hàng |
| Màu sắc và đường đi | [Làng](lang.png) · hoa anh đào, quán bên trái, cổng bên phải | [village.png](../../ban-thu/assets/village.png) có tán cây xanh |
| Phân lớp cảnh | [Rừng và đền đêm](rung-dem.png) · cầu đỏ, tượng cáo, trăng và cổng | [land.png](../../ban-thu/assets/land.png) và [moon.png](../../ban-thu/assets/moon.png) chia cảnh theo cách khác |
| Hình vật phẩm và kỹ năng | [16 biểu tượng](bieu-tuong.png) | [32 biểu tượng của bản cũ](../../ban-thu/icons.js) tạo bằng mã |

Ngày 23/12/2026, chủ dự án gửi lại bốn mẫu qua trò chuyện. Các ảnh PNG dưới đây do AI dựng lại theo mẫu, xếp theo thứ tự gửi. Ở 0.27 đã [tìm lại hai bản thử AI cũ](../../tai-nguyen/DOI-CHIEU.md) và giữ riêng cả hai nhóm. Tổng cộng có bốn tệp mới. Chưa xác minh chúng giống từng điểm ảnh với bất kỳ tệp nào trên máy cũ.

Giữ mẫu người dùng làm chuẩn nếu có khác biệt. Chưa tích hợp ảnh vào [bản chơi đơn](../../ban-thu/) hay xác nhận quyền phát hành. Các hình minh họa không tự bổ sung tính năng vào [hồ sơ yêu cầu](../YEU-CAU.md).

## 1. Nhân vật · 1254 × 1254

![Tám tư thế của học viên, người trong làng và các đối tượng minh họa](nhan-vat.png)

- Hai hàng trên có tám tư thế. Giữ tóc chàm buộc cao, khăn đỏ và trang phục xanh sẫm khi đổi hướng hay thực hiện động tác.
- Hàng ba gồm thầy, người bán hàng, mèo và mộc nhân. Hàng cuối gồm cáo, đối thủ trùm mũ, võ sĩ đeo mặt nạ và sinh vật bay.
- Bảng mới có nền trắng, bốn hàng. Tệp [hero.png](../../ban-thu/assets/hero.png) đang dùng có nền trong suốt và ba hàng. Không thay trực tiếp. Trước khi làm hoạt ảnh cần tách nền, xác định vùng từng dáng và điểm đặt chân. Chia đều ảnh thành 16 ô có thể cắt mất mũi kiếm.

**Chi tiết cần phân biệt** — Dải vải đỏ có họa tiết trên trán trong hình là dấu hiệu tạo hình. Theo quyết định 04, chỉ khi đỗ tốt nghiệp người chơi mới nhận băng trán Hạ nhẫn. Cần phân biệt hai vật này khi thiết kế trang phục theo cấp bậc.

## 2. Rừng trúc và cảnh đêm · 1254 × 1254

![Rừng trúc ban ngày và cổng đền dưới trăng](rung-dem.png)

Nửa trên có thác nước, cầu đỏ, tượng cáo và đường đất. Nửa dưới có trăng đỏ, cổng đền và đường đá. Khi dùng làm mẫu, xem riêng từng cảnh. Cầu và bậc thang nằm ở lớp xa. Chưa xác định chúng là lối đi.

## 3. Làng ban ngày · 1672 × 941

![Quán dưới hoa anh đào và cổng đỏ nhìn về thung lũng](lang.png)

So với [village.png](../../ban-thu/assets/village.png), bản thử nhấn vào hoa anh đào hồng và mái quán xanh sẫm. Đường ngang chạy liền từ trái sang phải. Nếu thiết kế lại màn hình, kiểm tra vị trí chân nhân vật và khoảng trống cho nút cảm ứng trước khi chọn tỉ lệ hiển thị.

## 4. Biểu tượng · 1254 × 1254

![Bảng 16 mẫu biểu tượng trên nền tối](bieu-tuong.png)

| Hàng | Từ trái sang phải |
|---|---|
| 1 | Chân dung, hành trang, bản đồ, cuộn nhiệm vụ |
| 2 | Kunai, hỏa cầu, phân thân, lướt nhanh |
| 3 | Bình hồi phục, cơm nắm, kiếm, shuriken |
| 4 | Tiền, cuộn bí thuật, áo giáp, cổng |

Đây là 16 mẫu trên nền tối. [Bộ 32 biểu tượng tạo bằng mã](../../ban-thu/icons.js) có phạm vi khác. Khi chuyển sang kích thước nút thật, kiểm tra riêng độ rõ của hai cuộn giấy và hình người trong hai kỹ năng.
