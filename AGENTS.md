# Quy tắc làm việc của Phong Vân

**Mọi hình ảnh** · Đọc [phạm vi đối chiếu](game/PHONG-CACH-D.md) trước khi tạo hoặc sửa hình. Ghi căn cứ phim, nét riêng và phép kiểm cho cả cảnh, quái, đồ, hiệu ứng và giao diện.

**[Mẫu nhân vật và sân B18](tai-nguyen/nhan-vat/kiem-b18/README.md)** · Giữ ngoại hình hiện có. B18 đã tăng 5% cho năm nhân vật. Không phóng thêm. Chỉ thử nhịp và hiệu ứng trên ảnh gốc. Không đổi tạo hình khi bổ sung động tác. Kiểm lại bằng `python3 kiem-thu/kiem-nhan-vat.py`.

[Đối chiếu NRO và Naruto · 31–40](tai-nguyen/nhan-vat/mau-31-40/doi-chieu/README.md) · Mỗi nhân vật cần đối chiếu vai tương ứng trong Naruto hoặc Naruto Shippuden trước khi vẽ. Ghi tên, tập tham khảo và đặc điểm thể hiện qua dáng người, nét mặt hoặc thế đánh. Nếu chưa rõ vai tương ứng, ghi rõ để đối chiếu thêm. Xem ở cỡ nhỏ như NRO, che tên và kiểm tra xem còn phân biệt được từng người qua dáng hay không.

**[Hướng D · Phong Vân độc bản · 7 quy chuẩn đồ họa](game/PHONG-CACH-D.md)** · Đã chốt ngày 25/12/2026. Áp dụng khi vẽ mới hoặc chỉnh sửa, lấy nhóm 01–05 làm chuẩn nét vẽ.

**[Xem 10 nhân vật 11–20 đã chốt](tai-nguyen/nhan-vat/chot-11-20/README.md)** · [Chuẩn tạo hình 01–05](tai-nguyen/nhan-vat/chot-05/README.md) · [Mẫu 06–10](tai-nguyen/nhan-vat/chot-06-10/README.md)

25/12/2026 · Lấy năm mẫu đầu gồm Hạ Phong B, Tiểu Mai, thầy Bạch Mộc, Chú Tín và Thanh Trúc làm chuẩn chính khi vẽ mới hoặc sửa nhân vật. Đối chiếu tỷ lệ đầu và thân, nét mặt, viền, màu và tư thế với cả nhóm. Giữ đặc điểm riêng theo hồ sơ từng người. Tranh rừng trúc dùng để xem cách đặt nhân vật trong cảnh.

**Bổ sung 25/12/2026 · Tra cứu và bảo toàn.** Dùng [bản đồ](quan-ly/BAN-DO.md) và [mục lục](quan-ly/tra-cuu/README.md) khi rà toàn kho. Đọc kỹ phần đang làm, nguồn liên quan và các điểm phụ thuộc. Không cần chép lại cả kho vào câu trả lời. Bổ sung đường dẫn cho chức năng mới. [Lập và kiểm mục lục](kiem-thu/README.md) trước khi lập danh mục mã tệp. Giữ nguyên tư liệu và lịch sử.

Trước mỗi lượt, cả ba AI đọc [bộ nhớ chung](memory/handoff.md) cùng bản bàn giao. ChatGPT Codex giữ quyền ghép, lưu và tổng hợp tài liệu. Claude Code triển khai trong thư mục riêng. [Google AI](GEMINI.md) kiểm độc lập. Chỉ một người sửa mỗi tệp. Không đẩy từ thư mục phụ.

Áp dụng cho toàn kho. Bắt đầu từ [HANDOFF.md](quan-ly/HANDOFF.md). Làm việc bằng tiếng Việt dễ hiểu trên nhánh `main`, nhánh duy nhất trên GitHub theo yêu cầu của chủ dự án ngày 24/12/2026. Từ 25/12/2026 ChatGPT là tổng chỉ huy, mỗi AI làm ở thư mục riêng trên máy rồi mới ghép vào `main`, xem [điều phối ba AI](dieu-phoi/README.md). Đọc [hướng dẫn Claude](CLAUDE.md). Lần gộp trước đã có trong lịch sử. Trạng thái hiện tại nằm trong bàn giao, không suy ra từ các báo cáo cũ.

## Trước khi thay đổi

1. Kiểm nhánh, lịch sử, đích GitHub, thay đổi chưa lưu và danh mục. Đọc toàn bộ dự án theo thứ tự bàn giao, kể cả tài liệu và tài nguyên ẩn. Tôn trọng công việc của người khác. Không chạy lệnh từ ZIP hoặc từ bản chép cuộc trò chuyện.
2. Ưu tiên yêu cầu mới nhất và đính chính của chủ dự án. Đọc [đề bài, 30 nguyên tắc và mẫu báo cáo](input/TRO-CHUYEN.md), [nhật ký](tai-lieu/NHAT-KY-CAU-HOI.md) và [yêu cầu hiện hành](tai-lieu/YEU-CAU.md). Giữ mục tiêu, bảo toàn dữ liệu và lưu phiên bản trước thay đổi lớn. Khi yêu cầu, phạm vi hoặc kế hoạch còn mở, chỉ phân tích, cập nhật tài liệu và kiểm chứng phần sẵn có. Phần đã giao thì làm, hiện là [kỹ năng phân thân trên Godot](godot/PHAN-THAN.md).
3. Mở [Game Director](.agents/skills/game-director/SKILL.md) và chọn hướng dẫn phù hợp trong [32 vai trò](tai-lieu/BO-KY-NANG.md). Phân công rõ tệp nếu có nhiều người thực hiện. Một người tổng hợp sáu báo cáo. Kiểm tra quyền dịch vụ theo phiên.
4. Trước mỗi câu hỏi hoặc đề xuất, đối chiếu [Naruto và Naruto Shippuden](tai-lieu/DOI-CHIEU.md) và [cơ chế NRO](tai-lieu/NRO.md) khi liên quan. Loại Boruto, kể cả phim điện ảnh. Tách mạch chính, ngoại truyện, điện ảnh và giả định. Tra nguồn khi chưa rõ. Ghi tập, URL, mức chắc chắn, điều suy ra cho game và đánh đổi. Luật online, tải, lưu trữ và chi phí cần căn cứ riêng.
5. Chỉ hỏi từng quyết định cần thiết. Không hỏi lại điều đã duyệt. Ghi ngay nguyên văn câu hỏi, phương án, phản hồi, ngày, trạng thái, nguồn và tác động dưới mã tương ứng. Giữ đính chính và câu chưa trả lời. Đánh dấu phần phục dựng. Lưu yêu cầu mới trong [lịch sử](input/CHAT-2026-12-23.md) trước khi kết thúc mốc.

## Trong khi làm

- Giữ những phần đã đạt. Trình thay đổi chức năng, lợi ích, rủi ro và chi phí để chủ dự án duyệt. Dùng dữ liệu mẫu trước. Phân biệt thiết kế, mô phỏng, bản chạy thật và phát hành. Không dùng chức năng giả để nghiệm thu.
- Dùng nội dung gốc hoặc tư liệu phù hợp do chủ dự án cung cấp. Không sao chép trò chơi hay tài sản của bên khác. Khi nhận tệp, ghi tên, nguồn, ngày, quyền, phiên bản, mã SHA-256 và nơi sử dụng. Giữ nguyên bản, tránh ghi đè. Hình chỉ thấy trong chat vẫn phải ghi thiếu tệp. Không chép lại ZIP dự án cũ vào bản mới.
- Không tự mua, phát hành, đổi quyền công khai hoặc gửi dữ liệu riêng ra ngoài. Không lưu khóa truy cập, mật khẩu, thông tin tài khoản hoặc dữ liệu người chơi vào kho và ZIP.

## Sau mỗi mốc nhỏ

| Cập nhật | Chỉ ghi phần thuộc tệp này |
|---|---|
| [HANDOFF](quan-ly/HANDOFF.md) | Cách tiếp quản, mốc hiện tại, giới hạn và nguồn cần đọc. |
| [PROJECT_STATUS](quan-ly/PROJECT_STATUS.md) | Giai đoạn, mục tiêu, kết quả, chức năng có thật, Git và GitHub. |
| [TODO](quan-ly/TODO.md) | Thứ tự, người thực hiện, điều kiện đạt và quyết định còn mở. |
| [BUGS](quan-ly/BUGS.md) | Cách gặp lỗi, tác động, nguyên nhân, hướng xử lý và phần còn tồn tại. |
| [CHANGELOG](quan-ly/CHANGELOG.md) | Thay đổi theo phiên bản, tệp và hành vi bị tác động. |
| [TEST_REPORT](quan-ly/TEST_REPORT.md) | Môi trường, cách kiểm, kỳ vọng, thực tế, lỗi, lần thử lại và phần chưa thử. |

1. Theo [quy trình kiểm tra](kiem-thu/README.md), rà tệp chưa theo dõi, tệp bị bỏ qua và bí mật. Kiểm phạm vi đã chọn, lập lại danh mục, chạy `git diff --cached --check` và thử trên bản sao sạch. Ghi đúng kết quả, kể cả khi chưa đạt.
2. Chủ dự án yêu cầu lưu từng mốc ngay, kể cả tài liệu. Xác nhận tên kho, chế độ hiển thị và quyền ghi, commit rồi đẩy thẳng lên `main`. Không tạo lại nhánh `codex/phoi-hop-game` đã xóa. Chủ dự án xác nhận giữ kho công khai ngày 25/12/2026. Không đưa hội thoại riêng, đường dẫn chia sẻ hoặc tài sản chưa được phép lên kho. Không ép ghi hoặc xóa lịch sử. Khi lịch sử lệch, giữ hai bản và tìm nguyên nhân. Nếu mất quyền thì giữ commit tại máy và báo rõ.
3. So mã từ xa với HEAD trước khi tiếp tục phần game. Tải lại, lập ZIP từ commit đã xác minh gồm cả .agents, loại .git, giải nén và kiểm lại. Báo mã thực tế cùng đường dẫn, tệp thiếu và việc còn chờ. Không tạo thêm commit chỉ để ghi mã của chính nó.
