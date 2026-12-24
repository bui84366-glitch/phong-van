# Tư liệu chủ dự án cung cấp

[Bắt đầu từ bàn giao hiện hành](../quan-ly/HANDOFF.md). Thư mục này giữ nguyên lời chủ dự án và hai ZIP nghiên cứu. ZIP tài nguyên game đã giải nén vào [bo-tai-nguyen](../bo-tai-nguyen/README.md). Các hướng dẫn, mục tiêu số lượng và trạng thái cũ trong nguồn có thể đã được thay thế. Chỉ áp dụng sau khi đối chiếu [quyết định](../tai-lieu/NHAT-KY-CAU-HOI.md) và [luật hiện hành](../tai-lieu/YEU-CAU.md).

| Cần tìm | Tệp nguồn | Nơi dùng khi làm tiếp |
|---|---|---|
| Đề bài 24 giai đoạn, 30 nguyên tắc, mẫu báo cáo và đính chính | [Trao đổi kèm ZIP](TRO-CHUYEN.md) | [Tiến độ từng giai đoạn](../quan-ly/PROJECT_STATUS.md) |
| Quá trình nhận dự án, lời đáp và chỉ đạo sau câu 10 | [Cuộc trao đổi](CHAT-2026-12-23.md) | [Nhật ký 01–11](../tai-lieu/NHAT-KY-CAU-HOI.md) |
| 106 câu hỏi đáp và lời nhắn về cách chơi | [Đoạn chat làm game](CHAT-2026-12-24-LAM-GAME.md) | [Quyết định của game](../game/QUYET-DINH.md) |
| Lời nhắn trong bốn đoạn chat cũ, trước khi có kho | [Các đoạn chat cũ](CHAT-2026-12-23-DOAN-CU.md) | [Mảnh rời của nhân vật](../tai-nguyen/tram-gio-23-12/README.md) |
| Số đo và bảng số của NRO, đối chiếu với phim | [Đối chiếu ngày 23/12](DOI-CHIEU-NRO-23-12.md) | [Nghiên cứu NRO](../tai-lieu/NRO.md) |
| Bốn ảnh nhìn thấy trong tin nhắn | [Bảng nhận diện](anh-mau/README.md) | [Bốn bản dựng tham khảo](../tai-lieu/anh-dung-lai/README.md) |
| N · Nghiên cứu phim và NRO | [Gói 01–20](Naruto_NRO_Nghien_cuu_01-20.zip) · 23 văn bản, 2 CSV | [Đối chiếu](../tai-lieu/DOI-CHIEU.md) và [NRO](../tai-lieu/NRO.md) |
| R · Tài liệu sản xuất game | [Gói V1–V11](RY_AI_Game_Studio_V1-V11.zip) · 11 văn bản, 1 CSV | [32 hướng dẫn](../tai-lieu/BO-KY-NANG.md) và [kiểm thử](../kiem-thu/README.md) |

## Bộ ảnh 05 · nhận ngày 24/12/2026

[![Xem nhanh bộ ảnh 05](../bo-tai-nguyen/XEM-NHANH.png)](../bo-tai-nguyen/README.md)

| Mục | Ghi nhận |
|---|---|
| Tệp | Phong-Van.zip, 66.415.820 byte. Ngày 25/12/2026 chủ dự án bảo bỏ phần trùng nên đã gỡ ZIP: cả 491 tệp bên trong đều có sẵn trong kho, đã so SHA-256 từng tệp. Lấy lại nguyên bản bằng `git show 3409a14:input/Phong-Van.zip > Phong-Van.zip`. |
| SHA-256 | `b84fd6239c68ad9063ea732090cb6ac4cf48e4b5f63d12ad631d438b5721a13f` |
| Nguồn | ChatGPT làm cho dự án theo bốn ảnh mẫu của chủ dự án. Tải từ cuộc trò chuyện của chủ dự án theo yêu cầu “tải phong van zip luu github”. |
| Phiên bản | Mốc 05 theo ghi chú trong gói. |
| Quyền dùng | Dùng thử trong dự án. Chưa xác nhận quyền phát hành, đúng như ghi chú trong gói. |
| Bên trong | 491 tệp. 4 cảnh nền 1672 × 941 (học viện, làng, rừng, đêm trăng), 16 hình nhân vật và 16 tư thế, 38 biểu tượng, 22 hiệu ứng × 12 khung, 6 âm thanh, bảng ghép kèm JSON. |
| Nơi dùng | Nguồn hình chính để làm tài nguyên game mới. Chưa ghép vào [bản chơi đơn](../ban-thu/). |

- Nhân vật trong gói đeo đai trán đỏ có hình thoi vàng. Theo [quyết định 04](../tai-lieu/NHAT-KY-CAU-HOI.md) chỉ tốt nghiệp mới được nhận băng trán. Dùng các tư thế này cho giai đoạn sau tốt nghiệp. Học viên cần hình riêng không đeo đai.
- Năm hiệu ứng giấy thử khớp [đối chiếu 01](../tai-lieu/DOI-CHIEU.md): cháy, tách đôi, nhăn, vụn, ướt.
- Gói có mã nguồn để xem và xuất ảnh. Không chạy mã trong ZIP khi chưa rà.

## Bảng nào dùng để tra cứu?

- Hai bảng tập cùng đánh số 1–720 và chưa phân tích. Không cộng thành 1.440 tập. Đã đối chiếu [101 tên từ bảng nhân vật](../tai-lieu/NHAN-VAT-101.csv). Mỗi dòng ghi một chi tiết và nguồn. Có 85 dòng theo tóm tắt chính thức, 7 theo TV Tokyo, 9 chỉ có nguồn cộng đồng cho tên hoặc chi tiết. Cột nhóm giữ nguyên cách phân loại của ZIP, chưa xác nhận toàn bộ lý lịch, ngoại hình, thời kỳ, năng lực hay âm thanh. Không coi là danh sách nhân vật được phép đưa vào game.
- [Tra cứu 41 URL](../tai-lieu/NGUON-WEB.md) và [kết quả từng tập](../tai-lieu/DOI-CHIEU-720.csv) bổ sung cho [danh mục chính](../tai-lieu/tap-phim.json). Đối chiếu số cộng dồn, tên sau khi bỏ khoảng trắng hai đầu, mã đường dẫn và mã phần sau giải mã URL. 17 tiêu đề có khoảng trắng thừa, 11 URL phần dùng %2C thay dấu phẩy. Sau chuẩn hóa khớp 720/720. Không cần sửa mục lục.
- Cột từ khóa được lọc tự động từ tóm tắt tiếng Anh cho tám nhóm. Có thể thiếu hoặc nhầm nghĩa. Bảng hiện có ghi chú từ tóm tắt cho cả 720 tập. Xem [38 ví dụ](../tai-lieu/NGHIEN-CUU-TV.md) và [sáu cặp trùng nguồn, các tên dễ nhầm](../tai-lieu/NGUON-WEB.md). Cột áp cuối ghi nguồn bổ sung nếu có. Cột cuối trỏ tới mục lục TV Tokyo cho 500 tập Shippuden, dùng mã chung 221–720. Chưa xem trọn phim. Không tự điền mốc thời gian, thông số kỹ năng hay trạng thái đã xem.

## Phần áp dụng sau khi rà hai ZIP

N là bộ Naruto NRO, R là RY. Mỗi hàng ghi cách xử lý nguồn. Không chuyển đề xuất thành tính năng đã duyệt.

| Nguồn | Giữ và dùng | Nội dung để riêng |
|---|---|---|
| R01–03, N01, N13 | Truy từ chi tiết phim tới trải nghiệm và bằng chứng. Dùng [bảng đối chiếu](../tai-lieu/DOI-CHIEU.md) và [nghiên cứu NRO](../tai-lieu/NRO.md). | Mốc 20 phút, số lượng nhiệm vụ, cách chia phần theo chủ đề và tên riêng chỉ để tra cứu. ZIP chỉ thống kê truyền hình. Phim bổ trợ của hai loạt giữ ở bảng riêng. |
| R04, N02, N15–17 | Lưu tiêu chí tách máy người chơi, máy chủ và lưu trữ, chú ý mất kết nối. | Godot, Nakama và PostgreSQL là lựa chọn khảo sát. Không lấy 60 FPS, 20–30 Hz, tốc độ hoặc hệ số sát thương làm chuẩn thực đo. Không lấy danh sách 100 hệ thống làm phạm vi. |
| R05, N03–10, N14, N20 | Lưu yêu cầu kiểm vị trí chân, độ rõ, vùng bấm, hiệu ứng, âm thanh, quyền dùng và hiệu năng. | Các bộ ảnh, nhạc, số khung hình, tỷ lệ chibi và bảng kích thước đều cần mẫu và kiểm thử. Không thay sáu ảnh còn thiếu bằng ví dụ. |
| N11–12, N19 và CSV nhân vật | Tách dẫn chứng theo thời kỳ, huyết kế, truyền dạy và rèn luyện. | Không đưa danh sách nhân vật, trùm, biến hình, kỹ năng hoặc tên thương hiệu vào sản phẩm từ bảng nghiên cứu. |
| R06–07, N18, các README, AGENTS và HANDOFF | Dùng một quy trình gốc, 32 hướng dẫn, sáu báo cáo, kiểm kê và kiểm tra lại. | R gợi ý 2 nhân vật và 3 bản đồ, N18 gợi ý 3 và 5, bàn giao còn nêu mẫu nhỏ hơn. Không bộ nào là phạm vi được duyệt. Không cài hàng loạt, không tạo thêm quy trình cạnh tranh. |
| R08, N/SOURCES, hai CSV tập | Ghi kết quả truy cập, mức bằng chứng và nơi tra cứu gốc. | Không nhân đôi mục lục hoặc mặc định liên kết trả 200 là nội dung đã kiểm chứng. |

**Các điểm cần phản biện.** Dùng mọi tài nguyên có nghĩa kiểm kê và xét sự phù hợp. Nếu hai nguồn mâu thuẫn, ưu tiên đính chính mới nhất của chủ dự án và ghi lý do loại khỏi hướng dẫn đang dùng. Không xóa chứng cứ. Không coi mục tiêu tải là kết quả thử. Không thể buộc AI khác tự đọc nếu chưa có quyền truy cập. Bản lưu Git không thể phục hồi dữ liệu chưa từng được đưa vào kho.
