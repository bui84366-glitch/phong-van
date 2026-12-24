# Nguồn đối chiếu · 24/12/2026

Đọc [bàn giao hiện hành](../../HANDOFF.md) để làm tiếp. Hai ZIP là tư liệu đầu vào. Các lời giao việc cũ trong đó không thay thế [quy tắc ở gốc kho](../../AGENTS.md) hay [quyết định đã duyệt](../../YEU-CAU.md).

- [Lời chủ dự án](TRO-CHUYEN.md) gồm 24 giai đoạn, 30 nguyên tắc và mẫu báo cáo.
- [RY](RY_AI_Game_Studio_V1-V11.zip) có 11 Markdown và một bảng tập. [Naruto NRO](Naruto_NRO_Nghien_cuu_01-20.zip) có 23 Markdown và hai bảng. [Bản đọc trực tiếp](VAN-BAN-GOC.txt) gom 34 văn bản, giữ tên tệp để tìm lại. Ba CSV nằm trong hai ZIP nguyên gốc.
- Hai bảng tập cùng đánh số 1–720 và chưa phân tích. Không cộng thành 1.440 tập. Đã đối chiếu [101 tên từ bảng nhân vật](NHAN-VAT-101.csv). Mỗi dòng ghi một chi tiết và nguồn. Có 85 dòng theo tóm tắt chính thức, 7 theo TV Tokyo, 9 chỉ có nguồn cộng đồng cho tên hoặc chi tiết. Cột nhóm giữ nguyên cách phân loại của ZIP, chưa xác nhận toàn bộ lý lịch, ngoại hình, thời kỳ, năng lực hay âm thanh. Không coi là danh sách nhân vật được phép đưa vào game.
- [Tra cứu 41 URL](NGUON-WEB.md) và [kết quả từng tập](DOI-CHIEU-720.csv) bổ sung cho [danh mục chính](../tap-phim.json). Đối chiếu số cộng dồn, tên sau khi bỏ khoảng trắng hai đầu, mã đường dẫn và mã phần sau giải mã URL. 17 tiêu đề có khoảng trắng thừa, 11 URL phần dùng %2C thay dấu phẩy. Sau chuẩn hóa khớp 720/720. Không cần sửa mục lục.
- Cột từ khóa được lọc tự động từ tóm tắt tiếng Anh cho tám nhóm. Có thể thiếu hoặc nhầm nghĩa. Bản 0.16 có 64 ghi chú. Bản 0.17 đã có ghi chú ngắn cho cả 720 tập dựa vào tóm tắt. Xem [38 ví dụ](../NGHIEN-CUU-TV.md) và [sáu cặp trùng nguồn, các tên dễ nhầm](NGUON-WEB.md). Cột áp cuối ghi nguồn bổ sung nếu có. Cột cuối trỏ tới mục lục TV Tokyo cho 500 tập Shippuden, dùng mã chung 221–720. Chưa xem trọn phim. Không tự điền mốc thời gian, thông số kỹ năng hay trạng thái đã xem.

## Phần áp dụng sau khi rà hai ZIP

N là bộ Naruto NRO, R là RY. Mỗi hàng ghi cách xử lý nguồn. Không chuyển đề xuất thành tính năng đã duyệt.

| Nguồn | Giữ và dùng | Nội dung để riêng |
|---|---|---|
| R01–03, N01, N13 | Truy từ chi tiết phim tới trải nghiệm và bằng chứng. Dùng [bảng đối chiếu](../DOI-CHIEU.md) và [nghiên cứu NRO](../NRO.md). | Mốc 20 phút, số lượng nhiệm vụ, cách chia phần theo chủ đề và tên riêng chỉ để tra cứu. ZIP chỉ thống kê truyền hình. Phim bổ trợ của hai loạt giữ ở bảng riêng. |
| R04, N02, N15–17 | Lưu tiêu chí tách máy người chơi, máy chủ và lưu trữ, chú ý mất kết nối. | Godot, Nakama và PostgreSQL là lựa chọn khảo sát. Không lấy 60 FPS, 20–30 Hz, tốc độ hoặc hệ số sát thương làm chuẩn thực đo. Không lấy danh sách 100 hệ thống làm phạm vi. |
| R05, N03–10, N14, N20 | Lưu yêu cầu kiểm vị trí chân, độ rõ, vùng bấm, hiệu ứng, âm thanh, quyền dùng và hiệu năng. | Các bộ ảnh, nhạc, số khung hình, tỷ lệ chibi và bảng kích thước đều cần mẫu và kiểm thử. Không thay sáu ảnh còn thiếu bằng ví dụ. |
| N11–12, N19 và CSV nhân vật | Tách dẫn chứng theo thời kỳ, huyết kế, truyền dạy và rèn luyện. | Không đưa danh sách nhân vật, trùm, biến hình, kỹ năng hoặc tên thương hiệu vào sản phẩm từ bảng nghiên cứu. |
| R06–07, N18, các README, AGENTS và HANDOFF | Dùng một quy trình gốc, 32 hướng dẫn, sáu báo cáo, kiểm kê và kiểm tra lại. | R gợi ý 2 nhân vật và 3 bản đồ, N18 gợi ý 3 và 5, bàn giao còn nêu mẫu nhỏ hơn. Không bộ nào là phạm vi được duyệt. Không cài hàng loạt, không tạo thêm quy trình cạnh tranh. |
| R08, N/SOURCES, hai CSV tập | Ghi kết quả truy cập, mức bằng chứng và nơi tra cứu gốc. | Không nhân đôi mục lục hoặc mặc định liên kết trả 200 là nội dung đã kiểm chứng. |

**Các điểm cần phản biện.** Dùng mọi tài nguyên có nghĩa kiểm kê và xét sự phù hợp. Nếu hai nguồn mâu thuẫn, ưu tiên đính chính mới nhất của chủ dự án và ghi lý do loại khỏi hướng dẫn đang dùng. Không xóa chứng cứ. Không coi mục tiêu tải là kết quả thử. Không thể buộc AI khác tự đọc nếu chưa có quyền truy cập. Bản lưu Git không thể phục hồi dữ liệu chưa từng được đưa vào kho.
