# Tiếp tục dự án · Mốc 0.14

**Bắt đầu ở giai đoạn 01.** Chủ dự án dùng tiếng Việt, muốn được hỏi từng quyết định, chưa cho viết mã sản phẩm mới trước khi làm rõ yêu cầu, phạm vi và kế hoạch. Chưa có tên thương mại, ngày phát hành hay ngân sách đã chốt.

## Điểm tiếp tục

Ngày 23/12/2026, chủ dự án chốt câu 07 và 08. Đợt thử đầu tiên mở tự do cho mọi người, mục tiêu hơn 1.000 người chơi cùng lúc trên toàn thế giới game. Chưa thử tải hoặc mở máy chủ. Câu 09 đã chốt hướng theo phim. Có thể phối hợp trong bài học trước khi lập tổ chính thức sau tốt nghiệp. Xem [nguồn và tình huống mẫu](tai-lieu/LUONG-CHOI.md). Câu 10 còn mở về việc thiếu bạn trong bài tập chung. Chưa quyết định mật độ từng khu, chi phí hay cách đăng nhập.

## Tiếp nhận chỉ với GitHub

**Lời nhắn gợi ý cho AI tiếp theo**

> Mở kho riêng tư `bui84366-glitch/phong-van`, chọn nhánh `codex/phoi-hop-game` và đọc HANDOFF.md trước. Đối chiếu sáu báo cáo, AGENTS.md và YEU-CAU.md ở cùng một commit. Tóm tắt những gì đã duyệt rồi tiếp tục phỏng vấn bằng tiếng Việt từ quyết định còn mở đầu tiên. Không viết mã game trước khi rõ phạm vi và kế hoạch. Không tự gộp vào main.

Quyền truy cập kho riêng, các tài khoản dịch vụ và bản lưu trên trình duyệt không đi theo tệp Markdown. Người tiếp nhận cần quyền đọc kho và chọn đúng nhánh. Nếu chỉ thấy dòng tên dự án trong README, kiểm tra lại nhánh trước khi kết luận mất dữ liệu.

### Có thể lấy trực tiếp từ nhánh làm việc

- [Bản thử](ban-thu/) gồm 17 tệp, có mã chơi đơn, hình, hai phông chữ và giấy phép. Âm thanh, biểu tượng và đối thủ được tạo bằng mã JavaScript. Xem [cách chạy và kiểm thử](kiem-thu/README.md). Hai bài Node và [ba bài kiểm tra tài nguyên](kiem-thu/test-assets.py) đều có trong kho.
- [Hồ sơ yêu cầu](YEU-CAU.md), [đối chiếu phim và game](tai-lieu/DOI-CHIEU.md), [làng và gia tộc](tai-lieu/LANG-VA-GIA-TOC.md), [luồng chơi](tai-lieu/LUONG-CHOI.md), [32 vai trò](tai-lieu/BO-KY-NANG.md) và sáu báo cáo. Đây là điểm xuất phát để tiếp tục giai đoạn 01.

### Tư liệu bổ sung tại 0.14

| Phần bàn giao | Đã có trong kho | Giới hạn |
|---|---|---|
| Hình ảnh | [Bốn bản dựng lại](tai-lieu/anh-dung-lai/README.md) theo bốn mẫu đã xem trong cuộc trò chuyện. Hai hình làng và nhân vật đồng thời thay vai trò của hai bản thử cũ. | Chưa có tệp gốc để sao chép nguyên bản hoặc xác nhận khớp từng điểm ảnh. Không chép đè lên tài nguyên game. |
| Nghiên cứu | [arcs.json](tai-lieu/arcs.json) gồm 9, 29 và 21 phần theo danh mục chính thức. | Dựng lại mục lục. Chưa so được cấu trúc với tệp trên máy cũ. |
| Kiểm tra | [Cách chạy](kiem-thu/README.md) ba phép kiểm trong một tệp thay cho `test_audio.py`, `icons.py` và `check-enemies.js`. | Dùng Chromium với dữ liệu thử. Không có mã gốc hay ảnh chụp từ máy cũ để so sánh. |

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

### Giới hạn khác

Mã commit `45ad900` có trong lịch sử trên GitHub. Tên thẻ `prototype-0.1` chỉ có trên máy ban đầu. Chưa có máy chủ online hoặc tệp thiết kế Figma của dự án.

## Cách tiếp tục trong phiên mới

1. Mở kho riêng tư bui84366-glitch/phong-van trên nhánh [codex/phoi-hop-game](https://github.com/bui84366-glitch/phong-van/tree/codex/phoi-hop-game). Với kết nối ChatGPT, chỉ định rõ `ref=codex/phoi-hop-game` mỗi khi đọc tệp. Đọc [quy tắc](AGENTS.md), [tiến độ](PROJECT_STATUS.md), [yêu cầu](YEU-CAU.md), [việc tiếp theo](TODO.md), [lỗi](BUGS.md), [thay đổi](CHANGELOG.md) và [kiểm thử](TEST_REPORT.md). Dùng `git log -1 --oneline` để xác định commit thực tế.
2. Khi dùng máy mới, có thể chạy `git clone --branch codex/phoi-hop-game https://github.com/bui84366-glitch/phong-van.git`. Nếu đã có bản làm việc, kiểm tra thay đổi chưa lưu và lịch sử trước khi cập nhật. GitHub main ở `fb830c5` chỉ có README. Nhánh làm việc có lịch sử riêng. Không tự gộp nhánh hay ép ghi.
3. Sau kiểm thử và commit, trên đúng nhánh sạch chạy `git push -u origin HEAD:refs/heads/codex/phoi-hop-game`. Đối chiếu `git ls-remote origin refs/heads/codex/phoi-hop-game` với `git rev-parse HEAD`. Chủ dự án cho phép đẩy nhánh làm việc. Không tự gộp vào main, không phát hành. Cập nhật trạng thái kết nối và sáu tệp khi có tiến triển.
4. Dùng [bảng chọn kỹ năng](tai-lieu/BO-KY-NANG.md). Chỉ giao những phần đang cần. Xem [kết nối](tai-lieu/KET-NOI.md) trước khi dùng công cụ. Không tự bật dịch vụ trả phí.
5. Xem [việc còn lại](TODO.md) trước khi hỏi câu 10. Giữ các quyết định 07–09. Không hỏi lại bốn nền tảng hay thay MMO bằng phòng riêng. Sau đó làm rõ lần lượt phạm vi và kế hoạch.

## Những điểm dễ làm sai

- Chủ dự án muốn thế giới và quá trình trưởng thành lấy cảm hứng từ phim. Ngọc Rồng Online là ví dụ tham khảo. Dùng nội dung, nhân vật và âm thanh gốc hoặc tư liệu phù hợp được cung cấp.
- Làng trước gia tộc. Thiên hướng ngẫu nhiên một lần, giữ kín đến thử giấy, có thể học thêm hệ. Chưa chọn thời điểm thử.
- Tổ có ba Hạ nhẫn và một thầy. Đồng đội AI bổ sung chỉ trong cốt truyện. Nội bộ và liên làng là điều kiện riêng. Xem [bảng tình huống](tai-lieu/LUONG-CHOI.md).
- `ban-thu/` là bản web chơi đơn tham chiếu, dữ liệu `phongvan-save-v1` trong trình duyệt. Không di chuyển hoặc xóa dữ liệu người dùng. Sử dụng mã `45ad900` để kiểm tra bản cũ trong bản sao mới. Thẻ prototype-0.1 chỉ có trên máy ban đầu.
- Mốc này không yêu cầu gói tư liệu riêng. Sáu tệp trên cùng nhánh là đầu mối phối hợp. Muốn AI khác đọc trực tiếp, công cụ đó cần quyền đọc kho và phải chọn đúng nhánh.
