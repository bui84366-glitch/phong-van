# Kế hoạch làm game Phong Vân

> **Tài liệu thiết kế và tình trạng tại thời điểm viết.** Dùng [kế hoạch đang theo dõi](../quan-ly/ke-hoach/README.md) để giao việc. Xem [phần 03](../quan-ly/ke-hoach/03-HE-THONG.md) để kiểm từng hệ thống trong game. Các dòng đã xong trong bảng dưới có thể mới đạt ở mô phỏng.

**Cập nhật 25/12/2026.** Làm lần lượt từ trên xuống, xong mục nào lưu lên GitHub mục đó. Thứ tự chủ dự án đã dặn: xong các hệ thống trước, rồi mới biết cần vẽ hình gì. Truyện chỉ là một phần, phần còn lại chạy như NRO.

## Làm lần lượt

| Bước | Việc | Tình trạng |
|---|---|---|
| 1 | Đọc phim và NRO | **Xong phần tóm tắt**: 720 tập, 945 nhân vật. Ghi chép thô không đưa lên kho công khai vì bản quyền, chỉ đưa kết luận. |
| 2 | Cách chuyển thể: phim có gì, NRO làm gì, game làm gì | [Đánh nhau và di chuyển](he-thong/DANH-NHAU.md) đã ghi. Các hệ thống khác nằm trong ghi chú của từng tệp luật, chưa thành bài riêng. |
| 3 | Mười bốn hệ thống ở bảng dưới | Chín tệp đã có mã, gồm luật trận cơ bản. Còn đồ và tiền, chế độ chơi, bản đồ, nhiệm vụ và phần mạng riêng. |
| 4 | Hỏi chủ dự án những chỗ chưa rõ | **Xong**: [106 câu](../input/CHAT-2026-12-24-LAM-GAME.md), gom lại ở [bảng quyết định](QUYET-DINH.md). |
| 5 | Sửa các tài liệu cũ cho khớp | Bảng quái, trùm, thuật lấy từ luật. Đã sửa hướng dẫn đi thi, cứu người và đánh trùm trong [38 chặng](HANH-TRINH.md). Còn thử đường ít người và nhánh cứu thầy. |
| 6 | Danh sách hình, hiệu ứng, âm thanh lấy ra từ luật | [Đã ghép 128 mã thuật với hình cơ sở](../tai-nguyen/hieu-ung/README.md). [Danh sách nhân vật và cảnh](CAN-HINH.md) còn thiếu. [60 hiệu ứng và 4 đoạn nhạc](../tai-nguyen/am-thanh/README.md), có [phòng nghe 128 thuật](../tai-nguyen/am-thanh/index.html), chưa nối trận. |
| 7 | Tạo nốt hình bằng ChatGPT của chủ dự án | Chờ bước 6. Làm cùng đoạn chat vẽ hình. |
| 8 | **Sân thử** để nhìn thấy quái, trùm, nhân vật đi lại và đánh nhau. Sau đó dựng màn Học viện | Có sân thử web riêng cho ba đối thủ. |
| 9 | Thử trên máy tính và điện thoại nằm ngang | Chưa |
| 10 | Làm tiếp các chặng sau | Chưa |
| 11 | Chơi mạng nhiều người | Chưa, cần máy chủ |

**Việc kế tiếp khi chủ dự án bảo làm tiếp:** đo nhịp trên sân thử, tiếp tục bản Godot theo quyết định mới.

## Mười bốn hệ thống

| Hệ thống | Tệp | Tình trạng |
|---|---|---|
| Sức mạnh, độ khó, nhịp 22 chặng | `suc-manh.js` | Xong |
| Làng và gia tộc | `lang.js` | Xong: 5 làng, 18 gia tộc |
| Nhân vật và tên riêng | `nguoi.js` | Có 83 người và [20 tên bạn học theo năm làng](../tai-nguyen/nhan-vat/README.md#tên-trong-buổi-học-và-bản-mô-phỏng). Còn phải kiểm hình và tên trong cảnh học |
| Thuật | `thuat.js` | Xong: 128 thuật, mỗi thuật bảy cấp |
| Quái và trùm | `quai.js` | Xong: 132 quái, 43 trùm, giờ ra bất ngờ |
| Thú triệu hồi, vĩ thú | `thu.js` | Xong: 8 loài thú, 9 vĩ thú |
| Hạng, kỳ thi, phản làng, Sharingan, biến hình, hệ thứ hai, cứu người | `hang.js` | Xong |
| Di chuyển | `di-chuyen.js` | Xong |
| Trận đấu | `tran.js` | Có luật và 34 bài kiểm, chưa có mánh riêng của từng trùm |
| Đồ, nâng đồ, tiền, báu vật | `do.js` | Có thiết kế ở dưới |
| Chế độ chơi theo giờ | `che-do.js` | Có thiết kế ở dưới |
| Bản đồ | `ban-do.js` | Có thiết kế ở dưới |
| Nhiệm vụ | `viec.js` | Có thiết kế ở dưới |
| Hội nhóm, chơi mạng | | Sau cùng, cần máy chủ |

## Luật trận và bốn phần còn lại trước khi nối mạng

Đề xuất để làm theo, dựa trên các quyết định đã có. Con số có thể đổi khi chơi thử.

**Trận đấu.** Ghi ở [đánh nhau và di chuyển](he-thong/DANH-NHAU.md).

**Đồ, nâng đồ, tiền**

- Bảy chỗ mặc: băng trán, áo, quần, găng, giày, túi nhẫn cụ, bùa hộ thân. Khoảng mười bậc đồ. Món nào mặc cũng thấy trên người.
- Nâng từ +1 tới +10. Tỉ lệ thành công 100, 90, 80, 70, 55, 45, 35, 25, 15, 10 phần trăm. Từ cấp 5 hỏng là vỡ món đồ, dưới cấp 5 chỉ mất đá. Báo phần trăm trước khi bấm.
- Khảm đá không quá ba lỗ. Nhẫn Đạo là lời thề chọn một lần, cho một điểm mạnh nhỏ. Cơm nắm nấu ở nhà, mì ở quán.
- Hai loại tiền: Ryō kiếm từ quái, ngọc mua bằng tiền thật như NRO. Không nạp vẫn được khoảng năm tới tám ngọc mỗi ngày. Không bán thú, thuật, Sharingan, vĩ thú.

**Bốn bộ báu vật**, gom đủ thì chọn một trong bốn phần thưởng

| Bộ | Bốn phần thưởng |
|---|---|
| Chín mảnh chakra, mở Hộp Cực Lạc | Một phần mười sức mạnh thành tiềm năng · giàu to · đổi gia tộc · hồi mắt đã mờ |
| Chín mảnh chakra, gọi Lục Đạo Tiên Nhân | Năm thuật đang mang lên một cấp · thú mở thêm một kỹ năng · bảy ngày chakra hồi nhanh gấp ba · lời tiên tri nới một hạn đã lỡ |
| Bảy thanh kiếm Làng Sương Mù | Chọn một trong bốn sức của kiếm |
| Mười chiếc nhẫn Akatsuki | Áo choàng mây đỏ · kho bạc · đòn cặp đôi · bản đồ giờ trùm |

**Chế độ chơi theo giờ.** Kỳ thi Trung nhẫn 12 giờ và 20 giờ. Tranh báu mỗi tối. Doanh trại và hang của bang hội. Luyện với thầy từng bậc. Đấu xếp hạng với bản sao. Tranh đất và gọi hồn trùm cũ mỗi tuần. Đại chiến ninja mỗi tháng. Đêm trăng đỏ tối thứ Bảy. Tắt game quá 30 phút thì tự luyện, dừng lại trước hạn của cửa Sharingan để không lỡ khi đang ngủ.

**Bản đồ.** Khoảng 40 tới 44 bản đồ. Mỗi bản đồ ghi nơi nối tới, chặng, địa hình, có bị đánh lén không, ban đêm đổi gì. Mọi chỗ trùm ra trong `quai.js` phải có thật. Mỗi bản đồ mở ít nhất năm khu.

**Nhiệm vụ.** 22 chặng, mỗi chặng tám bước: đánh quái và nhặt đồ như NRO rồi tới một cảnh phim. Thêm việc hằng ngày và hằng tuần. Ba thứ ghi trong hành trình mà luật chưa có: Nội Lực, Cảm nhận, Chakra chung.

## Yêu cầu đã duyệt trong kho

| Yêu cầu | Đã làm | Còn thiếu |
|---|---|---|
| Thế giới chung, hơn 1.000 người, mỗi khu 30–50 người | Luật tách khỏi phần vẽ | Máy chủ, phần mạng |
| Android, iPhone, Windows, web | Chọn làm bản web trước | Đóng gói cho điện thoại |
| Hệ chakra đầu tiên tự chọn khi thử giấy, thay câu 01 | Có trong bảng quyết định | Màn thử giấy |
| 02. Chọn làng rồi chọn gia tộc | Có trong luật | Màn hình chọn |
| 03. Năng lực gia tộc theo phim | Có trong luật, kèm cái giá | Hình và hiệu ứng riêng |
| 04. Bắt đầu ở học viện, thi đỗ mới có băng trán | Có trong hành trình | Màn chơi |
| 05. Tổ ba Hạ nhẫn và một thầy, thiếu thì bù bạn máy | Ghi trong hành trình | Luật và màn chơi |
| 06. Nhiệm vụ nội bộ và liên làng | Nguyên tắc | Luật nhận việc |
| 09–11. Tự luyện khi chờ, thầy gọi thì vào bài ngay | Nguyên tắc | Cần phần mạng |
| Hình theo [B18](DIEU-KHIEN-B18.md) | Có hình tạm, chủ dự án chưa ưng | Theo bước 6 và 7 |
| Mỗi thuật có dấu hiệu hình và tiếng riêng | Thư viện hình và bảng ghép tiếng cùng 128 mã, giữ 6 âm thanh cũ | Hình riêng của từng thuật, âm thanh còn lại và thử trong trận |
| Không dùng Boruto, không chép hình, nhạc, lời của phim và NRO | Đang giữ | Rà quyền trước khi phát hành |

## Giới hạn

Chưa phát hành, không mua gì, không ghi thông tin riêng lên kho. Đoạn chat làm game chỉ sửa trong `game/`. Đoạn chat vẽ hình giữ `tai-nguyen/`, `bo-tai-nguyen/`, `tai-lieu/`, `input/`, `quan-ly/`.
