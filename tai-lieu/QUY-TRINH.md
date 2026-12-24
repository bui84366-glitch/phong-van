# Áp dụng quy trình vào Phong Vân

Kho công khai tại thời điểm 0.27. Chỉ đẩy nhánh làm việc, bảo vệ dữ liệu riêng tư.

Xem [mẫu 24 giai đoạn và 30 nguyên tắc](../input/TRO-CHUYEN.md). Bảng này giữ cách kiểm và những điểm cần điều chỉnh.

## Cách áp dụng

### Đã chốt và còn mở

- **Đã chốt.** Game nhập vai ninja 2D màn hình ngang, pixel art và nhân vật chibi. Nhiều người gặp nhau trong thế giới chung trên Android, iPhone, Windows và web. Đợt thử online đầu dự kiến mở tự do, hướng tới trên 1.000 người đồng thời trên toàn thế giới game. Làng chia khu khoảng 30–50 người, bạn bè có thể chuyển về cùng khu. Đây là mục tiêu cần đo.
- **Vấn đề cần giải quyết.** Người chơi phải thấy cả quá trình học nghề và giá trị của đồng đội thật. Cần xác định tình huống nào khiến ba Hạ nhẫn muốn phối hợp dưới sự hướng dẫn của thầy. Đã rút phương án hộ tống người đưa thư ở câu 09. Mọi lựa chọn phụ thuộc phương án này cần xét lại.
- **Thứ tự tham khảo.** Tra cứu Naruto, Naruto Shippuden cùng các phim và ngoại truyện thuộc phạm vi, loại trừ Boruto. Đối chiếu Ngọc Rồng Online về cách đưa cơ chế nhập vai vào thế giới chung. Dùng nội dung gốc và tài nguyên có quyền sử dụng. Đổi vài chi tiết không bảo đảm có quyền chuyển thể.
- **Còn mở.** Trải nghiệm chung đầu tiên, phạm vi bản nhỏ nhất có thể chơi, thứ tự nền tảng, thiết bị tối thiểu, kinh phí vận hành, thời gian và tên thương mại. Công nghệ trong ảnh là phương án để đánh giá. Chưa viết mã game mới khi yêu cầu, phạm vi hoặc kế hoạch còn chưa rõ. Câu 10 cho tự luyện khi chờ. Câu 11 đã chốt vào bài chung ngay khi thầy gọi.

### Điều chỉnh đề xuất và lý do

| Điểm cần sửa | Cách thực hiện |
|---|---|
| Nghiên cứu và phỏng vấn theo thứ tự cứng dễ khiến người dùng trả lời lại. | Lặp ngắn các bước 01–03. Khi gặp điều chưa rõ, tra nguồn chính thức, ghi URL, ngày đọc, nội dung kiểm chứng được và phần còn thiếu. Tách chi tiết phim, quy tắc game, đề xuất và quyết định. Hỏi từng việc mà nguồn không thể quyết định thay chủ dự án. |
| Đợi bước 07, 13 hoặc 24 mới lưu tài liệu, phiên bản và bàn giao sẽ làm thất lạc công việc. | Áp dụng cả ba từ bước 01 theo [quy tắc đã được giao](../AGENTS.md). Lưu quyết định thay thế, lý do và phạm vi ảnh hưởng. Giữ lịch sử, bỏ đề xuất đã rút khỏi danh sách thực hiện. |
| Đợi làm xong nội dung mới thử chơi chung dễ phải sửa lại chiến đấu và tiến độ. | Ở bước 05–06 mô tả dữ liệu máy chủ quyết định. Sau khi duyệt phạm vi và kế hoạch, đề xuất thử hai phiên thật trong cùng khu trước khi mở rộng số làng, đối thủ và nhiệm vụ. |
| Kết nối dữ liệu thật ở bước 16 trước khi xác định người có quyền ở bước 17 có thể làm lộ dữ liệu. | Xác định quyền sở hữu nhân vật và cách khôi phục từ bước 14. Thử phân quyền, sao lưu và phục hồi với tài khoản mẫu trước khi dùng dữ liệu thật. Dịch vụ bên ngoài ở bước 18 chỉ dùng khi giải quyết nhu cầu đã duyệt. |
| Để cuối mới kiểm thử, đo tải và rà quyền sử dụng khiến lỗi lan rộng. | Xác định cách kiểm khi viết từng yêu cầu. Thử sau mỗi thay đổi, kiểm độc lập ở bước 20, kiểm lại sau sửa. Đo trên thiết bị thật và ghi chi phí dự kiến trước khi quyết định mở rộng. |

### Sáu chặng sản xuất và 24 bước

Các tiêu chí dưới đây là đề xuất kiểm tra theo chặng, chưa phải kết quả kiểm thử. Bước 13 áp dụng ở cả sáu chặng. Những bước lặp lại phục vụ các phần khác nhau của game. Xem [32 hướng dẫn và phân công](BO-KY-NANG.md).

| Chặng trong ảnh | Bước | Bằng chứng cần có |
|---|---|---|
| 1. Nghiên cứu và thiết kế | 01–09 | Danh sách đã duyệt và để sau, nguồn đối chiếu, dự toán, kế hoạch, sơ đồ màn hình và cách kiểm từng yêu cầu. |
| 2. Bản đồ và nhân vật | 10–12 | Bản mẫu có dữ liệu giả. Thử di chuyển, camera, chuyển khu, nút cảm ứng và bàn phím trên các cỡ màn hình. |
| 3. Chiến đấu | 10–12, 15 | Thử đánh trúng, né, hết chakra, hồi chiêu. Đối chiếu tín hiệu hình và tiếng với kết quả đòn đánh. |
| 4. Nhập vai | 12, 14–16 | Thử lưu và vào lại, giữ nguyên thiên hướng. Nhận thưởng hai lần cho một lần hoàn thành chỉ ghi một phần thưởng. |
| 5. Online | 14–20 | Đo nhiều phiên thật, chuyển khu lúc đầy, mất mạng, quay lại đúng tổ. Kiểm tra máy chủ từ chối sửa điểm hoặc lấy nhân vật của người khác. |
| 6. Hoàn thiện | 19–24 | Kiểm lỗi cũ, tải, an toàn, quyền tài nguyên, bản đóng gói, cách phục hồi phiên bản. Chỉ triển khai sau khi được duyệt riêng. |

**Ví dụ kiểm tra quy mô.** Với 1.200 người giả định cùng về một làng, chia đều 40 người mỗi khu cần 30 khu. Một khu còn một chỗ mà hai bạn cùng chuyển vào thì điều gì xảy ra? Đề xuất thử tìm khu khác đủ chỗ và bảo đảm mỗi nhân vật chỉ hiện ở một khu. Quy tắc xử lý khu đầy còn chờ duyệt. Đo riêng số phiên, số người thật, thời gian phản hồi, tỷ lệ mất kết nối và độ mượt trên điện thoại. Phép chia trên chưa chứng minh máy chủ chịu được tải.

### Báo cáo sau mỗi giai đoạn

Dùng chung một phiên bản cho sáu tệp, giữ đủ 16 mục mà không chép lại cùng một kết quả nhiều nơi.

| Tệp | Mục trong mẫu và nội dung bổ sung |
|---|---|
| [PROJECT_STATUS.md](../quan-ly/PROJECT_STATUS.md) | 1–4, 6, 12–14. Nêu rõ phần chỉ có trên giấy, bản thử cũ và tính năng thực sự chạy được. |
| [CHANGELOG.md](../quan-ly/CHANGELOG.md) | 5. Tệp nào đổi, thay đổi tài liệu, kiểm thử hay hành vi game. |
| [TEST_REPORT.md](../quan-ly/TEST_REPORT.md) | 7, 11. Cách kiểm, môi trường, kỳ vọng, kết quả thực tế và phần chưa thể kiểm tra. |
| [BUGS.md](../quan-ly/BUGS.md) | 8–10. Cách tái hiện, mức ảnh hưởng, xử lý và kết quả kiểm lại. |
| [TODO.md](../quan-ly/TODO.md) | 15–16. Việc kế tiếp, điều kiện đạt và quyết định cần chủ dự án. |
| [HANDOFF.md](../quan-ly/HANDOFF.md) | Điểm bắt đầu, nguồn, tài nguyên còn thiếu, nhánh và cách người khác kiểm lại. |

Sau khi kiểm tra, lưu thay đổi vào Git và đẩy lên nhánh làm việc `codex/phoi-hop-game`. So mã commit tại máy với đầu nhánh trên GitHub, đọc lại từ bản sao mới và báo thiếu sót nếu có. Không tự gộp vào `main`, phát hành hay trả phí. Chỉ lưu tư liệu được phép, loại khóa truy cập và dữ liệu cá nhân. Ghi rõ đường dẫn, nguồn gốc, quyền dùng và cách đối chiếu từng tệp để tránh nhầm ảnh mẫu với ảnh thử.
