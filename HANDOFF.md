# Phong Vân · Bàn giao 0.20 · Giai đoạn 01

**Đọc trước khi tiếp tục** · Đã áp dụng yêu cầu sau câu 10 vào [đối chiếu 01–10](tai-lieu/DOI-CHIEU.md), [yêu cầu](YEU-CAU.md) và [luồng chơi](tai-lieu/LUONG-CHOI.md). Học viên có thể tự luyện khi chờ. Khi được công nhận tốt nghiệp mới nhận băng, thành Hạ nhẫn và được xếp tổ. Thầy đánh giá cách phối hợp trước khi tổ nhận việc. Thử giấy khi học biến đổi tính chất về sau. Xét phân công khi cứu viện. Phần mềm cũ chưa thể hiện được toàn bộ các bước này.

**Tiếp quản từ GitHub** · Đọc [trò chuyện 23–24/12](ban-giao/CHAT-2026-12-23.md) cùng [đề bài có hai ZIP](tai-lieu/nguon-0.16/TRO-CHUYEN.md). [ZIP 0.15](ban-giao/Phong-Van-0.15.zip) khớp 82 tệp tại `2594351`, chỉ dùng phục hồi mốc đó. Trong lần báo đầu hãy nêu nhánh, mã commit, kết quả kiểm danh mục, 01–10 đã chốt, sáu ảnh thất lạc và phần chưa kiểm. Không coi yêu cầu “tiếp tục làm” là duyệt luật chơi.

**Giai đoạn 01 · Phân tích và hỏi từng quyết định.** Theo [tin gửi cùng bốn ảnh](tai-lieu/nguon-0.16/TRO-CHUYEN.md), tiếp tục đề bài ban đầu ở phạm vi phân tích. Giữ quyết định 01–10. Chưa viết mã, thay tài nguyên đang dùng hoặc phát hành. Nếu nhận được ZIP ảnh, lưu và kiểm tra trước. Xem [phân tích](YEU-CAU.md) và [nhật ký](tai-lieu/NHAT-KY-CAU-HOI.md). Câu 10 chỉ duyệt quyền tự luyện khi chờ bạn. Không hỏi lại 01–10. Câu 11 còn chờ chủ dự án về thời điểm chuyển bài khi bạn đến giữa lượt tự luyện. Chưa chốt lời mời, chuyển bài, điểm thưởng hoặc cách xử lý rớt mạng. Đọc [tình trạng 24 giai đoạn](PROJECT_STATUS.md) trước khi chọn việc.

## Nhận đúng bản

1. Dùng kho riêng [bui84366-glitch/phong-van · codex/phoi-hop-game](https://github.com/bui84366-glitch/phong-van/tree/codex/phoi-hop-game). Nếu dùng trình kết nối, chỉ định nhánh ở mỗi lần đọc. Nếu cần tải mới, dùng lệnh dưới đây. Nhánh main có lịch sử riêng và chỉ chứa README.
2. Kiểm tra danh mục trước khi sửa. Đọc [quy tắc](AGENTS.md), [yêu cầu đã duyệt](YEU-CAU.md), [lời chủ dự án](tai-lieu/nguon-0.16/TRO-CHUYEN.md), nhật ký và [việc còn lại](TODO.md). Đọc toàn bộ tài liệu, kiểm kê từng tệp trên cùng phiên bản, gồm cả thư mục ẩn, mã, tài nguyên và kiểm thử. Dùng [bảng 32 vai trò](tai-lieu/BO-KY-NANG.md) để chọn cách kiểm. Đánh dấu rõ phần chưa đọc hoặc không truy cập được.
3. [Đối chiếu quyết định](tai-lieu/DOI-CHIEU.md) với [luồng chơi](tai-lieu/LUONG-CHOI.md), [làng và gia tộc](tai-lieu/LANG-VA-GIA-TOC.md), [nghiên cứu TV](tai-lieu/NGHIEN-CUU-TV.md), [phim bổ trợ](tai-lieu/PHIM-VA-NGOAI-TRUYEN.md) và [NRO](tai-lieu/NRO.md). Dùng Naruto và Shippuden cho logic thế giới. Loại Boruto kể cả điện ảnh. Nghiên cứu cơ chế NRO, xây nhân vật, bối cảnh, hình ảnh và âm thanh riêng hoặc dùng tư liệu phù hợp được cung cấp. Không sao chép game, cảnh phim hoặc tài sản gốc.
4. [Tiến độ](PROJECT_STATUS.md), [lỗi](BUGS.md), [thay đổi](CHANGELOG.md), [kiểm thử](TEST_REPORT.md) và [kết nối](tai-lieu/KET-NOI.md) cho biết việc đã thử và giới hạn. Không dùng kết quả phiên cũ để khẳng định dịch vụ hiện đang kết nối.

```sh
git clone --branch codex/phoi-hop-game https://github.com/bui84366-glitch/phong-van.git
cd phong-van
git status -sb
git log -1 --oneline
python3 kiem-thu/kiem-tra-ban-giao.py
```

## Tài nguyên có thể khôi phục và phần còn thiếu

| Nhóm | Tình trạng tại 0.20 |
|---|---|
| Mẫu gốc của chủ dự án | Đã nhìn thấy [bốn mẫu gửi lại](tai-lieu/anh-mau/README.md) trong chat. Chưa có bốn tệp để lưu và kiểm mã. [Mô tả cũ](YEU-CAU.md) và [bốn ảnh dựng lại](tai-lieu/anh-dung-lai/README.md) chỉ giúp đối chiếu. |
| Hai ảnh thử AI cũ | Thiếu cảnh làng hoa anh đào 1672×941 và bảng nhân vật 1254×1254 của máy ban đầu. Không xác nhận trùng bản dựng bằng kích thước. Không thay bảng nhân vật trong suốt bằng ảnh nền trắng. |
| Nghiên cứu | [Hai ZIP gốc và bảng kiểm](tai-lieu/nguon-0.16/README.md) đã lưu. Dùng [38 phần](tai-lieu/arcs.json) và [720 tập](tai-lieu/tap-phim.json). Mốc 0.17 đã thêm [101 dòng nhân vật](tai-lieu/nguon-0.16/NHAN-VAT-101.csv) và 720 ghi chú từ tóm tắt, kể cả [các trường hợp trùng và sai tên](tai-lieu/nguon-0.16/NGUON-WEB.md). Chưa có tệp nghiên cứu gốc của máy cũ. Không khôi phục phạm vi đã loại. |
| Kiểm thử | Thiếu bản gốc test_audio.py, icons.py, check-enemies.js, ảnh chụp và tệp tạm cũ. [test-assets.py](kiem-thu/test-assets.py) kiểm lại ba nhóm tương ứng. Hai bài Node và [hướng dẫn](kiem-thu/README.md) có trong kho. |
| Bản chơi đơn | [17 tệp](ban-thu/) ở 45ad900 gồm HTML, CSS, 8 JS, hero.png, village.png, land.png, moon.png, Bold.ttf, Medium.ttf và OFL.txt. Hai phông thực là Be Vietnam Pro 800 và 600 theo lần kiểm trước. Âm thanh, biểu tượng và đối thủ tạo bằng JS. Bản lưu phongvan-save-v1 nằm trong trình duyệt. Không xóa hoặc chép dữ liệu riêng lên kho. |
| Lịch sử | Câu 01–06 phục dựng từ Git. Không có toàn văn chat cũ hoặc thẻ prototype-0.1 từ máy ban đầu. Kiểm tra quyền sử dụng từng tài sản trước khi tích hợp. |

**Khi có thêm tệp** lưu riêng bản gốc được phép, nguồn, ngày nhận, quyền sử dụng và phiên bản liên quan. Không ghi đè. Đối chiếu SHA-256 trước và sau khi tải lại. Khi còn thiếu, giữ dòng tương ứng ở bảng trên. Nếu chỉ có ảnh hiển thị trong chat, cần xin đúng tệp khi đối chiếu. Không coi danh mục khớp là bằng chứng đã lấy được tệp thất lạc.

**Sau từng mốc nhỏ** cập nhật nhật ký và sáu báo cáo, chạy [kiểm tra](kiem-thu/README.md) trên bản sao sạch, commit riêng rồi đẩy ngay lên nhánh `codex/phoi-hop-game`. So mã từ xa với HEAD. Khi lệch, giữ cả hai bản và tìm nguyên nhân. Không ép ghi, không gộp main. AI tiếp theo cần được cấp quyền kho riêng, không có tiến trình tự đọc hay tự đồng bộ khi phiên làm việc kết thúc.
