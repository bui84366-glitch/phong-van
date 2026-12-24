# Đánh nhau và di chuyển

Trả lời hai câu của chủ dự án: quái, trùm, nhân vật có di chuyển như NRO không, và cách dùng thuật có giống phim không. **Phần di chuyển đã có mã** ở `luat/di-chuyen.js`, 31 bài kiểm đạt. **Luật trận** ở [tran.js](../luat/tran.js) có [34 ca mô phỏng](../kiem-thu/tran.test.js).

## NRO làm thế nào

Đọc ngày 25/12/2026 từ [DataNro](https://github.com/duykhongphai/DataNro), kho người hâm mộ ghi là lấy từ máy chủ game. Không phải nguồn chính thức. Số của ba chiêu đầu và thang máu quái nằm ở [bảng đối chiếu 23/12](../../input/DOI-CHIEU-NRO-23-12.md).

| Phần | Đọc được gì | Nguồn |
|---|---|---|
| Quái đi lại | 97 loại: 3 loại đứng yên, 72 loại đi bộ, 22 loại tên giống con bay (chưa chắc). Con nào đi cũng chỉ loanh quanh 33 điểm ảnh, hơn một ô đất. Tốc độ có ba mức, phần lớn là mức giữa. | [bảng quái](https://raw.githubusercontent.com/duykhongphai/DataNro/main/TeaMobi/Server1/MobTemplates.json) |
| Chiêu | Mỗi chiêu bảy cấp. Mọi chiêu đánh đều ghi trúng một mục tiêu. Lên cấp thì mạnh hơn, xa hơn, nhưng nhiều chiêu hồi lâu hơn. | [bảng chiêu](https://raw.githubusercontent.com/duykhongphai/DataNro/main/TeaMobi/Server1/NClasses.json) |
| Hồi chiêu | Đấm khoảng nửa giây. Chưởng xa 0,8 tới 5 giây. Trói 15 tới 45 giây. Thái Dương Hạ San 60 xuống 30 giây. Khiên 75 tới 105 giây. Biến hình 5 tới 6 phút. | như trên |
| Điều khiển trên máy tính | Phím mũi tên hoặc A, D để đi, cách hoặc W để nhảy. Chọn quái rồi bấm J để đánh, 1 tới 5 chọn chiêu. Đây là bản làm lại của người chơi. | [Client-Nro-Remake](https://github.com/thanhbui27/Client-Nro-Remake) |

**Chưa tìm thấy:** quái NRO đuổi người thế nào, bấm đánh khi đứng xa thì nhân vật có tự chạy tới không, nâng chiêu tốn bao nhiêu tiềm năng.

## Phim có gì để đưa vào

Dồn chakra vào bàn chân để chạy lên cây (tập 10) và đứng trên nước (tập 53). Thế thân để lại khúc gỗ (tập 3). Kết ấn trước khi ra thuật, bị đánh lúc đang kết ấn thì hỏng. Ninja nhảy cao và lướt nhanh, nhưng không ai bay tự do như NRO.

## Phong Vân làm thế nào

### Nhân vật, đã có mã

- Chạy khoảng bốn ô rưỡi mỗi giây. Nhảy cao hơn gấp đôi người, bấm nhẹ thì nhảy thấp. Bước hụt khỏi mép một chút vẫn kịp nhảy.
- Lướt né trong một phần tư giây, mỗi lần lướt cách nhau ít nhất 0,9 giây.
- Giữ lên để chạy trên thân cây và vách đá, tốn chakra. Chạy trên mặt nước tốn ít hơn, hết chakra thì chìm và bơi.
- Chạm vào bản đồ hoặc bấm đánh từ xa thì tự chạy tới, biết nhảy lên bậc. Hai giây không lại gần được thì thôi.

### Quái, đã có mã

Như NRO: đi loanh quanh chỗ đứng, tầm đi lấy đúng tỉ lệ của NRO. Khác NRO: con nào cũng **giơ tay báo trước** rồi mới đánh, vì chủ dự án chọn tự né bằng tay. Người chạy quá xa thì nó bỏ đuổi và về chỗ. Mười bốn kiểu, bảng lấy từ mã:

<!-- BANG:kieu -->
| Kiểu | Mấy loài | Cách đánh | Giơ tay báo trước |
|---|---|---|---|
| `dung` | 6 | Đứng yên hoặc quay vòng, đánh trúng nhịp mới không bị bật lại | 0,7 giây |
| `lao` | 12 | Cúi đầu rồi lao thẳng, né sang bên thì nó choáng | 0,65 giây |
| `vo` | 9 | Áp sát rồi vồ hai nhịp | 0,45 giây |
| `ban` | 12 | Đứng xa bắn, phải áp sát | 0,55 giây |
| `nhay` | 12 | Nhảy lên rồi giáng xuống, có bóng báo chỗ rơi | 0,7 giây |
| `don-tho` | 7 | Chui đất rồi trồi lên dưới chân | 0,95 giây |
| `bay` | 10 | Lượn cao rồi sà xuống, ném phi tiêu mới tới | 0,55 giây |
| `no` | 4 | Gục là nổ, đánh xong phải lùi | 0,5 giây |
| `tach` | 11 | Bị đánh mạnh thì tách làm hai | 0,5 giây |
| `khien` | 9 | Đỡ mặt trước, phải đánh sau lưng | 0,55 giây |
| `hoi` | 5 | Đứng sau hồi máu cho đồng bọn, hạ trước | 0,9 giây |
| `an` | 15 | Ẩn đi, đánh lén từ sau lưng | 0,5 giây |
| `keo` | 12 | Kéo người ở xa lại gần | 0,6 giây |
| `doc` | 8 | Để lại vũng độc | 0,6 giây |
<!-- /BANG:kieu -->

### Trùm, đã có mã phần đi lại

Bốn đòn chung: chém gần, lao tới, nhảy giáng, ném xa. Trùm chọn đòn theo khoảng cách và ít lặp lại một đòn. Đòn nào cũng báo trước ít nhất nửa giây. Còn nửa máu thì ra tay nhanh hơn. Mánh riêng của 43 trùm nằm trong `luat/quai.js`, chưa nối vào trận chung.

### Trận đấu trong mô phỏng

Mỗi bước 1/60 giây. Truyền thao tác vào `Tran.buoc`, nhận danh sách sự kiện cho hình và tiếng. Chỉ cộng điểm khi thực sự hạ mục tiêu. Hồi đòn tay 0,42 giây và cơm nắm hồi 35% máu, chờ 8 giây là số thử. Các thuật dùng chung cách xử lý theo nhóm. Chưa kiểm riêng mọi hiệu ứng, điều kiện học hay khả năng phối hợp online.

| Phần | Luật |
|---|---|
| Đánh thường | Giữ nút: tự chạy tới mục tiêu rồi đánh liên tục, đòn thứ ba mạnh gấp rưỡi. Bấm một cái: ra một đòn. Bấm hướng khác là dừng chạy ngay. Quái bay cao thì tự đổi sang ném phi tiêu. |
| Kết ấn | Thuật nhiều ấn thì chậm hơn, từ 0,16 tới 0,55 giây. Bị đánh trúng lúc đang kết ấn thì hỏng, chờ 1,5 giây, không mất chakra. Ở xa thì tự chạy vào tầm rồi mới ra thuật. |
| Thế thân | Bấm trước khi trúng đòn không quá 0,75 giây: để lại khúc gỗ, hiện ra sau lưng kẻ đánh, không mất máu. Bấm sớm quá thì phí. |
| Phân thân | Phân thân thường chỉ nhử quái. Phân thân bóng đánh được, mỗi bản khoảng một phần ba sức. |
| Biến thân | Quái mất dấu trong sáu giây. Đòn đầu tiên sau đó mạnh gấp rưỡi rồi lộ mặt. |
| Hệ khắc hệ | Hỏa thắng Phong, Phong thắng Lôi, Lôi thắng Thổ, Thổ thắng Thủy, Thủy thắng Hỏa. Khắc thì mạnh thêm ba phần mười, bị khắc thì yếu đi một phần tư. |
| Trạng thái | Mười một loại: cháy, độc, chậm, tê, trói, choáng, mù, hất văng, hút chakra, rối trí, lún. Trói hoặc choáng đúng lúc quái giơ tay thì ngắt được đòn. |
| Trùm bị khống chế | Ngắn hơn quái nhiều, sau đó sáu giây không dính nữa. |
| Bị trúng đòn | Mất máu và có một nhịp 0,7 giây không bị đánh tiếp. |

**Vì sao trộn như vậy.** NRO cho cảm giác giữ nút là mạnh lên đều. Phim cho cảm giác thắng nhờ đọc được đối thủ. Giữ nút đủ để đánh quái thường, còn trùm thì phải né, thế thân và chọn đúng thuật.

**Chưa chắc.** Mọi con số chưa thử với người chơi thật.
