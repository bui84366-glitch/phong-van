# Phong Vân · Từ sân thử đến bản phát hành

> **Căn cứ thử trải nghiệm.** Phần phạm vi bên dưới mô tả đợt sân thử trước đây. Theo dõi việc đang làm tại [kế hoạch chung](../quan-ly/ke-hoach/README.md) và [kiểm thiết bị, phát hành](../quan-ly/ke-hoach/06-PHAT-HANH.md).

**Mục tiêu gần nhất là chơi trọn một buổi học, thoát rồi quay lại đúng bài.** Đây là công cụ kiểm hình độc lập, bản thử chính vẫn dùng Godot. Phạm vi [đợt hiện tại](../tai-lieu/NHAT-KY-CAU-HOI.md) dừng ở luật trận và sân thử web với ba đối thủ, năm ô thuật. Các mốc tiếp theo dưới đây là đề xuất. Xem [báo cáo kiểm thử](../quan-ly/TEST_REPORT.md) để biết phần nào đã chạy.

[Quyết định của chủ dự án](QUYET-DINH.md) ưu tiên một thế giới chung, nơi người chơi tự luyện, gặp bạn và mạnh dần. [Bản chơi đơn cũ](../ban-thu/) hữu ích để so cảm giác điều khiển. Bản mới cần chứng minh được cả ba việc đó trước khi sản xuất hàng loạt cảnh và chiêu.

## 1. Đánh có vui và dễ hiểu không?

Trên sân thử, cho người mới lần lượt chọn bài, giữ đánh, né và dùng thế thân. Thử lại khi tắt tiếng. Người thử cần chỉ được dấu báo sắp trúng đòn, giải thích vì sao hụt và tự sửa ở lượt sau. Nếu chỉ giữ nút đã thắng mọi trận, xem lại cách đối thủ báo đòn và phản công trước khi tăng máu.

Đo thời gian hạ trùm với một và bốn người cùng mức sức mạnh. Theo [luật trùm](luat/quai.js), Hắc Vân có ít nhất 31.960 máu. Với [thể thuật chuẩn](luat/suc-manh.js) 47 ở mức sức mạnh 20.000, con số đó tương đương 680 đòn tay trước khi tính chuỗi đòn và thuật. Ghi riêng thời gian né, tấn công và chờ. Người đã biết cách thắng mà vẫn phải lặp quá lâu là dấu hiệu cần thử lại độ bền của trùm.

## 2. Người mới có tự đi tiếp được không?

| Thứ tự đề xuất | Làm gì | Khi nào đạt |
|---|---|---|
| [Bài 1–2](COT-TRUYEN.md) | Chọn làng, gia tộc, vào sân, gặp thầy, chọn mộc nhân, đánh tay rồi cộng tiềm năng. | Đổi làng xóa tộc cũ. Người mới tự tìm được thầy. Ngoài tầm có hướng dẫn. Tải lại trước và sau khi nhận điểm đều không mất hoặc nhân đôi thưởng. |
| Bài 3–7 | Học giữ lá, ném, kết ấn, đấu tập và đổi vai trong bài chung. | Sai ấn thì biết sai ở đâu. Ảo ảnh không gây sát thương. Bạn đến chưa ngắt tự luyện. Thầy gọi thì vào ngay. Bản chưa mạng dùng bạn máy tạm. |
| Thi và lập tổ | Thi ném, đấu tập, phân thân. Sau khi đỗ, thử giấy khi gặp tổ mới. | Trượt vẫn là học viên, hôm sau thi lại, ba lần trượt có kèm riêng. Đỗ mới nhận băng. Hệ tự chọn được giữ sau khi tải lại. |
| Bài của thầy và chuyến đi đầu | Ba người chia việc, giúp nhau qua sân, làm việc nhỏ rồi đi xa. | Cả tổ qua được nhờ phối hợp. Kiểm từng làng, cả lúc thiếu người. Trở về thấy kết quả trên bản đồ và nơi mới mở. |

[Naruto 158](https://naruto-official.com/anime/naruto1/list/01_382) gợi ý tập nhóm tại trường. [Tập 5](https://naruto-official.com/en/anime/naruto1/list/01_229) gợi ý bài thử phối hợp sau tốt nghiệp. [Nghiên cứu NRO](../tai-lieu/NRO.md) gợi cách chọn đích và theo dõi tiến bộ. Các tiêu chí đo ở đây dành riêng cho Phong Vân.

## 3. Có đang bắt người chơi luyện quá nhiều?

[Nhịp học viện](luat/suc-manh.js) dự tính 7 giờ. Phép tính từ 1.000 lên 20.000 sức mạnh gồm 1.400 lượt hạ quái × 7 điểm, 28 việc × 136, 8 bước truyện × 475 và một trùm × 1.592. Đây là giả định cân bằng. Người chơi không phải hạ đủ 1.400 con để thi.

Nếu chỉ hạ 100 con mỗi giờ và các phần khác giữ nguyên, kết quả là 15.100. Thử cả người thích luyện quái và người tập trung học. Ghi sức mạnh khi đến bài thi, thời gian phải lặp và lý do bỏ cuộc. Nếu người thành thạo bị kẹt, thử chuyển một phần điểm sang bài học rồi đo lại.

## 4. Hai người có thấy cùng một kết quả?

Thử sớm trên hai thiết bị sau khi có buổi học lưu được. Máy chủ xác nhận hành động, tiến độ và thưởng. Ngắt mạng ngay lúc trả bài, kết nối lại rồi gửi lại yêu cầu. Cả hai phải thấy cùng kết quả, mỗi người chỉ có một nhân vật và một phần thưởng hợp lệ. Chạy tiếp [các ca Q01–Q11](../tai-lieu/LUONG-CHOI.md). Tách quyền nhận nhiệm vụ liên làng khỏi quyền bù chỗ bằng AI.

Khi lưu và khôi phục ổn định mới nối túi đồ, nâng đồ, trao đổi và chợ. Thử mất mạng lúc chuyển món cuối. Tổng số món phải đúng ở cả hai phía. Chỉ mở đấu người sau khi kiểm vùng an toàn và bảo vệ học viên.

## 5. Bao giờ có thể phát hành?

- **Nội dung.** [38 phần](HANH-TRINH.md) gồm 21 chặng chính và 17 phần khác. Tách học viện khỏi P01 cho ra 22 mốc sức mạnh, tổng 189 giờ dự tính. Gắn 71 mã địa điểm của 43 trùm vào [40–44 bản đồ dự kiến](KE-HOACH.md), kiểm đường tới từng điểm. Thử bỏ P20, cứu thầy, vào P27 khi thiếu người và đi tới đoạn kết.
- **Vận hành.** Thử tải từng khu 30–50 người, đo độ trễ, chi phí, lỗi và khả năng khôi phục bản sao lưu. Mục tiêu hơn 1.000 người thật cùng lúc toàn thế giới cần xác nhận riêng với người thật.
- **Phát hành.** Kiểm web trên máy tính và điện thoại thật trước khi đóng gói. Rà quyền tên, nhân vật, hình, nhạc và cốt truyện. Kiểm bảo vệ người dưới 18 tuổi, thanh toán và phần thưởng ngẫu nhiên. Chỉ mở khi chủ dự án duyệt phạm vi, chi phí và cách quay lại bản ổn định.
