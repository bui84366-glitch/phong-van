# Kế hoạch làm game Phong Vân

**Ngày 24/12/2026.** Gom mọi yêu cầu của chủ dự án vào một chỗ, xếp thứ tự rồi làm lần lượt. Xong bước nào đánh dấu và đẩy lên GitHub bước đó.

## Chủ dự án yêu cầu gì

1. Chuyển phim Naruto và Naruto Shippuden thành game. Không lấy Boruto. **Ưu tiên phim.** Chỉ dùng cách của NRO khi hợp lý với thế giới ninja.
2. Nghiên cứu kỹ trước khi làm: mọi nhân vật, sự kiện, nhóm hội, Hokage, vĩ thú, Akatsuki, Orochimaru, trùm, hệ thống sức mạnh, cơ chế, hình ảnh, âm thanh, hiệu ứng. Tìm ra phần cốt lõi của phim.
3. Đọc kỹ những gì đã có trong kho và làm theo các quyết định đã duyệt.
4. Phải hay, **khó như NRO và khó như phim**.
5. Hình theo [mẫu 2](anh-mau/man-hinh-2.png). Nhân vật nhỏ gọn, cách điều khiển gần NRO.
6. Hình còn thiếu thì tạo bằng ChatGPT, lưu lên GitHub rồi dùng trong game.
7. Làm đến đâu lưu GitHub đến đó.

Giữ nguyên: thế giới và tên riêng của Phong Vân, không chép hình, nhạc, lời thoại của phim hay NRO. Chưa phát hành, không mua gì, không đưa thông tin riêng lên kho.

## Các bước

| Bước | Việc | Xong khi | Tình trạng |
|---|---|---|---|
| 1 | Đọc tóm tắt chính thức của 720 tập, lập danh sách nhân vật, thuật và chỉ số | Có bảng nhân vật và bảng sự kiện, ghi rõ nguồn | Đang làm |
| 2 | Viết cách chuyển thể: cốt lõi, sự kiện, sức mạnh, cơ chế, độ khó, hình, tiếng, hiệu ứng | Mỗi mục có “phim có gì, game làm gì, NRO giúp gì” | Đang làm |
| 3 | Sửa hành trình 38 chặng, cốt truyện học viện, thiết kế tổng thể cho khớp bước 2 | Các tài liệu không nói ngược nhau | Hành trình đã viết lại, còn chỉnh |
| 4 | Sửa luật chơi: chỉ số theo phim, độ khó, nhiệm vụ, thi, lưu | Bài kiểm luật chạy qua | Có bản đầu |
| 5 | Dựng màn Học viện chơi được: tạo nhân vật, sân tập, bốn bài học, thi, đêm mất cuộn thuật | Chơi từ đầu đến lúc nhận băng trán | Chưa |
| 6 | Bổ sung hình còn thiếu | Mỗi hình đã xem, đúng cỡ, có trong kho | Chờ đăng nhập ChatGPT |
| 7 | Thử trên màn 1366×768 và điện thoại nằm ngang | Có ảnh chụp, tải lại không mất tiến độ, không báo lỗi | Chưa |
| 8 | Chặng kế tiếp: bài thử của thầy, cây cầu trong sương | Chơi nối tiếp sau khi tốt nghiệp | Chưa |

Chơi mạng nhiều người là phần sau, cần máy chủ riêng. Bản đầu chơi một mình trên máy.

## Chia việc giữa các đoạn chat

- Đoạn này làm tất cả trong thư mục `game/` và tạo nốt hình còn thiếu theo yêu cầu mới của chủ dự án.
- Đoạn vẽ hình giữ `tai-nguyen/` và `bo-tai-nguyen/`. Hình mới tạo từ đoạn này để trong `game/hinh/`, tránh ghi đè nhau.
