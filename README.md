# Dự án game ninja online 2D

**Phạm vi hiện hành** — Naruto và Naruto Shippuden. Không nghiên cứu Boruto. Ngọc Rồng Online (NRO) là nguồn tham khảo cách tổ chức game. Đọc [bàn giao](HANDOFF.md) và [nhật ký 01–10](tai-lieu/NHAT-KY-CAU-HOI.md) trước khi hỏi tiếp.

**Giai đoạn 01 · Hồ sơ 0.15 · Đang làm rõ phạm vi**

Người chơi chọn làng và gia tộc, học làm nhẫn giả, khám phá thiên hướng chakra và lập tổ trong một thế giới chung. Tên dự án trên máy là `Phong-Van`. Tên game phát hành còn chờ chọn.

Mục tiêu đợt thử online đầu tiên là mở tự do cho tất cả mọi người và có hơn 1.000 người chơi cùng lúc trên toàn thế giới game. Bản web hiện có chỉ chơi đơn.

## Đọc trong ba phút

1. Xem [tiến độ](PROJECT_STATUS.md) và [những việc cần quyết định](TODO.md).
2. Theo dõi [hành trình từ học viện đến tổ đội](tai-lieu/LUONG-CHOI.md) cùng [các quyết định đã duyệt](YEU-CAU.md).
3. Xem [những gì đã thử](TEST_REPORT.md), [lỗi và trở ngại](BUGS.md) và [thay đổi so với mốc trước](CHANGELOG.md).
4. Xem [bốn ảnh dựng lại](tai-lieu/anh-dung-lai/README.md), [mục lục nghiên cứu](tai-lieu/arcs.json) và [cách kiểm tra tài nguyên](kiem-thu/README.md).

## Tiếp tục bằng ChatGPT hoặc công cụ khác

Chọn đúng nhánh làm việc trong kho riêng. Bắt đầu ở [HANDOFF.md](HANDOFF.md), đọc [quy tắc](AGENTS.md) và chọn vai trò trong [bảng 32 kỹ năng](tai-lieu/BO-KY-NANG.md). Xem [tình trạng các kết nối](tai-lieu/KET-NOI.md). Chỉ những công cụ có quyền truy cập kho mới đọc được các tệp trực tiếp.

## Bản chơi đơn để đối chiếu

Thư mục [ban-thu](ban-thu/) chứa bản chạy trên trình duyệt lưu tại máy từ mốc `45ad900`. Có thể [kiểm tra lại tại máy](kiem-thu/README.md). Phần chọn hệ của bản này khác quyết định mới. Chưa có máy chủ online hoặc bản cài điện thoại.

## Tư liệu và kiểm tra bàn giao

- [Đánh giá từng quyết định và bản cũ](tai-lieu/DOI-CHIEU.md) · [Làng và gia tộc](tai-lieu/LANG-VA-GIA-TOC.md)
- [38 phần truyền hình](tai-lieu/NGHIEN-CUU-TV.md) · [720 tập](tai-lieu/tap-phim.json) · [Điện ảnh và ngoại truyện](tai-lieu/PHIM-VA-NGOAI-TRUYEN.md) · [Ngọc Rồng Online](tai-lieu/NRO.md)
- [32 hướng dẫn vai trò](tai-lieu/BO-KY-NANG.md) · [Trạng thái dịch vụ](tai-lieu/KET-NOI.md)

Sau khi tải về, chạy `python3 kiem-thu/kiem-tra-ban-giao.py` để kiểm tra ngoại tuyến, kể cả khi vừa giải nén ZIP.
