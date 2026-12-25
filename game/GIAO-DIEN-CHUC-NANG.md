# Giao diện chức năng và phần cần bổ sung cho Phong Vân

[Xem bộ 10 ảnh](giao-dien/README.md) · Hành trang dùng danh sách dọc, phần mở rộng ở cuối túi. Kỹ năng gộp chỉ số và chiêu thức, mở bảng riêng để xem chi tiết và gán ô.

**Đã chốt hình sân B18 ngày 25/12/2026.** Năm nhân vật cao và rộng bằng 105% mẫu gốc. Giữ nguyên nền, mộc nhân, chữ và nút. [Ảnh chuẩn](anh-mau/san-nam-nguoi-b18.png) · [Tọa độ và thao tác](DIEU-KHIEN-B18.md). Các bảng bên dưới là đề xuất để thử trong Godot.

## Từ quan sát NRO đến cách dùng trong Phong Vân

| Bằng chứng | Cách áp dụng | Điều cần kiểm chứng |
|---|---|---|
| [Ảnh 2 và 6 của TeaMobi](https://play.google.com/store/apps/details?id=com.bluedragonss.boysss&hl=vi) cho thấy bốn thẻ và bản đồ có địa danh | Gom chức năng ít dùng vào bảng nhân vật. Từ nhiệm vụ mở đúng đích trên bản đồ. | Người mới có tìm ra bảng từ khung tên không? Giữ lối tắt túi đồ khi thử. |
| [Ảnh mộc nhân](https://st.download.com.vn/data/image/2017/11/24/Chu-be-rong-online-choi-game.jpg) có dấu chỉ mục tiêu. [Ảnh iOS](https://download.com.vn/chu-be-rong-online-cho-ios-119612) cho thấy hàng ô thuật. | Tam giác trên địch cho biết đánh ai. Viền ô cho biết chọn thuật nào. Sát thương chỉ hiện khi luật trận xác nhận trúng. | Ảnh tĩnh chưa cho biết phải bấm mấy lần. Thử theo luật Phong Vân phía dưới. |

[Nguồn nghiên cứu và cách thử NRO](../tai-lieu/NRO.md) ghi giới hạn của từng quan sát. Chưa trực tiếp đo thao tác NRO. Kéo lên để nhảy và dùng Kunai là quyết định cho Phong Vân.

## Một lượt chơi tại sân

1. Chạm dòng nhiệm vụ để xem mục tiêu, điều kiện tính điểm và người giao. Đóng bảng, kéo cần về phía mộc nhân. Kéo chéo lên để nhảy có hướng, giữ qua lúc tiếp đất chỉ nhảy một lần.
2. Chạm mộc nhân hoặc bấm Đổi trên Kunai. Dấu chỉ và thanh máu cùng theo một đối tượng. Chạm Kunai đánh một lần. Khi đứng yên, giữ để lặp theo nhịp trận. Đổi địch lúc đang chạy tới phải hủy lệnh cũ.
3. Chạm một ô thuật chủ động để gửi một lệnh, không cần xác nhận bằng Kunai. Thiếu chakra hiện lý do, đang hồi hiện số giây. Giữ thao tác lần hai riêng của Phân thân. Khi không có địch vẫn cho phép thuật tự dùng nếu đủ điều kiện.
4. Chạm cơm khi bị thương. Lấy số lượng và thời gian chờ từ trận. Chỉ cập nhật nhiệm vụ theo sự kiện hợp lệ. Ví dụ với bài đếm đòn trúng, từ 3/10 lên 4/10 sau một đòn trúng, đánh hụt giữ 3/10. Bài đếm số địch hạ phải dùng sự kiện khác.
5. Khi đủ tiến độ, mở chỉ dẫn đến thầy, trò chuyện và nhận thưởng. Thử chạm nhận hai lần và mở lại trò chơi để kiểm tra chỉ ghi thưởng một lần.

## Bốn thẻ đề xuất

Chạm khung tên để mở bảng bên trái. Giữ cảnh bên phải để định hướng. Mở bảng phải nhả cần và ngừng giữ đánh. Nút Quay lại đóng lớp trên cùng trước, không phát đòn xuống sân.

| Thẻ và lối tắt | Nội dung và thao tác | Trường hợp phải xử lý |
|---|---|---|
| Nhiệm vụ · dòng dưới HP | Chọn bài, xem yêu cầu, tiến độ, nơi trả và phần thưởng. Theo dõi một bài trên sân. | Phân biệt chưa nhận, đang làm, chờ trả và đã nhận thưởng. Chưa có bài thì chỉ người giao. |
| Hành trang · túi góc phải | Xem đồ đang mặc và số ô còn trống. Chạm món để so chỉ số, mặc, tháo hoặc dùng. | Túi đầy báo cách giải phóng ô. Hết cơm đồng bộ với nút trên sân. Xác nhận trước khi bỏ đồ. |
| Kỹ năng · từ bảng nhân vật | Xem cấp, tầm, chakra, hồi, điều kiện học. Chọn thuật rồi chọn một trong năm ô. | Ô đã có thuật hiện tên cũ và mới trước khi thay. Thuật khóa nêu điều kiện. Giữ thứ tự sau khi mở lại. |
| Chức năng · từ bảng nhân vật | Âm thanh, hướng dẫn điều khiển, cỡ vùng chạm, khôi phục mặc định. | Xem trước thay đổi. Không để vùng chạm che nhau hoặc lọt vào mép hệ thống. |

## Việc cần làm theo thứ tự

| Ưu tiên | Hiện trạng và phần cần thêm | Khi nào đạt |
|---|---|---|
| 1 · Điều khiển | [Sân Godot](../godot/canh/san_thu.gd) tách lệnh lên và nhảy. [HUD](../godot/canh/hud.gd) cần nối kéo lên với nhảy một lần, Đổi với Tab. Thử vị trí Né, giữ phím hiện có. | Thử hai ngón trên 16:9 và màn dài. Nhảy khi đang đánh, đổi địch giữa đường, hủy chạm không kẹt. Chưa chốt vị trí Né. |
| 1 · Phản hồi trận | [Luật trận](../godot/luat/tran.gd) đã xử lý lệnh đánh và thuật. Gắn hình theo mã ô thật, thông báo lỗi, cơm và hồi chiêu. | Thử 0, 1, 3 địch. Ô Lốc lá không bị hiểu nhầm là thuật nước. Đầy máu không mất cơm. Gục có lựa chọn thử lại. |
| 2 · Hoàn thành một bài | Nối bảng nhiệm vụ, bản đồ nhỏ phân biệt vị trí và đích, hội thoại, trả bài và lưu tiến độ. | Đi trọn lượt ở trên. Mở lại đúng bài và đúng số thưởng. |
| 2 · Chuẩn bị trận | Làm Hành trang, Kỹ năng và Chức năng, lưu lựa chọn cục bộ. | Đổi ô, dùng đồ, tắt âm, mở lại và đối chiếu trên sân. |
| 3 · Mở rộng | Khi có dữ liệu tương ứng mới mở cửa hàng, kho, học thuật ở thầy và chuyển khu. | Hiển thị chi phí trước khi mua, thiếu tiền không trừ đồ, khu khóa nêu điều kiện. |
| 4 · Chơi chung | Chat, tổ đội, danh sách bạn, chặn và báo cáo cần dịch vụ trực tuyến. Ẩn nút chưa hoạt động trong bản chơi đơn. | Thử hai tài khoản, mất kết nối, vào lại và quyền nhận thưởng. Tính riêng chi phí máy chủ và kiểm duyệt. |

**Phạm vi mốc này** chỉ gồm tài liệu và chốt ảnh. Khi triển khai, thử bước 1 trước khi làm các bảng. Không dùng ảnh toàn sân làm lớp tương tác.
