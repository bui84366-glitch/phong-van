# Tiếp tục dự án · Mốc 0.15

**Bắt đầu ở giai đoạn 01.** Chủ dự án dùng tiếng Việt, muốn được hỏi từng quyết định, chưa cho viết mã sản phẩm mới trước khi làm rõ yêu cầu, phạm vi và kế hoạch. Chưa có tên thương mại, ngày phát hành hay ngân sách đã chốt.

## Lời nhắn cho AI tiếp nhận

> Mở kho riêng tư `bui84366-glitch/phong-van`, nhánh `codex/phoi-hop-game`. Đọc HANDOFF.md, AGENTS.md và tai-lieu/NHAT-KY-CAU-HOI.md trước khi hỏi. Chỉ nghiên cứu Naruto, Naruto Shippuden và tác phẩm bổ trợ thuộc hai loạt trên. Không nghiên cứu hoặc dùng Boruto, kể cả phim điện ảnh. Mọi phần tiếp theo và mọi câu hỏi đều phải bám logic phim. Tham khảo Ngọc Rồng Online về cách làm game. Tự tìm chứng cứ trước, nêu rõ chi tiết phim, phần sáng tạo và vấn đề kỹ thuật. Mỗi lần hỏi một quyết định bằng tiếng Việt. Lưu đầy đủ câu hỏi, lựa chọn, phản hồi, đính chính, nguồn, tài nguyên và kết quả kiểm tra. Không suy diễn im lặng là đồng ý, không viết mã game khi phạm vi và kế hoạch chưa rõ. Đồng bộ đúng nhánh riêng, không tự gộp main.

## Điểm tiếp tục · 0.15

- **01–06** — [Nhật ký](tai-lieu/NHAT-KY-CAU-HOI.md) phục dựng từ Git. D là lựa chọn bốn nền tảng. Làng rồi gia tộc, thiên hướng độc lập, học viện, tổ sau tốt nghiệp và quyền tham gia tùy nhiệm vụ.
- **07–08** — Mục tiêu đợt thử mở cho tất cả mọi người là hơn 1.000 người thật đồng thời trên toàn thế giới. Chưa đo tải hoặc mở máy chủ.
- **09** — Có thể phối hợp trong bài tập tại học viện. [Naruto 158](https://naruto-official.com/en/anime/naruto1/list/01_382) minh họa nhóm tập sinh tồn. [Shippuden 453](https://naruto-official.com/en/anime/naruto2/list/01_897) cho thấy tổ sau khi đỗ. Không phục hồi căn cứ cũ hoặc mặc định có bài cướp cờ.
- **10 đang chờ** — Có cho học viên tự luyện trong lúc chờ ghép bạn? Đây là lựa chọn cho game online. Chưa áp dụng luật bù AI ở lớp. Chỉ tiếp tục từ đây nếu [TODO](TODO.md) và phản hồi mới nhất chưa thay đổi.
- **Bản chạy** — Chơi đơn, cho chọn và đổi hệ, nhận băng trán trước buổi luyện. Không dùng bản cũ để nghiệm thu luật online. Nhiệm vụ chính 11–12 và ngoại truyện 11 nằm ngoài phạm vi tham khảo mới.

### Tư liệu hiện hành và cách tránh mất dữ liệu

1. Xem [đối chiếu từng quyết định](tai-lieu/DOI-CHIEU.md), [truyền hình](tai-lieu/NGHIEN-CUU-TV.md), [điện ảnh và ngoại truyện](tai-lieu/PHIM-VA-NGOAI-TRUYEN.md), [NRO](tai-lieu/NRO.md). Kết quả dựa trên danh mục và tóm tắt, chưa xem trọn phim. Mốc 0.15 thay phạm vi nguồn cũ. Không dùng lại chỉ mục ở 0.14.
2. Từ gốc bản tải về, chạy `python3 kiem-thu/kiem-tra-ban-giao.py`. Giữ thư mục ẩn .agents. Nếu sai, so với commit bàn giao trước khi chỉnh. [32 vai trò](tai-lieu/BO-KY-NANG.md) là tệp hướng dẫn. [Dịch vụ](tai-lieu/KET-NOI.md) có quyền truy cập riêng theo từng phiên.
3. Khi đóng mốc, ghi nhật ký và phần còn thiếu, cập nhật sáu báo cáo, lưu tệp được phép, kiểm tra phần chưa theo dõi và [lập danh mục](kiem-thu/README.md). So commit từ xa với máy rồi kiểm lại gói ZIP đã giải nén. Nhánh main chỉ có README khởi tạo.

Quyền truy cập kho riêng, các tài khoản dịch vụ và bản lưu trên trình duyệt không đi theo tệp Markdown. Người tiếp nhận cần quyền đọc kho và chọn đúng nhánh. Nếu chỉ thấy dòng tên dự án trong README, kiểm tra lại nhánh trước khi kết luận mất dữ liệu.

### Có thể lấy trực tiếp từ nhánh làm việc

- [Bản thử](ban-thu/) gồm 17 tệp, có mã chơi đơn, hình, hai phông chữ và giấy phép. Âm thanh, biểu tượng và đối thủ được tạo bằng mã JavaScript. Xem [cách chạy và kiểm thử](kiem-thu/README.md). Hai bài Node và [ba bài kiểm tra tài nguyên](kiem-thu/test-assets.py) đều có trong kho.
- [Hồ sơ yêu cầu](YEU-CAU.md), [đối chiếu phim và game](tai-lieu/DOI-CHIEU.md), [làng và gia tộc](tai-lieu/LANG-VA-GIA-TOC.md), [luồng chơi](tai-lieu/LUONG-CHOI.md), [32 vai trò](tai-lieu/BO-KY-NANG.md) và sáu báo cáo. Đây là điểm xuất phát để tiếp tục giai đoạn 01.

### Tài nguyên có trong gói hiện hành

| Phần bàn giao | Đã có trong kho | Giới hạn |
|---|---|---|
| Hình ảnh | [Bốn bản dựng lại](tai-lieu/anh-dung-lai/README.md) theo bốn mẫu đã xem trong cuộc trò chuyện. Hai hình làng và nhân vật đồng thời thay vai trò của hai bản thử cũ. | Chưa có tệp gốc để sao chép nguyên bản hoặc xác nhận khớp từng điểm ảnh. Không chép đè lên tài nguyên game. |
| Nghiên cứu | [arcs.json](tai-lieu/arcs.json) gồm 9 và 29 phần. [tap-phim.json](tai-lieu/tap-phim.json) ghi số, tên và nguồn của 720 tập. | Dựng lại mục lục. Chưa so được cấu trúc với tệp trên máy cũ. |
| Kiểm tra | [Cách chạy](kiem-thu/README.md) ba phép kiểm trong một tệp thay cho `test_audio.py`, `icons.py` và `check-enemies.js`. | Dùng Chromium với dữ liệu thử. Không có mã gốc hay ảnh chụp từ máy cũ để so sánh. |

### Tài nguyên bản chơi đơn giữ từ 31f296d

Trong bản chơi đơn có HTML, CSS, 8 tệp JavaScript và 7 tài nguyên sau.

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
- Sáu báo cáo, nhật ký và danh mục trên cùng nhánh là đầu mối phối hợp. Muốn AI khác đọc trực tiếp, công cụ đó cần quyền đọc kho và phải chọn đúng nhánh.
