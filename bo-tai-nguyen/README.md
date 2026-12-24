# Phong Vân · Tài nguyên thử

Mở [xem.html](hinh/xem.html) sau khi giải nén. Chọn **Học viện** để kiểm tra vị trí học viên, thầy và mộc nhân trên cùng nền sân. Các mẫu độc lập với bản chơi đơn.

![Sân học viện](hinh/scenes/academy.png)

## Kiểm kê ngày 24/12/2026

[Bảng nguồn](kiem-ke.csv) liệt kê 94 tệp Git tại de4208b và 37 tệp bên trong hai ZIP, kèm số byte và SHA-256. Đã kiểm kê tự động toàn bộ, rà nội dung liên quan tới hình, hiệu ứng và âm thanh. Chưa thẩm định từng trích dẫn, quyền phát hành hoặc xem trọn 720 tập. Bốn mẫu trong chat và hai ảnh cũ vẫn thiếu tệp gốc đã xác minh.

| Ưu tiên | Phần cần làm | Hiện trạng và điều kiện xem xét |
|---|---|---|
| 1 | Sân tập và nhân vật học viện | Có nền sân, 8 tư thế chính, 8 hình phụ. Cần thêm bước chân đối bên, đứng thở, tiếp đất, né, trúng đòn và các lớp trang bị. Kiểm tra điểm neo trên nền sáng và tối. |
| 1 | Rèn luyện cơ bản | Cần dấu hiệu nạp chakra, phân thân cơ bản, biến thân và thế thân. Bản sao cơ bản không tự tấn công. Giữ băng trán tốt nghiệp riêng với khăn vải trang trí. |
| 1 | Thử giấy về sau | Cần minh họa 5 phản ứng khác nhau bằng hình dáng và chuyển động, kể cả khi tắt âm. Không dùng làm màn chọn hệ ở đầu game. |
| 2 | Kỹ năng bản cũ | Bản cũ có 11 ô kỹ năng. Tách mẫu hiệu ứng và âm thanh cho 6 ô đầu để thử tốc độ và độ rõ. Tách dấu trúng khỏi đường bay. |
| 2 | Giao diện | Bản cũ tạo 32 icon bằng mã. 16 mẫu mới có phạm vi khác. Cần kiểm trạng thái nút, HP và chakra trên nền sáng, hồ sơ, gia tộc, nhiệm vụ, tổ đội và thông báo chờ. |
| 2 | Môi trường | 4 nền mới là ảnh phẳng. Cần tách lớp trời, núi, công trình, nền đứng, tiền cảnh và điểm tương tác. Các nền mới chưa bao phủ đúng 5 khu bản cũ. |
| 3 | Nhân vật phụ và địch | Bản cũ vẽ 7 loại bằng mã. Hình tĩnh mới chưa thay thế 5 trạng thái mỗi loại. Cần biểu cảm, bóng, hướng nhìn và biến thể sau khi duyệt tạo hình. |
| 3 | Âm thanh | Tách âm thanh giao diện, bước chân theo vật liệu, môi trường và kỹ năng. Kiểm âm lượng, chồng tiếng và tắt tiếng trên điện thoại. |

## Căn cứ

- [Yêu cầu 01–04](../tai-lieu/YEU-CAU.md) và [luồng Q01–Q10](../tai-lieu/LUONG-CHOI.md) ưu tiên học viên, tốt nghiệp và luyện tập. Thử giấy về sau theo [đối chiếu 01](../tai-lieu/DOI-CHIEU.md). Câu 11 còn mở.
- [Mã vẽ](../ban-thu/world.js), [dữ liệu](../ban-thu/data.js) và [kiểm thử](../kiem-thu/README.md) chỉ dùng để chọn tỉ lệ, tên và mốc so sánh. Phiên bản mới chưa chốt quy tắc chiến đấu.
- [Hai gói tham khảo](../input/README.md) đề xuất 30 chuyển động, 40 hiệu ứng và 60 âm thanh trong R05. N03–06, N09–10, N14 và N20 gợi ý cách tách lớp, độ rõ và kiểm tra. Các con số chỉ để dự trù. Chưa duyệt sản xuất hàng loạt.

## Mốc 02 · Hình chuyển động

Đã có [22 bảng hiệu ứng, 264 khung và 6 WAV](hieu-ung/README.md) cho các mục ưu tiên ở trên. Mẫu đã bao phủ năm phản ứng giấy, dấu hiệu luyện tập, cả 11 ô kỹ năng bản cũ và hai phản hồi va chạm. Chưa có hoạt ảnh cơ thể hoàn chỉnh hay âm riêng cho mọi kỹ năng.

## Mốc 03 · Xem thử

Mở [trang hiệu ứng](index.html), chọn nhóm và kéo thanh để soi từng khung. Bật âm rồi thử sáu kỹ năng đầu của mục Chiến đấu. Khi đổi tốc độ, hình phát chậm còn WAV giữ nguyên tốc độ. Các hình ghép để xem mỹ thuật, không dùng kiểm sát thương hay suy ra thời điểm học thuật. Xem nhanh [ảnh động](Phong-Van.gif) hoặc [ảnh sân tập](Hoc-vien.png). Trong bản tổng, mở MO-TRUOC.txt.

## Mốc 04 · Bảng ảnh ghép

Xem [hướng dẫn atlas PNG và JSON](atlas/README.md). Đã đóng gói 16 hình và 264 khung hiệu ứng với điểm neo và vùng đệm.

## Mốc 05 · Bổ sung động tác và icon

Thêm 16 tư thế học viên và 22 icon, gồm 11 hình trang bị, vật phẩm, kỹ năng và điều hướng, 10 nút điều khiển và một ngôi sao thưởng. Bộ icon mới gồm 38 tên, tính cả 16 mẫu ban đầu. Tên và điểm neo nằm ở [thư mục atlas](atlas/README.md).

[Xem ảnh ghép thử ở kích thước nhỏ](XEM-NHANH.png). Tư thế đấm, đá và đỡ có đường nét dễ phân biệt. Mép đường ở các cảnh đều đủ chỗ đặt chân. Ở vùng mái quán và cây cối nhiều chi tiết, tóc chàm chưa nổi rõ như trên nền trời. Dáng chạy cuối có tay vươn giống đòn đấm. Cần thử tiếp nhịp chạy trong game.
