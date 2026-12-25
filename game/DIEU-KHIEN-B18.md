# Phong Vân · Điều khiển điện thoại B18

**[Cách đánh riêng của 10 nhân vật và kế hoạch thử 5 người trên sân B18](CHIEN-DAU-TUNG-NHAN-VAT.md)** · Đã duyệt thiết kế ngày 25/12/2026. Chưa triển khai trong game.

[Bốn thẻ, luồng chơi và chức năng cần thêm](GIAO-DIEN-CHUC-NANG.md) · Mẫu chốt tại `4eef5d5`, năm nhân vật bằng 105% kích thước gốc.

**25/12/2026 · Đã duyệt B18 làm mẫu duy nhất cho sân học viện.** Bản Godot chưa tích hợp giao diện này. Giá trị 3s và số cơm 3 là ví dụ, khi chạy lấy dữ liệu trận.

![Sân học viện B18 · Mẫu duy nhất đã duyệt](anh-mau/san-nam-nguoi-b18.png)

## Bố trí thử trên màn hình ngang

Đo tâm gần đúng từ trái và từ trên của ảnh B18 đã làm nét. Khi lên máy thật, tính trong vùng an toàn để tránh tai thỏ và thanh hệ thống. Tâm cần trong ảnh thấp hơn đề xuất 81% trước đây. Lấy ảnh đã duyệt làm chuẩn.

| Thành phần | Tâm hoặc vị trí thử | Hành vi |
|---|---|---|
| Cần trái | 8,5% ngang, 86% dọc, khoảng (142, 808) trên 1670 × 941 | Thử vòng nền mờ đường kính 150 px, núm cam có dấu gió. Trái và phải để chạy, kéo lên để nhảy, kéo chéo để nhảy có hướng. Không thêm nút nhảy riêng. |
| Năm ô thuật | Giữa màn hình, y ≈ 87% | Giữ hàng ngang, không ghi số trên điện thoại. Viền xanh cho ô chọn. Khi hồi, phủ tối và hiện giây còn lại. Phân biệt thiếu chakra với đang hồi. |
| Kunai | 91%, 89% | Đánh theo lệnh hiện có, giữ để đánh liên tục theo nhịp luật trận. Biểu tượng không mặc định là đòn ném. |
| Đổi mục tiêu | 91%, 76%, ngay trên Kunai | Dùng biểu tượng hai mũi tên vòng. Duyệt mục tiêu hợp lệ, chuyển dấu chỉ và thanh máu. Không có địch thì bỏ chọn. |
| Cơm nắm | 83,5%, 90% | Bên trái Kunai. Hiện số còn và thời gian chờ, dùng luật hồi phục hiện tại. |
| Khung tên | Trên trái | Hiển thị HP và chakra. Chạm để mở bảng nhân vật. Giữ túi đồ ở bản thử đầu, chỉ cân nhắc bỏ sau khi thử tìm Hành trang. |
| Nhiệm vụ | Ngay dưới khung tên | Hiện tên nơi và tiến độ thật. Chạm để xem yêu cầu, nơi đến và mở bản đồ. |
| Chat | Trên phải | Dành cho giai đoạn có liên lạc. Ẩn nếu chưa có chức năng trong bản chơi đơn. |

Không đổi cảnh, năm người hay hình kỹ năng vì thay vị trí. Dùng lớp giao diện riêng. Không dùng ảnh chụp làm nền chơi. Nếu màn hẹp, ưu tiên vùng bấm không chồng nhau, kiểm cả mép điều hướng hệ thống.

## Đường đi của lệnh trong Godot

1. [HUD](../godot/canh/hud.gd) lưu ngón tay theo chỉ số. Chỉ ngón đang điều khiển cần được đổi hướng. Khi nhả, hủy chạm, mất tiêu điểm hoặc mở menu, đặt cần về giữa và xóa trạng thái giữ. Ngón thứ hai vẫn có thể đánh.
2. [Sân thử](../godot/canh/san_thu.gd) đang đặt `i.len` khi `keo.y < -0.6`. [Luật di chuyển](../godot/luat/di_chuyen.gd) nhận `nhay` riêng. Đề xuất phát `nhay` đúng một lần khi vượt ngưỡng lên, duy trì `giuNhay` trong khi giữ và chỉ cho kích hoạt lại khi y trở về trên −0,3 hoặc nhả cần. Giữ hướng ngang, lệnh leo, nạp, Space và điều khiển máy tính. Chỉ bỏ nút cảm ứng nhảy sau khi thử được thao tác thay thế.
3. [Luật trận](../godot/luat/tran.gd) đã duyệt địch bằng `doi` từ Tab. Ánh xạ nút mới vào lệnh này trong `_bam` trước nhánh đọc chỉ số ô thuật. Không thay nút Né bằng Đổi. B18 thiếu Né trong khi sân có lệnh này, cần thử vị trí riêng tránh mất thao tác. Đọc số cơm và thời gian chờ từ trạng thái trận, tránh tự đếm song song.
4. Năm hình B18 là mẫu mỹ thuật. Sân hiện gán Phân thân, Phân thân bóng, Thế thân, Cầu lửa, Lốc lá. Đối chiếu từng mã trước khi gắn hình, nhất là ô sóng nước và ô Lốc lá. Không đổi luật hoặc thêm hệ nước chỉ vì ảnh minh họa.

## Thử trước khi duyệt

- Trên 16:9 và điện thoại dài có tai thỏ, kiểm thao tác bằng hai ngón. Chạy trái và phải không tự nhảy. Kéo chéo lên khi đang đánh vẫn nhảy đúng hướng. Giữ qua lúc tiếp đất không bật lần hai. Nhả rồi kéo lại nhảy được.
- Kiểm bậc gỗ, leo vách, thả cần khi đang kéo và mở menu giữa trận. Không kẹt hướng hoặc tự đánh sau khi đóng. Thử lại Space, Tab, Né và phím số.
- Với 0, 1 và 3 địch, thử đổi vòng và khi địch đang chọn bị hạ. Dấu chỉ, máu và đòn đánh phải cùng mục tiêu. Đang hồi không dùng lặp thuật. Đầy máu hoặc hết cơm không trừ vật phẩm.
- Từ khung tên mở Hành trang, quay lại đúng sân. Từ Nhiệm vụ phân biệt nơi đang đứng và nơi cần đến. Chỉ nghiệm thu phần đã chạy được.

[Đối chiếu NRO](../tai-lieu/NRO.md) · [Yêu cầu](../tai-lieu/YEU-CAU.md) · [Nguồn ảnh B18](SO-SANH-SAN.md)
