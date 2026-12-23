# Tiếp tục dự án · Mốc 0.13

**Bắt đầu ở giai đoạn 01.** Chủ dự án dùng tiếng Việt, muốn được hỏi từng quyết định, chưa cho viết mã sản phẩm mới trước khi làm rõ yêu cầu, phạm vi và kế hoạch. Chưa có tên thương mại, ngày phát hành hay ngân sách đã chốt.

## Điểm tiếp tục

Ngày 23/12/2026, chủ dự án chốt câu 07 và 08. Đợt thử đầu tiên mở tự do cho mọi người, mục tiêu hơn 1.000 người chơi cùng lúc trên toàn thế giới game. Chưa thử tải hoặc mở máy chủ. Tiếp tục từ [câu 09](tai-lieu/LUONG-CHOI.md) về hoạt động chung đầu tiên. Chưa quyết định mật độ từng khu, chi phí hay cách đăng nhập.

## Tiếp nhận chỉ với GitHub

**Lời nhắn gợi ý cho AI tiếp theo**

> Mở kho riêng tư `bui84366-glitch/phong-van`, chọn nhánh `codex/phoi-hop-game` và đọc HANDOFF.md trước. Đối chiếu sáu báo cáo, AGENTS.md và YEU-CAU.md ở cùng một commit. Tóm tắt những gì đã duyệt rồi tiếp tục phỏng vấn bằng tiếng Việt từ quyết định còn mở đầu tiên. Không viết mã game trước khi rõ phạm vi và kế hoạch. Không tự gộp vào main.

Quyền truy cập kho riêng, các tài khoản dịch vụ và bản lưu trên trình duyệt không đi theo tệp Markdown. Người tiếp nhận cần quyền đọc kho và chọn đúng nhánh. Nếu chỉ thấy dòng tên dự án trong README, kiểm tra lại nhánh trước khi kết luận mất dữ liệu.

### Có thể lấy trực tiếp từ nhánh làm việc

- [Bản thử](ban-thu/) gồm 17 tệp, có mã chơi đơn, hình, hai phông chữ và giấy phép. Âm thanh, biểu tượng và đối thủ được tạo bằng mã JavaScript. Xem [cách chạy và kiểm thử](kiem-thu/README.md). Hai bài Node nằm trong kho.
- [Hồ sơ yêu cầu](YEU-CAU.md), [đối chiếu phim và game](tai-lieu/DOI-CHIEU.md), [làng và gia tộc](tai-lieu/LANG-VA-GIA-TOC.md), [luồng chơi](tai-lieu/LUONG-CHOI.md), [32 vai trò](tai-lieu/BO-KY-NANG.md) và sáu báo cáo. Đây là điểm xuất phát để tiếp tục giai đoạn 01.

### Kiểm kê khi nhận lại từ 31f296d

Đủ 68 tệp gồm 9 tài liệu ở gốc, 32 hướng dẫn, 5 tài liệu chuyên đề, 5 tệp kiểm thử và 17 tệp bản chơi đơn. Trong bản chơi đơn có HTML, CSS, 8 tệp JavaScript và 7 tài nguyên sau.

| Tệp trong ban-thu/assets | Nội dung đã kiểm tra |
|---|---|
| hero.png | 1448 × 1086, có kênh trong suốt |
| village.png | 1672 × 941, cảnh làng đang dùng |
| land.png và moon.png | Mỗi ảnh 1182 × 1330 |
| Bold.ttf và Medium.ttf | Be Vietnam Pro ExtraBold 800 và SemiBold 600 theo thông tin bên trong. Khi thay phông cần đối chiếu độ đậm thực tế. |
| OFL.txt | Giấy phép SIL Open Font License 1.1 của phông chữ. Quyền sử dụng hình ảnh khi phát hành cần được kiểm tra riêng. |

Cả bốn ảnh và hai phông đã tải trong Chromium. Kích thước giống nhau chưa chứng minh hai ảnh là cùng tệp. Xem [kết quả kiểm thử](TEST_REPORT.md).

### Ngoài kho theo mốc 0.12.2, chưa có trong bản sao 0.13

| Mục | Phạm vi sử dụng |
|---|---|
| Bốn ảnh gốc do chủ dự án gửi | Mục 3 trong YEU-CAU.md mô tả phong cách. Chưa có bốn tệp gốc trong Git. Chỉ cần lấy lại khi cần đối chiếu trực tiếp. |
| Hai ảnh AI chưa tích hợp | Cảnh làng hoa anh đào 1672×941 và bảng nhân vật chibi 1254×1254 ở máy ban đầu. Không dùng thay cho bốn ảnh gốc hoặc tự thay tài nguyên đang chạy. |
| Mục lục nghiên cứu chi tiết | Tệp cục bộ `arcs.json` liệt kê 59 phần truyện. Nguồn chính và tổng hợp ba loạt phim đã có trong DOI-CHIEU.md. |
| Bài kiểm phụ và ảnh chụp thử | `test_audio.py`, `icons.py`, `check-enemies.js` cùng một số ảnh và tệp tạm chỉ có trên máy ban đầu. Kết quả ở TEST_REPORT.md. Chưa thể chạy lại ba bài này chỉ bằng GitHub. |
| Thẻ Git cục bộ | Mã commit `45ad900` đã có trong lịch sử trên GitHub, dù tên thẻ `prototype-0.1` chưa được đẩy. |

Các mục trên không cần thiết để chạy bản chơi đơn hay tiếp tục phỏng vấn. Bản game online, máy chủ và tệp thiết kế Figma của dự án chưa được tạo trong đợt này.

## Cách tiếp tục trong phiên mới

1. Mở kho riêng tư bui84366-glitch/phong-van trên nhánh [codex/phoi-hop-game](https://github.com/bui84366-glitch/phong-van/tree/codex/phoi-hop-game). Với kết nối ChatGPT, chỉ định rõ `ref=codex/phoi-hop-game` mỗi khi đọc tệp. Đọc [quy tắc](AGENTS.md), [tiến độ](PROJECT_STATUS.md), [yêu cầu](YEU-CAU.md), [việc tiếp theo](TODO.md), [lỗi](BUGS.md), [thay đổi](CHANGELOG.md) và [kiểm thử](TEST_REPORT.md). Dùng `git log -1 --oneline` để xác định commit thực tế.
2. Khi dùng máy mới, có thể chạy `git clone --branch codex/phoi-hop-game https://github.com/bui84366-glitch/phong-van.git`. Nếu đã có bản làm việc, kiểm tra thay đổi chưa lưu và lịch sử trước khi cập nhật. GitHub main ở `fb830c5` chỉ có README. Nhánh làm việc có lịch sử riêng. Không tự gộp nhánh hay ép ghi.
3. Sau kiểm thử và commit, trên đúng nhánh sạch chạy `git push -u origin HEAD:refs/heads/codex/phoi-hop-game`. Đối chiếu `git ls-remote origin refs/heads/codex/phoi-hop-game` với `git rev-parse HEAD`. Chủ dự án cho phép đẩy nhánh làm việc. Không tự gộp vào main, không phát hành. Cập nhật trạng thái kết nối và sáu tệp khi có tiến triển.
4. Dùng [bảng chọn kỹ năng](tai-lieu/BO-KY-NANG.md). Chỉ giao những phần đang cần. Xem [kết nối](tai-lieu/KET-NOI.md) trước khi dùng công cụ. Không tự bật dịch vụ trả phí.
5. Hỏi câu 09 nếu chưa có đáp án. Giữ các quyết định 07 và 08. Không hỏi lại bốn nền tảng hay thay MMO bằng phòng riêng. Sau đó làm rõ lần lượt phạm vi và kế hoạch.

## Những điểm dễ làm sai

- Chủ dự án muốn thế giới và quá trình trưởng thành lấy cảm hứng từ phim. Ngọc Rồng Online là ví dụ tham khảo. Dùng nội dung, nhân vật và âm thanh gốc hoặc tư liệu phù hợp được cung cấp.
- Làng trước gia tộc. Thiên hướng ngẫu nhiên một lần, giữ kín đến thử giấy, có thể học thêm hệ. Chưa chọn thời điểm thử.
- Tổ có ba Hạ nhẫn và một thầy. Đồng đội AI bổ sung chỉ trong cốt truyện. Nội bộ và liên làng là điều kiện riêng. Xem [bảng tình huống](tai-lieu/LUONG-CHOI.md).
- `ban-thu/` là bản web chơi đơn tham chiếu, dữ liệu `phongvan-save-v1` trong trình duyệt. Không di chuyển hoặc xóa dữ liệu người dùng. Sử dụng mã `45ad900` để kiểm tra bản cũ trong bản sao mới. Thẻ prototype-0.1 chỉ có trên máy ban đầu.
- Mốc này không yêu cầu gói tư liệu riêng. Sáu tệp trên cùng nhánh là đầu mối phối hợp. Muốn AI khác đọc trực tiếp, công cụ đó cần quyền đọc kho và phải chọn đúng nhánh.
