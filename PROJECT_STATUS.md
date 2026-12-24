# Tiến độ 0.18.1 · Giai đoạn 01 · 24/12/2026

**0.18.1 · Lưu trước khi làm tiếp.** Nhánh `codex/phoi-hop-game` tại `c1acc2d` khớp GitHub trước mốc. Đã so ZIP 0.15, hai gói nguồn và [hai phần lịch sử](ban-giao/CHAT-2026-12-23.md). Đã bổ sung dẫn chứng [NRO](tai-lieu/NRO.md). Chưa đổi chức năng hoặc mã. Kiểm mã từ xa và bản tải lại sau khi đẩy.

**Giai đoạn 01 · Phân tích và hỏi từng quyết định.** Theo [tin gửi cùng bốn ảnh](tai-lieu/nguon-0.16/TRO-CHUYEN.md), tiếp tục đề bài ban đầu ở phạm vi phân tích. Giữ quyết định 01–09. Chưa viết mã, thay tài nguyên đang dùng hoặc phát hành.

| Phần việc | Kết quả |
|---|---|
| Mục tiêu mốc này | Nhận diện mẫu, xác định khó khăn của học viên khi thiếu bạn và tách căn cứ phim khỏi quyết định online. |
| Đã chốt | Android, iPhone, Windows, web. Làng trước gia tộc, thiên hướng kín, bài chung ở học viện, lập tổ sau tốt nghiệp, hợp tác tùy nhiệm vụ. Thử mở tự do với mục tiêu hơn 1.000 người thật đồng thời trên toàn thế giới. [Yêu cầu](YEU-CAU.md). |
| Đã kiểm | [Hai ZIP](tai-lieu/nguon-0.16/README.md), 41 URL, [720 ghi chú từ tóm tắt](tai-lieu/nguon-0.16/DOI-CHIEU-720.csv), [101 tên](tai-lieu/nguon-0.16/NHAN-VAT-101.csv), 38 phần, 10 phim và 9 mục bổ trợ ở mức danh mục, [NRO](tai-lieu/NRO.md), [32 hướng dẫn đã rà theo từng vai trò](tai-lieu/BO-KY-NANG.md) và [bản chơi đơn](TEST_REPORT.md). Chưa xem trọn phim hay chơi trực tiếp NRO. |
| Chạy được | Web chơi đơn 45ad900. Giữ nguyên mã. Chưa có máy chủ, tài khoản, đồng bộ nhiều người, đo tải hoặc bản cài điện thoại và Windows. Chưa phát hành. |
| GitHub | Kho riêng [codex/phoi-hop-game](https://github.com/bui84366-glitch/phong-van/tree/codex/phoi-hop-game) đã xác nhận fe26dff chứa hồ sơ nhận diện, chưa có tệp ảnh gửi mới. [Lịch sử từng mốc](https://github.com/bui84366-glitch/phong-van/commits/codex/phoi-hop-game). |
| Còn thiếu | [Tệp của bốn ảnh đã xem](tai-lieu/anh-mau/README.md), [hai ảnh AI và tệp máy cũ](HANDOFF.md), chi phí, lịch, phạm vi tối thiểu, kế hoạch và công nghệ. [Lỗi mở](BUGS.md). |
| Điểm dừng | Chờ ZIP ảnh để lưu nguyên bản và [câu 10](tai-lieu/NHAT-KY-CAU-HOI.md) về quyền tự luyện trong lúc thiếu bạn. Hai việc độc lập. |

## Đối chiếu toàn bộ yêu cầu của phiên

Số nguyên tắc và giai đoạn theo [tin gốc và các đính chính](tai-lieu/nguon-0.16/TRO-CHUYEN.md). Đây là kiểm tra mức đáp ứng trong đợt bàn giao 0.17. Các bước phát triển sau vẫn chưa được thực hiện cho game mới.

| Yêu cầu | Bằng chứng và giới hạn |
|---|---|
| Mẫu dự án, tám vai trò, 24 giai đoạn | [Yêu cầu](YEU-CAU.md) giữ lựa chọn đã duyệt, tên phát hành và ngân sách còn mở. [32 hướng dẫn](tai-lieu/BO-KY-NANG.md) có kết quả rà từng vai trò. [Dịch vụ](tai-lieu/KET-NOI.md) cần quyền riêng. |
| 1–5, 20–22, 24 · Giữ mục tiêu, không tự làm game | [Nhật ký](tai-lieu/NHAT-KY-CAU-HOI.md) ghi quyết định và đính chính. Đã tách [đề xuất từ ZIP](tai-lieu/nguon-0.16/README.md) khỏi yêu cầu đã chốt. Bản cũ chỉ làm đối chứng. Chưa hỏi tiếp. |
| 6–13, 23 · Chia mốc, kiểm tra, lưu và bảo vệ dữ liệu | [Nhật ký thay đổi](CHANGELOG.md) và [cách kiểm gói](kiem-thu/README.md). Hai ZIP gốc giữ nguyên. Dùng nhánh riêng. Không đưa dữ liệu người chơi lên GitHub. Bước kết nối dữ liệu thật chưa áp dụng. |
| 14–19, 25–27 · Bằng chứng, tiến độ, bàn giao | Sáu báo cáo, [kiểm thử](TEST_REPORT.md), [lỗi còn mở](BUGS.md), [tệp thiếu](HANDOFF.md). Muốn phục hồi đúng bản cũ cần tệp gốc từ máy cũ hoặc bản sao khác. Không thể phục hồi nguyên văn 01–06 chỉ từ bản tóm lược. |
| 28–30 · Chất lượng, chi phí, phát hành | Chưa phát hành, chưa chi tiền. [Đối chiếu phim và game](tai-lieu/DOI-CHIEU.md) phân biệt điều đã xác nhận và phần chưa đo. Chưa thể kết luận giống phim về từng cảnh, âm thanh hoặc hoạt ảnh. |
| Nghiên cứu và tiếp quản | Hai loạt đã chọn và phim bổ trợ, loại Boruto. Đánh dấu nguồn cộng đồng, nguồn chưa truy cập và phần chưa xem trực tiếp. AI sau cần quyền đọc kho và chọn đúng nhánh. |
