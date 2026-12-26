# Nhận ra nhân vật qua cách đánh

**[B18 · 50 ảnh gốc và năm nhịp đánh thử](../tai-nguyen/nhan-vat/kiem-b18/README.md)** · Giữ ngoại hình hiện có. B18 đã tăng 5% cho năm nhân vật. Không phóng thêm. Chỉ thử nhịp và hiệu ứng trên ảnh gốc.

**Đã duyệt hướng thiết kế ngày 25/12/2026.** Mục tiêu là người chơi vẫn nhận ra từng người khi che tên và bỏ màu trang phục. Dùng chung cách điều khiển dễ học, tạo khác biệt qua dáng nghỉ, nhịp di chuyển, tầm đánh và thời điểm ra đòn.

Đây là kế hoạch cho bản thử. [Sân Godot hiện có](../godot/PHAN-THAN.md) dùng để thử phân thân. [Sân HTML](../tai-nguyen/nhan-vat/san-50/README.md) đã thử một tác dụng mỗi vai 31–40. Chuỗi đòn riêng vẫn cần hoàn thiện.

## Cùng một nút, mỗi người một cách đánh

Bấm nút đánh thường ba lần liên tiếp để chủ động ra từng đòn. Giữ nút để đánh liên tục theo [quyết định điều khiển](QUYET-DINH.md). Người chơi tự bấm né khi thấy đối thủ chuẩn bị đánh. Khi thử, kiểm tra cả hai cách nhập để tránh ra đòn thừa lúc chuyển từ bấm sang giữ.

| Nhân vật | Lần 1 | Lần 2 | Lần 3 |
|---|---|---|---|
| Tiểu Hổ | Đấm thẳng | Đá ngang | Đá hất tung |
| Bạch Dực | Chưởng trái | Điểm huyệt | Đẩy lùi |
| Ngọc Liên | Đấm móc | Đấm nặng | Đập đất |
| Lam Yên | Chém trái | Chém phải | Chém chéo |
| Ảnh Lộc | Ném nhẫn cụ | Ném liên tiếp | Lùi giữ khoảng cách |

## Ví dụ trên sân · Tiểu Hổ gặp Ảnh Lộc

Tiểu Hổ lao tới áp sát. Ảnh Lộc lùi một bước rồi kéo bóng dọc mặt đất. Người chơi phải nhìn được hướng bóng trước khi nó chạm chân.

- **Bóng chạm chân** · Tiểu Hổ bị giữ tại chỗ. Ảnh Lộc có cơ hội giãn khoảng cách và đặt bẫy.
- **Nhảy qua bóng đúng lúc** · Tiểu Hổ tiếp cận và tung liên hoàn cước. Ảnh Lộc phải tìm đường thoát để lấy lại khoảng cách.

Thử cả hai tình huống ở giữa sân và gần mép sân. Kiểm tra xem người chơi có nhận ra lúc cần nhảy, lúc bị giữ và lúc được di chuyển lại hay không.

## Cách đánh của nhóm 31–40

[Từng vai và tập phim tham khảo](../tai-nguyen/nhan-vat/mau-31-40/doi-chieu/README.md) giúp xác định thần thái và sở trường. Các tác dụng trong bảng là thiết kế của Phong Vân. [Nghiên cứu NRO](../tai-lieu/NRO.md) dùng để đối chiếu cách chọn mục tiêu, thao tác và độ rõ ở cỡ nhỏ.

| Vai | Tham khảo | Người chơi sẽ thấy gì |
|---|---|---|
| 31 · Ngọc Liên | Tsunade | Dồn lực vào cú đấm, làm rung mặt đất và phá giáp. Có thể hồi máu. |
| 32 · Vân Du | Jiraiya | Triệu hồi cóc, phối hợp dầu và lửa để đánh tầm trung. |
| 33 · Lam Yên | Asuma | Truyền chakra vào song đao, chém liên hoàn và tạo màn khói. |
| 34 · Thanh Hổ | Might Guy | Áp sát bằng chuỗi đá tốc độ cao. Tiêu hao thể lực để tăng sức mạnh. |
| 35 · Thiết Diện | Ibiki | Gây áp lực tinh thần, làm gián đoạn kỹ năng đối phương. |
| 36 · Xà Vũ | Anko | Điều khiển rắn để phục kích, trói chân và gây độc. |
| 37 · Tiểu Hổ | Rock Lee | Phối hợp đấm đá, tháo tạ tăng tốc và nối đòn trên không. |
| 38 · Bạch Dực | Neji | Đánh huyệt để chặn chakra, xoay tròn phòng thủ. |
| 39 · Nguyệt Hà | Hinata | Dùng nhu quyền phản đòn, tập trung chakra vào hai bàn tay. |
| 40 · Ảnh Lộc | Shikamaru | Kéo bóng giữ chân, đặt bẫy và tận dụng địa hình. |

## Thứ tự thử trên sân B18

Dùng cùng [bố cục sân B18](DIEU-KHIEN-B18.md) và cùng khoảng cách ban đầu để so sánh năm kiểu đánh. Thử động tác chính trước khi vẽ đủ bộ.

| Nhân vật | Sở trường | Điều cần nhìn ra khi thử |
|---|---|---|
| Hạ Phong | Cân bằng | Dùng nhịp di chuyển và đánh thường làm mốc so sánh. |
| Tiểu Hổ | Tốc độ, thể thuật | Thấy rõ lúc tăng tốc và lúc chuyển từ đánh đất sang đánh trên không. |
| Ngọc Liên | Sức mạnh, hồi phục | Phân biệt động tác lấy đà đập đất với vận lực chữa trị. |
| Bạch Dực | Kỹ thuật, phòng thủ | Phân biệt điểm huyệt với xoay người đỡ đòn. |
| Ảnh Lộc | Chiến thuật, khống chế | Nhìn rõ bóng chạy trên nền và thời điểm giữ chân. |

1. Đặt năm người đứng nghỉ, chạy, đổi hướng và đánh thường. Che tên, thử hình đơn sắc trên điện thoại và máy tính. Tóc, khăn và vạt áo phải chuyển động theo hướng chạy. Dáng đứng và nhịp bước thể hiện người nhanh, chậm, nặng hoặc nhẹ.
2. Thử ba lần bấm, giữ đánh và tự né. Đòn mạnh có động tác báo trước để đối thủ kịp phản ứng. Thể hiện tức giận, trọng thương và cạn chakra qua nét mặt.
3. Thử trận Tiểu Hổ gặp Ảnh Lộc rồi thử phối hợp và khắc chế kỹ năng. Hiệu ứng theo [hướng D](PHONG-CACH-D.md) cần để lộ nhân vật, mục tiêu và hướng tấn công ngay cả lúc nhiều chiêu chồng lên nhau.
4. Ghi lại những dáng dễ nhầm, sửa và thử lại trước khi mở rộng sang các nhân vật khác.

## Ước lượng công vẽ cho một nhân vật chiến đấu

| Nhóm chuyển động | Số khung hình dự kiến |
|---|---:|
| Đứng nghỉ | 4 |
| Đi và chạy | 8 |
| Nhảy và tiếp đất | 6 |
| Đánh thường liên hoàn | 12 |
| Né tránh | 4 |
| Phòng thủ | 3 |
| Trúng đòn | 4 |
| Ngã và đứng dậy | 6 |
| Kết ấn | 6 |
| Thi triển 5 kỹ năng riêng | 40–60 |
| Kiệt sức | 3 |
| Chiến thắng | 4 |
| **Tổng** | **100–120** |

Đây là số hình dự kiến để tính công vẽ, không quy định tốc độ phát hoặc số ô kỹ năng. Người bán hàng, người giao nhiệm vụ và vai phụ chỉ cần chuyển động phục vụ vai trò của mình.

**Còn cần thử trước khi chốt thông số** · Khoảng thời gian nối đòn, cách bắt đầu lại chuỗi sau khi né, tầm đánh, sát thương, thời gian giữ chân, hồi chiêu và chi phí thể lực hoặc chakra. Chưa quyết định cho phép người chơi điều khiển mọi nhân vật trong bảng.

[Trang chính](../README.md) · [Hồ sơ nhân vật](../tai-nguyen/nhan-vat/README.md)
