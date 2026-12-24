# Kế hoạch làm game Phong Vân

**Ngày 24/12/2026.** Gom mọi yêu cầu của chủ dự án và của kho này, ghi rõ cái nào thiếu, rồi làm lần lượt từ trên xuống. Xong mục nào lưu lên GitHub mục đó.

**Thứ tự chủ dự án đã dặn:** xong các hệ thống trước, rồi mới biết cần vẽ hình gì. Chỗ nào không hợp lý hoặc chưa rõ thì hỏi.

## Làm lần lượt

| Bước | Việc | Xong khi | Tình trạng |
|---|---|---|---|
| 1 | Đọc phim và NRO: 720 tập, mọi nhân vật, sự kiện, nhóm, thuật | Có bảng nhân vật và bảng sự kiện kèm nguồn | Đọc xong tóm tắt 720 tập và 945 nhân vật, đang ghi thành bảng |
| 2 | Cách chuyển thể: cốt lõi phim, sự kiện, cơ chế, độ khó, hình, tiếng | Mỗi mục có đủ: phim có gì, NRO làm gì, game làm gì | Đang làm |
| 3 | Mười bốn hệ thống ở bảng dưới | Mỗi hệ thống có luật, số liệu và bài kiểm chạy được | Đang làm |
| 4 | Hỏi chủ dự án những chỗ chưa rõ | Có câu trả lời, ghi lại | [Mười hai câu đã trả lời](QUYET-DINH.md), còn hỏi tiếp khi gặp chỗ khó |
| 5 | Sửa các tài liệu cũ cho khớp | Không còn chỗ nói ngược nhau | Hành trình đã viết lại |
| 6 | Danh sách hình, hiệu ứng, âm thanh cần có, lấy ra từ bước 3 | Biết rõ có gì, thiếu gì | Chưa |
| 7 | Tạo nốt hình bằng ChatGPT của chủ dự án | Đã xem từng hình, đúng mẫu 2, có trong kho | Tài khoản đã sẵn sàng, chờ bước 6 |
| 8 | Dựng màn Học viện chơi được | Chơi từ tạo nhân vật tới nhận băng trán | Có luật bản đầu, chưa có màn hình |
| 9 | Thử trên máy tính và điện thoại nằm ngang | Có ảnh chụp, tải lại không mất tiến độ | Chưa |
| 10 | Làm tiếp các chặng sau | Chơi nối tiếp sau tốt nghiệp | Chưa |
| 11 | Chơi mạng nhiều người | Hai máy gặp nhau trong cùng sân | Chưa, cần máy chủ |

## Mười bốn hệ thống

| Hệ thống | Lấy từ phim | Tình trạng |
|---|---|---|
| Sức mạnh | Chakra, tám chỉ số, năm hệ khắc nhau, cái giá của sức mạnh | Đang làm |
| Chiến đấu | Thể thuật, kết ấn, thế thân, ảo thuật, đòn phối hợp | Có bản đầu cho học viện |
| Thuật | Hạng E tới S, học thầy, luyện cho thạo | Thiếu |
| Làng và gia tộc | Năm làng lớn, huyết kế, bí thuật | Có tên tạm, thiếu năng lực |
| Hạng ninja | Học viên, Hạ, Trung, Thượng nhẫn, trưởng làng như Hokage | Có hai hạng đầu |
| Nhân vật và quan hệ | Thầy, bạn, đối thủ, ba bậc thầy huyền thoại | Thiếu bảng đầy đủ |
| Kẻ địch và trùm | Orochimaru, Akatsuki, các thuộc hạ | Có trong hành trình, thiếu số liệu |
| Vĩ thú | Chín con, người mang vĩ thú | Có hai con, thiếu bảy |
| Thú triệu hồi | Giao ước bằng máu, bài thử của con đầu đàn. Dùng như đệ tử NRO | Đang làm |
| Ninja bỏ làng | Bị treo thưởng, sống ngoài làng, được tha mới về | Đang làm |
| Nhiệm vụ và sự kiện | Nhiệm vụ hạng D tới S, kỳ thi, chiến tranh | Có 38 chặng, thiếu nhiệm vụ hằng ngày |
| Vật phẩm và tiền | Nhẫn cụ, bùa nổ, thuốc, quán mì, áo giáp | Thiếu |
| Độ khó | Khó như NRO và như phim | Thiếu |
| Hội nhóm và chơi chung | Tổ ba người, liên quân, thi đấu | Có luật tổ, thiếu hội và thi đấu |

## Yêu cầu đã duyệt trong kho

| Yêu cầu | Đã làm | Còn thiếu |
|---|---|---|
| Thế giới chung, hơn 1.000 người, mỗi khu 30–50 người | Luật tách khỏi phần vẽ | Máy chủ, phần mạng |
| Android, iPhone, Windows, web | Chọn làm bản web trước | Đóng gói cho điện thoại |
| 01. Thiên hướng chakra rút kín một lần | Có trong luật | Bài thử giấy ở chặng P12 |
| 02. Chọn làng rồi chọn gia tộc | Có trong luật | Màn hình chọn |
| 03. Năng lực gia tộc theo phim | Tên tạm | Từng năng lực, cái giá, điều kiện mở |
| 04. Bắt đầu ở học viện, thi đỗ mới có băng trán | Có trong luật | Màn chơi |
| 05. Tổ ba Hạ nhẫn và một thầy, thiếu thì bù AI trong truyện | Ghi trong hành trình | Luật và màn chơi |
| 06. Nhiệm vụ nội bộ và liên làng | Nguyên tắc | Luật nhận việc |
| 09–11. Tự luyện khi chờ, thầy gọi thì vào bài ngay | Nguyên tắc | Cần phần mạng |
| Hình theo [mẫu 2](anh-mau/man-hinh-2.png) | Có một phần hình | Theo bước 6 và 7 |
| Mỗi thuật có dấu hiệu hình và tiếng riêng | 22 hiệu ứng, 6 âm thanh | Bảng thuật, âm thanh còn lại |
| Không dùng Boruto, không chép hình, nhạc, lời của phim và NRO | Đang giữ | Rà quyền trước khi phát hành |

## Giới hạn

Chưa phát hành, không mua gì, không ghi thông tin riêng lên kho. Không đụng vào `tai-nguyen/`, `bo-tai-nguyen/`, `tai-lieu/`, `quan-ly/` vì đoạn chat vẽ hình đang giữ. Hình mới để trong `game/hinh/`.
