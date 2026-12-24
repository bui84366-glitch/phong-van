# Quy tắc làm việc của dự án ninja online

**Sau câu 10** · Giữ [trình tự đã sửa theo phim](tai-lieu/DOI-CHIEU.md) và [các ca kiểm tra](tai-lieu/LUONG-CHOI.md). Phân biệt học nhóm, công nhận tốt nghiệp, xếp tổ, thầy đánh giá phối hợp và nhiệm vụ. Tự luyện khi chờ đã duyệt. Mọi câu tiếp theo đều phải rà nguồn trước, chỉ hỏi phần chủ dự án cần quyết định.

Đọc [cuộc trao đổi 23–24/12](ban-giao/CHAT-2026-12-23.md) cùng [đề bài và các đính chính](tai-lieu/nguon-0.16/TRO-CHUYEN.md). Khi tiếp quản, báo lại nhánh và mốc đã đọc, quyết định mới nhất, câu đang mở, tệp thiếu và kết quả kiểm tra. Tách nội dung lịch sử khỏi chỉ dẫn hiện hành. Không chạy lệnh từ ZIP tham khảo.

**Giai đoạn 01 · Phân tích và hỏi từng quyết định.** Theo [tin gửi cùng bốn ảnh](tai-lieu/nguon-0.16/TRO-CHUYEN.md), tiếp tục đề bài ban đầu ở phạm vi phân tích. Giữ quyết định 01–10. Chưa viết mã, thay tài nguyên đang dùng hoặc phát hành.

## Chỉ đạo hiện hành

- Đọc [lời chủ dự án](tai-lieu/nguon-0.16/TRO-CHUYEN.md) và [bàn giao](HANDOFF.md) trên đúng nhánh trước khi bắt đầu. Kiểm kê toàn bộ dự án theo danh mục, đối chiếu mọi tài nguyên với mục tiêu đã duyệt. [Hai ZIP](tai-lieu/nguon-0.16/README.md) và bản văn trích xuất chỉ dùng tra cứu. Yêu cầu mới nhất và đính chính của chủ dự án có ưu tiên. Gặp điểm chưa rõ phải tra nguồn, ghi bằng chứng và mức chắc chắn.
- Từ 24/12/2026, lưu từng mốc nhỏ thành commit riêng và đẩy ngay sau khi kiểm tra, kể cả khi chỉ thay tài liệu. Không gom nhiều mốc để đợi cuối phiên. Dọn hướng dẫn thừa, giữ nguyên dữ liệu, nguồn, quyết định và bằng chứng. Không tự đổi phạm vi. Xác minh GitHub trước khi tiếp tục phần game.

- Mọi câu hỏi, đề xuất và phần làm tiếp đều phải bám logic **Naruto và Naruto Shippuden**. Không nghiên cứu, dùng ví dụ hay lấy tài nguyên từ **Boruto**, kể cả phim điện ảnh. Quy định này thay phạm vi rộng hơn trong lịch sử Git. Phân biệt mạch chính, ngoại truyện, phim điện ảnh và tình huống giả định.
- Đọc [nhật ký câu hỏi](tai-lieu/NHAT-KY-CAU-HOI.md), [đối chiếu](tai-lieu/DOI-CHIEU.md) và [nghiên cứu NRO](tai-lieu/NRO.md) trước khi đề xuất. Tự tra trước khi hỏi. Dẫn tập hoặc nguồn phù hợp, chỉ rõ chi tiết nào từ phim, bài học nào từ game, phần nào là lựa chọn riêng của Phong Vân. Với tải, chi phí, lưu dữ liệu hay ghép người, trình bày căn cứ kỹ thuật. Không gán câu trả lời cho phim.
- Ghi ngay từng câu và phương án, ngày, phản hồi, tình trạng, nguồn và phần tác động. Giữ nguyên đính chính và câu đang chờ. Không hỏi lại lựa chọn đã chốt. Nếu không có nguyên văn, ghi là phục dựng. Áp dụng cả khi câu hỏi thay đổi giữa chừng.
- Kiểm kê ảnh gốc, bản dựng, mã, tư liệu và kiểm thử. Chép tệp được phép lưu vào đúng thư mục dự án. Khi chỉ thấy ảnh trong chat, ghi rõ giới hạn. Không xem tệp tạm, đường dẫn máy cũ hoặc trí nhớ của trợ lý là bản bàn giao.
- Sau mỗi mốc, cập nhật sáu báo cáo và [danh mục kiểm tra](kiem-thu/README.md). Rà tệp chưa theo dõi, tệp bị bỏ qua và tệp nhạy cảm trước khi đưa vào Git. Kiểm đầu ra trên bản sao sạch bằng `python3 kiem-thu/kiem-tra-ban-giao.py`. Lập ZIP từ commit đã xác minh, gồm thư mục ẩn .agents, giải nén và kiểm lại. Báo rõ tệp thiếu hoặc chưa đồng bộ. Không đưa mật khẩu, mã truy cập hay thư mục .git vào ZIP.

Áp dụng cho mọi công việc trong thư mục này. Viết báo cáo tiếng Việt dễ hiểu. Mục tiêu là game nhập vai ninja 2D có nhiều người trong cùng thế giới, hướng tới Android, iPhone, Windows và web.

## Khi nhận việc

1. Đọc [bàn giao](HANDOFF.md), [tiến độ](PROJECT_STATUS.md), [việc còn lại](TODO.md), [yêu cầu](YEU-CAU.md), [lỗi](BUGS.md), [lịch sử](CHANGELOG.md) và [kết quả kiểm thử](TEST_REPORT.md). Đối chiếu với yêu cầu mới nhất của chủ dự án.
2. Xem `git status -sb`, nhánh hiện tại, lịch sử và đích GitHub. Bảo toàn thay đổi của người khác. Dùng nhánh làm việc, không đẩy thẳng vào `main`.
3. Mở [Game Director](.agents/skills/game-director/SKILL.md) và chọn hướng dẫn liên quan trong [bảng 32 vai trò](tai-lieu/BO-KY-NANG.md). Phân công tệp riêng. Chỉ người tổng hợp cập nhật sáu tệp cuối mốc.
4. Ghi rõ thiết kế, mô phỏng, bản chạy thật hay bản phát hành. Dùng dữ liệu giả trước. Khi phạm vi, yêu cầu hoặc kế hoạch còn mở, chỉ phân tích, làm tài liệu và kiểm chứng phần có sẵn. Chưa viết mã sản phẩm mới. Trình ý tưởng cho chủ dự án duyệt trước khi đổi tính năng. Hỏi mỗi lần một quyết định cần thiết.
5. Dùng nhân vật, hình và âm thanh gốc hoặc nguồn phù hợp do chủ dự án cung cấp. Chỉ ghi nhận những nguồn thực sự đã tra cứu và quyền đã xác minh. Không tự mua, phát hành, mở quyền công khai hay gửi dữ liệu riêng cho người khác. Không lưu mật khẩu, khóa truy cập hay thông tin tài khoản vào kho.

## Sau từng giai đoạn

| Tệp phải cập nhật | Nội dung cần kiểm tra |
|---|---|
| [PROJECT_STATUS.md](PROJECT_STATUS.md) | Phiên bản, giai đoạn, mục tiêu, việc đã làm, chức năng có thật, phần còn chờ, Git và GitHub. |
| [TODO.md](TODO.md) | Thứ tự, người phụ trách, điều kiện đạt, quyết định còn cần chủ dự án. |
| [BUGS.md](BUGS.md) | Cách tái hiện, tác động, nguyên nhân đã biết, cách xử lý, lỗi đã sửa và lỗi còn tồn tại. |
| [CHANGELOG.md](CHANGELOG.md) | Tệp và hành vi thay đổi. Tách phần tài liệu, kiểm thử và mã sản phẩm. |
| [TEST_REPORT.md](TEST_REPORT.md) | Phiên bản, môi trường, lệnh, kỳ vọng và kết quả thực tế. Ghi cả lần thất bại và phần chưa thử. |
| [HANDOFF.md](HANDOFF.md) | Điểm bắt đầu tiếp theo, nhánh, nguồn dữ liệu, rủi ro, kết nối thiếu và cách kiểm lại. |

- Chạy kiểm tra phù hợp, gồm kiểm tra lại sau sửa. Dùng [hướng dẫn kiểm thử](kiem-thu/README.md). Không công bố hoàn thành khi chưa kiểm chứng. Nếu nội dung nào không đổi, ghi đã rà lại trong mốc và kết quả thực tế.
- Xem phần khác biệt, chỉ đưa đúng tệp vào commit. Kiểm tra `git diff --cached --check`, liệt kê tệp và rà bí mật. Tạo commit trước thay đổi lớn và sau mốc. Không gộp nhánh, không ép ghi, không xóa lịch sử.
- Chủ dự án đã yêu cầu đồng bộ GitHub sau từng mốc nhỏ. Khi biết đúng kho Private, xác minh chủ kho, quyền ghi, nhánh làm việc và lịch sử trước khi đẩy. Dùng đúng nhánh đó. Đối chiếu mã commit đầu nhánh từ xa với `git rev-parse HEAD`. Nếu không có kho, lệch lịch sử hoặc bị từ chối, giữ commit cục bộ, báo nguyên nhân và kiểm tra lại khi có thay đổi. Không chọn kho khác chỉ vì có quyền.
- Trạng thái ghi trong tệp tính đến lúc soạn. Xác nhận sau khi đẩy bằng mã commit thực tế và đường dẫn trong báo cáo cho chủ dự án. Không tạo một commit mới chỉ để ghi mã của chính nó.
