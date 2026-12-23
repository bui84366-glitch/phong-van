# Quy tắc làm việc của dự án ninja online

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
- Chủ dự án đã yêu cầu đồng bộ GitHub sau từng giai đoạn. Khi biết đúng kho Private, xác minh chủ kho, quyền ghi, nhánh làm việc và lịch sử trước khi đẩy. Dùng đúng nhánh đó. Đối chiếu mã commit đầu nhánh từ xa với `git rev-parse HEAD`. Nếu không có kho, lệch lịch sử hoặc bị từ chối, giữ commit cục bộ, báo nguyên nhân và kiểm tra lại khi có thay đổi. Không chọn kho khác chỉ vì có quyền.
- Trạng thái ghi trong tệp tính đến lúc soạn. Xác nhận sau khi đẩy bằng mã commit thực tế và đường dẫn trong báo cáo cho chủ dự án. Không tạo một commit mới chỉ để ghi mã của chính nó.
