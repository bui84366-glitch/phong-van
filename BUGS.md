# Lỗi và trở ngại · 0.20

**0.20 · Đã sửa trong hồ sơ.** Luồng cũ đi thẳng từ tốt nghiệp hoặc xếp tổ đến nhận nhiệm vụ. Đã bổ sung công nhận tốt nghiệp, thầy kiểm tra phối hợp và phân công liên làng. Sửa cách đọc R03 về Naruto 158–160 và ghi nguồn tiếng Nhật để phân biệt Shippuden 317–318. Giữ nguyên nguồn gốc.

**Còn khác ở bản chơi đơn.** Tạo nhân vật, thử đổi hệ, nhận băng trán và theo dõi hạng sau các nhiệm vụ. Bản 45ad900 cho đổi hệ, phát băng quá sớm và thăng cấp theo tiến độ truyện. Chưa sửa mã. Khi được phép phát triển, kiểm lại Q01 và Q04–Q06 trong [luồng chơi](tai-lieu/LUONG-CHOI.md).

**0.19** · Đã sửa trạng thái câu 10 trong hồ sơ đang dùng. Quyết định cho tự luyện giải quyết một phần nguy cơ đứng chờ. Chưa biết thời gian chờ thực tế hoặc việc chuyển sang bài chung có gây gián đoạn hay không.

**0.18.1** · Đã bổ sung bản ZIP 0.15 và phần chat còn đọc được vào nhánh mới. Còn thiếu nguyên văn hỏi đáp 01–06 trên máy cũ, bốn ảnh mẫu dạng tệp, hai ảnh thử và các tệp cũ trong [bàn giao](HANDOFF.md). Bốn bản dựng không chứng minh đã tìm thấy các bản gốc.

## Đang mở

Mốc 0.18 chưa sửa mã game. Nguy cơ chờ lâu ở học viện là giả thuyết sản phẩm, chưa được ghi thành lỗi chạy.

Rà đồng bộ sau 1393e25 không phát hiện mốc Git nào bị thiếu. Các tệp máy cũ chưa từng ghi vào kho vẫn thuộc ASSET-01.

| Mã | Cách gặp và ảnh hưởng | Cách xử lý và điều kiện đóng |
|---|---|---|
| GH-02 | GitHub Actions trả về 0 quy trình. API đọc cấu hình quyền trả HTTP 403. | Quyền đọc và ghi mã nguồn vẫn hoạt động. Chưa xác minh quyền quản trị Actions và chưa chạy tự động. |
| UX-01 | Kiểm chữ trắng ở hai màu thành phần của thanh máu và chakra cho kết quả thấp hơn 4,5 trên 1. Có nguy cơ khó đọc chữ nhỏ. | Chưa xác định lỗi hiển thị của toàn thanh vì có viền và nền nhiều màu. Kiểm trên cảnh sáng, tối, thanh gần cạn và đầy. Nếu cần, đề xuất nền chữ ổn định rồi đo lại sau khi duyệt. |
| ASSET-01 | Xem được [4 mẫu gửi lại](tai-lieu/anh-mau/README.md) nhưng chưa có tệp để kiểm mã. Hai ảnh AI thử cũ và các tệp máy cũ vẫn thiếu. | Chờ đúng bản gốc để đối chiếu. Không đổi tên ảnh dựng thành ảnh gốc. |
| DOC-05 | Thiếu nguyên văn các trao đổi 01–06. | Đã ghi rõ phần phục dựng và lưu các tin mới. Chỉ bổ sung khi có bản gốc. |
| SRC-02 | 9/101 dòng có chi tiết mới dựa vào nguồn cộng đồng. Cách ghi C và Cee còn cần kiểm. | Giữ nhãn nguồn, không đồng nhất người chỉ vì trùng tên. Xem [bảng 101 tên](tai-lieu/nguon-0.16/NHAN-VAT-101.csv). |

## Đã xử lý về tài liệu

- SRC-03 · Yagura trong Naruto 196 là danh tính giả của Genho. Đã tách khỏi Thủy ảnh được nêu ở Shippuden 456. Bản Anh của Shippuden 242 dùng Akatsuki thay vì Akatsuchi. Đã đối chiếu tên theo bản Nhật.

- SRC-01 · Khi so 720 tóm tắt Anh, có sáu cặp trùng, một bản ghép câu và hai tên dễ nhầm. [Đã đối chiếu tiếng Nhật](tai-lieu/nguon-0.16/NGUON-WEB.md) và ghi riêng vào CSV. Mã 689 có quá ít chi tiết để kết luận. Năm URL gốc vẫn chưa đọc trực tiếp được.

- DOC-07 · Bản 0229fbd từng chỉ dẫn hỏi tiếp sau khi đồng bộ. Đã thay theo đính chính mới để AI dừng ở kiểm tra và bàn giao.

- DOC-06 · Hướng dẫn lặp và trạng thái kết nối cũ dễ gây nhầm. Đã rút gọn bàn giao, gỡ việc đã xong khỏi TODO và tách [kết nối hiện tại](tai-lieu/KET-NOI.md) khỏi lịch sử.
- Lịch sử xử lý GH-01, FIG-01, UIP-01 và DOC-01 đến DOC-04 ở [bản 2594351](https://github.com/bui84366-glitch/phong-van/blob/25943512b5095bd10994d2d94f7c3dbb1a46842f/BUGS.md) và [nhật ký thay đổi](CHANGELOG.md). Khác biệt luật chơi của bản cũ được ghi ở [đối chiếu](tai-lieu/DOI-CHIEU.md). Chưa sửa mã sản phẩm.
