# Đề xuất bộ tài nguyên của ChatGPT · 25/12/2026

**Đây là đề xuất, chưa phải quyết định.** ChatGPT trả lời sau khi nhận tài liệu của kho ở bản 0.34 (`172e23e`) và [mẫu 2](https://github.com/bui84366-glitch/phong-van/blob/cebaf96/game/anh-mau/man-hinh-2.png). Phần dưới vạch ngang chép nguyên văn. Chỗ nào khác [quyết định của game](../game/QUYET-DINH.md) hoặc `game/luat/` thì theo hai nơi đó.

## Chỗ đã cũ hoặc không theo

| ChatGPT viết | Dùng theo |
|---|---|
| 34 trận trùm | 43 trùm trong `game/luat/quai.js`, tính từ bản `6a89fb0` |
| Đổi tên làng: Thanh Lâm, Hoàng Sa, Hải Vụ, Thiên Lôi, Xích Nham | Làng Lá, Cát, Sương Mù, Mây, Đá. Chủ dự án đã chọn giống hệt phim |
| Thú triệu hồi chưa chốt, thử sáu loài | Tám loài trong `game/luat/thu.js`: cóc, rắn, ốc sên, chó nhẫn, khỉ, diều hâu, rùa, mèo nhẫn |
| Người có tên: tính 10 thầy cô trong `lang.js` | Vẫn đúng 10 thầy cô học viện, nhưng `game/luat/nguoi.js` nay có 83 người |

## Bảy câu ChatGPT khuyên hỏi chủ dự án

Ngày 25/12/2026 chủ dự án nhắn “Đợi nốt r k hỏi nữa nhé”. Nên không hỏi, tạm làm như sau. Chủ dự án nói khác thì sửa.

| Câu | Tạm làm | Căn cứ |
|---|---|---|
| Tên năm làng | Tên như phim | Đã chọn ngày 24/12 |
| Nam và nữ mặc cùng một món | Cùng một bộ mảnh áo, quần, giày. Khác đầu và tóc | “Mỗi món chỉ vẽ một bộ mảnh” |
| Dấu gia tộc khi thay đồ | Luôn thấy một dấu nhỏ, dùng bí thuật mới hiện to | “Dấu gia tộc hiện trên người” |
| Hiệu ứng khi đông người đánh trùm | Của mình rõ, của người khác nhạt bớt | Đề xuất của ChatGPT, chưa ai chọn |
| Thầy và bạn của năm làng | Theo `game/luat/nguoi.js`, vẽ Làng Lá trước | Danh sách người đã có sẵn |
| Thú triệu hồi to cỡ nào | Đi theo thì nhỏ hơn người, ra tuyệt kỹ mới to | Đề xuất của ChatGPT, chưa ai chọn |
| Khi nào đeo băng trán | Vẽ băng trán thành mảnh rời. Trao lúc nào thì theo [cốt truyện](../game/COT-TRUYEN.md) | Học viên chưa tốt nghiệp không đeo |

## Lỗi trong luật mà ChatGPT chỉ ra, đã kiểm lại

- Thế thân có bốn ấn trong `luat.js` nhưng năm ấn trong `thuat.js`.
- `luat.js` còn ba làng, chín tộc. `lang.js` đã có năm làng, mười tám tộc.

---

# PHONG VÂN — Kế hoạch mỹ thuật và bộ tài nguyên toàn game

**Ngày rà soát 25/12/2026 · Chuẩn hình ảnh theo mẫu 2**

Mình đã giải nén ZIP, rà soát 60 tệp văn bản và dữ liệu trong kho, xem bốn bảng hình đã làm, đối chiếu ảnh mẫu với tài liệu thiết kế và chạy các bảng dữ liệu JavaScript để kiểm đếm.

Kết luận quan trọng nhất là **chưa nên sản xuất hình hàng loạt**. Cần duyệt ba hình thử ở đúng kích thước trong game, sau đó mới triển khai những bộ hình còn lại.

Vấn đề lớn nhất của kho hình hiện tại là nhiều hình khác màu, khác quần áo nhưng vẫn tạo cảm giác cùng một nhân vật. Nếu tiếp tục cách làm này với 132 quái và 18 gia tộc, chi phí vẽ sẽ rất lớn mà thế giới vẫn thiếu sự đa dạng.

---

# I. Kết quả kiểm kê tài liệu

## 1. Những con số thực tế

| Nội dung | Số lượng kiểm được | Căn cứ |
|---|---|---|
| Làng khởi đầu | **5** | lang.js |
| Gia tộc hoặc trường phái | **18** | lang.js |
| Thầy cô có tên tại năm làng | 10 | lang.js |
| Bạn học đã có tên trong luật Học viện | 3 | luat.js |
| Nhân vật đối chiếu từ phim | 101 | NHAN-VAT-101.csv |
| Chặng hành trình | 38 | HANH-TRINH.md |
| Chặng có bảng sức mạnh và quái | **22** | suc-manh.js, quai.js |
| Quái | **132** | quai.js |
| Kiểu hành vi quái | 14 | quai.js |
| Trận trùm trong mã | **34** | quai.js |
| Trùm thế giới ghi riêng trong hành trình | 2 | HANH-TRINH.md |
| Thuật | **128** | thuat.js |
| Thuật gia tộc | 54 | 18 tộc × 3 thuật |
| Kiểu tác động của thuật | 15 | thuat.js |
| Trạng thái tác động đặc biệt | 11 | thuat.js |
| Ấn tay | 12 | thuat.js |
| Hệ chakra cơ bản | 5 | thuat.js |
| Cấp nâng mỗi thuật | 7 | thuat.js |
| Ô thuật mang theo | 5 | Quyết định và mã |
| Vĩ thú | 9 | KE-HOACH.md |
| Bộ báu vật | 4 | QUYET-DINH.md |
| Thành phần của bốn bộ báu vật | 35 | 9 + 9 + 7 + 10 |
| Tranh kể chuyện | Khoảng 40 | QUYET-DINH.md |
| Địa điểm xuất hiện trùm khác mã nhau | 61 | Đếm từ quai.js |
| Nhánh điện ảnh | 10 | NGOAI-TRUYEN.md |
| Mục ngoại truyện bổ trợ | 9 | NGOAI-TRUYEN.md |

Có ba điểm cần hiểu đúng.

- **34 trận trùm không đồng nghĩa 34 nhân vật.** Có trận bốn người, sáu người, nhiều hình dạng và cả bản sao người chơi.
- **61 địa điểm trùm không đồng nghĩa 61 bức nền hoàn chỉnh.** Nhiều địa điểm có thể sử dụng chung bộ địa hình.
- **101 nhân vật đối chiếu phim chưa phải danh sách 101 nhân vật bắt buộc phải vẽ.** Còn phải phân vai thành người xuất hiện trực tiếp, người chỉ xuất hiện trong tranh và người được nhắc qua lời thoại.

## 2. Những phần tài liệu đang mâu thuẫn

| Vấn đề | Nội dung khác nhau | Đề xuất xử lý |
|---|---|---|
| Tên làng | Quyết định cũ giữ tên trong phim. Yêu cầu lần này muốn làng do mình sáng tạo | Giữ đặc tính năm vùng, thiết kế và đặt tên riêng cho Phong Vân |
| Số làng | luat.js còn 3 làng, 9 tộc. lang.js có 5 làng, 18 tộc | Lấy 5 làng, 18 tộc làm căn cứ sản xuất |
| Hệ chakra | Kế hoạch và luật cũ bốc ngẫu nhiên. Quyết định mới cho tự chọn | Theo quyết định mới, chưa vẽ giao diện bốc hệ |
| Số thuật | Câu hỏi dự tính khoảng 100 | Dữ liệu hiện tại có 128 |
| Số tư thế | Câu hỏi đề xuất 12. CAN-HINH.md yêu cầu 16 | Giữ tối thiểu 16, bổ sung chuyển động cần thiết |
| Thế thân | Luật Học viện dùng 4 ấn. Bảng thuật mới dùng 5 ấn khác thứ tự | Cần thống nhất trước khi dựng bài thi |
| Mộc nhân | Mẫu 2 ghi 3/10. Luật yêu cầu hạ 5 | Dùng 5 theo luật hiện tại |
| Nhận băng trán | Luật chuyển thành Hạ nhẫn sau khi thi. Cốt truyện đặt nghi thức nhận băng ở bài 9 | Tách trạng thái thi đỗ và cảnh trao băng |
| Máu | Quyết định không máu. Trùm bất tử có cơ chế dùng máu | Thể hiện bằng dấu chakra liên kết màu đỏ sẫm |
| Phần thưởng trùm | Quyết định nói người góp sức được tính. Mã đặt ngưỡng 3%. Trùm thế giới có luật khác | Tách bảng thưởng trùm truyện và trùm thế giới |
| Hình cũ | Một số README ghi đã có hoặc đã sửa | Theo đánh giá mới nhất của chủ dự án, toàn bộ là hình tạm |

Phần thiết kế dưới đây sử dụng logic Naruto và Naruto Shippuden đã được đối chiếu trong kho. Các tên mới, màu sắc, dáng và chuyển động do mình đề xuất riêng cho Phong Vân. Những gia tộc được phân bổ trong mã game cũng chưa chắc đều là gia tộc chính thức của phim.

---

# II. Chốt quy chuẩn mỹ thuật theo mẫu 2

## 1. Mẫu hình ảnh phải theo

Cần lấy sự đồng bộ giữa nhân vật, cảnh vật và giao diện trong ảnh này làm chuẩn.

| Thành phần | Quy chuẩn đề xuất |
|---|---|
| Phong cách | Pixel art chi tiết, hạt rõ, cạnh sắc |
| Tỷ lệ người | Khoảng 2,5–2,8 đầu |
| Góc nhìn | Màn hình ngang, nhân vật nhìn nghiêng ba phần tư |
| Viền nhân vật | Tím đen hoặc xanh đen, dày 1–2 hạt gốc |
| Tóc | Chia thành mảng lớn, nhận ra kiểu tóc khi thu nhỏ |
| Mắt | To vừa, rõ hướng nhìn, đọc được cảm xúc |
| Tô bóng | 3 bậc chính, thêm điểm sáng nhỏ khi cần |
| Ánh sáng | Từ trên bên trái |
| Cảnh xa | Sáng hơn, giảm tương phản, ít viền đen |
| Cảnh gần | Màu đậm, rõ vật liệu, phân biệt được mặt đứng |
| Hiệu ứng | Pixel art, hình khối rõ, không che kín nhân vật |
| Giao diện | Khung vàng đồng, nền xanh đậm, nút lớn đọc được |

### Những điều cần sửa từ các hình cũ

Qua bốn bảng trong hinh-da-co, mình thấy các vấn đề sau.

- Nhân vật chính có nhiều tư thế nhưng các biến thể khác dễ bị hiểu thành cùng một người thay trang phục.
- Một số nhân vật có băng trán ngay từ giai đoạn học viên.
- Các biểu tượng có độ chi tiết và cách viền khác nhau.
- Nhiều hiệu ứng chỉ thay màu hoặc thay hướng của cùng một luồng năng lượng.
- Cảnh là những bức hoàn chỉnh, khó tách địa hình, vật tương tác và lớp chuyển động.
- Mộc nhân, bia tập và đồ trang trí dễ bị nhầm với đối tượng người chơi có thể đánh.

**Quy tắc duyệt mới:** che toàn bộ màu, chỉ giữ bóng đen. Nếu hai nhân vật quan trọng vẫn khó phân biệt bằng dáng thì phải sửa tạo hình trước khi tô màu.

## 2. Giải quyết vấn đề khung 384×320 và người cao 110 điểm ảnh

Đây là việc nên giải quyết đầu tiên.

Mình đề xuất sử dụng **một hạt vẽ gốc bằng hai điểm ảnh trên màn hình tham chiếu 1366×768**.

| Thành phần | Cỡ vẽ gốc | Cỡ hiển thị tham chiếu |
|---|---|---|
| Khung nhân vật | 96×80 | 192×160 |
| Chiều cao phần người | 54–58 | 108–116 |
| Điểm đặt chân | (48,76) | (96,152) |
| Ô địa hình | 16×16 | 32×32 |
| Bia tập | 32×48 | 64×96 |
| Mộc nhân | Khoảng 36×52 | 72×104 |
| Kunai | 20×20 | 40×40 |
| Biểu tượng thuật | 32×32 | 64×64 |
| Khung nhìn màn hình | 683×384 | 1366×768 |

Để tương thích với tài liệu hiện có, nhân vật vẫn có thể xuất thành PNG **384×320**, bằng cách phóng bản gốc 96×80 lên đúng bốn lần.

Điểm chân khi đó vẫn là **(192,304)** như CAN-HINH.md.

Không vẽ từng chi tiết trực tiếp ở 384×320 rồi thu nhỏ tùy ý, vì làm vậy dễ khiến tóc rất mịn nhưng đất, cây và vật phẩm lại có hạt pixel lớn.

Tỷ lệ hiển thị 0,457 ghi trong README là gợi ý cho hình cũ. Mình đề xuất thử tỷ lệ 0,5 với bộ mới, kiểm tra trên điện thoại rồi mới khóa quy cách.

---

# III. Bộ tài nguyên cần sản xuất

**Cách đọc bảng**

- Số liệu có trong tài liệu hoặc mã được ghi trực tiếp.
- Những số chưa có căn cứ hoàn chỉnh được ghi là **đề xuất**.
- Cỡ vẽ dưới đây là kích thước gốc, trước khi phóng để xuất tệp.
- Ưu tiên 1 là Học viện, ưu tiên 2 là những vùng đầu, ưu tiên 3 trở đi là mở rộng toàn game.

## Nhóm A — Nhân vật và sinh vật

| Nhóm | Số lượng | Cỡ gốc | Tư thế, khung | Có thể dùng lại | Bắt buộc vẽ riêng | Ưu tiên |
|---|---|---|---|---|---|---|
| Nhân vật ghép bộ phận | 2 giới tính, 3 tóc để chọn, 18 dấu tộc | 96×80 | 16 tối thiểu, đề xuất 24 | Khung xương, tay chân, quần áo phù hợp | Tóc, mặt, dấu tộc, phụ kiện đặc trưng | 1 |
| Bạn học | 3 trong luật | 96×80 | 4–8, bạn đấu tập 8–12 | Chuyển động cơ bản | Dáng, đầu, tóc, cách đứng | 1 |
| Thầy cô | 10 tên trong 5 làng | 96×80 hoặc 112×96 | 4–12 | Một số động tác giảng bài | Tuổi, dáng, nghề, vật dụng | 1–2 |
| Dân làng | 16 mẫu cũ, tổng mới chưa chốt | 96×80 | 2–6 | Áo thường, túi, giỏ | Dáng người, nghề nghiệp | 2 |
| Nhân vật truyện | 101 vai đối chiếu, chưa chốt số vẽ | 96×80 đến 128×112 | 4–24 | Khung vận động chung | Vai quan trọng, hình dạng chiến đấu | 2–5 |
| Quái | 132 | 64×64 đến 192×144 | 5–10 trạng thái | Thân cùng giống, chuyển động họ hàng | Đầu đàn, loài khác, cơ chế khác | 1–5 |
| Trùm | 34 trận trong mã và 2 trùm thế giới riêng | 128×112 đến 512×384 | 12–30 tùy trận | Một phần động tác, hình dạng cũ | Đòn đặc biệt, chuyển pha, dấu báo | 1–5 |
| Vĩ thú | 9 | 256×192 đến 512×384 | 12–20 | Khói, chakra, bụi đất | Toàn bộ dáng và hành vi từng con | 3–5 |
| Thú triệu hồi | Chưa chốt số loài | 80×64 đến 320×240 | 8–16 | Khói gọi thú, dấu giao ước | Thân, dáng chạy, đòn của từng loài | 3 |

### Cấu tạo nhân vật đề xuất

Sáu nhóm trang bị có thể giữ để người chơi dễ hiểu. Bên trong hệ thống vẽ cần tách thêm những phần có thể nằm trước hoặc sau cơ thể.

| Thứ tự từ sau ra trước | Bộ phận |
|---|---|
| 1 | Tóc sau, đuôi tóc |
| 2 | Túi lưng, áo choàng, vật đeo |
| 3 | Tay phía xa |
| 4 | Chân và giày phía xa |
| 5 | Quần, hông và chân gần |
| 6 | Giày phía gần |
| 7 | Thân áo |
| 8 | Đầu, mặt, tai |
| 9 | Tóc trước |
| 10 | Băng trán và dấu gia tộc |
| 11 | Tay phía gần |
| 12 | Vũ khí khi ra đòn |
| 13 | Hiệu ứng bên ngoài |

Một số lớp đổi thứ tự khi đấm, kết ấn, chạy hoặc ngã.

Không cần vẽ 13 ảnh mới cho mọi tư thế nếu bộ phận không thay đổi. Ví dụ mặt đứng có thể dùng lại cho chạy và nhảy, chỉ thay vị trí.

### Bộ 24 khung nhân vật đề xuất

| Nhóm | Khung | Số |
|---|---|---|
| Đứng | Đứng thường, thở | 2 |
| Chạy | Chân trái, qua giữa, chân phải, qua giữa đối bên | 4 |
| Nhảy | Lấy đà, lên, rơi, tiếp đất | 4 |
| Đánh | Đấm trái, đấm phải, đá | 3 |
| Phòng thủ | Né, phòng thủ | 2 |
| Dùng thuật | Ném, kết ấn, phóng thuật, dồn chakra | 4 |
| Bị đánh | Trúng đòn, gục | 2 |
| Sinh hoạt | Ngồi thiền, cúi chào, ăn mừng | 3 |
| **Tổng** |  | **24** |

Viết bài và những động tác riêng của nhiệm vụ có thể bổ sung sau.

---

## Nhóm B — Cảnh và đồ vật

| Nhóm | Số lượng căn cứ | Cỡ gốc đề xuất | Trạng thái | Dùng lại | Vẽ riêng | Ưu tiên |
|---|---|---|---|---|---|---|
| Làng | 5 | Tối thiểu 836×470 mỗi cảnh dài | Ngày, tối, đêm | Mây, cây phù hợp, nền đất | Kiến trúc, cổng, đường chân trời | 1–2 |
| Ba chương mở đầu | 5 × 3 nội dung | Theo chiều dài bản đồ | Theo nhiệm vụ | Bộ địa hình cùng làng | Địa điểm và bài thử đặc trưng | 2 |
| Vùng hành trình | 38 chặng | 836×470 trở lên | Theo cảnh | Bộ ghép địa hình | Địa danh quan trọng | 2–5 |
| Địa điểm trùm | 61 mã địa điểm | Rộng tùy trận | Bình thường, chiến đấu, hư hại | Núi, hang, rừng, nước | Địa hình phục vụ cơ chế trùm | 2–5 |
| Địa hình ghép | Chưa có tổng | Ô 16×16 | 1–4 | Đất, đá, cỏ, mép nền | Vật liệu từng vùng | 1 |
| Đồ tập Học viện | 4 nhóm tương tác chính | 32×32 đến 96×80 | 2–4 | Vật liệu gỗ, dây | Mộc nhân, mộc xoay, bia, gỗ thế thân | 1 |
| Đồ trang trí | Chưa có tổng | 16×16 đến 160×128 | 1–6 | Đèn, thùng, đá, bụi cây | Công trình nhận diện | 1–3 |
| Thời tiết | Có ngày đêm theo giờ thật | Theo màn hình | 4–12 | Mưa, bụi, sương | Bão cát, tuyết, sét đặc thù | 2–4 |

### Một cảnh nên chia thành bảy lớp

| Lớp | Nội dung | Tốc độ cuộn đề xuất |
|---|---|---|
| 1 | Trời, mặt trời, trăng | 0% |
| 2 | Mây, núi xa | 10% |
| 3 | Núi gần, rừng xa | 25% |
| 4 | Nhà, tháp, công trình phía sau | 50% |
| 5 | Sân, mặt đất, bậc nhảy | 100% |
| 6 | Người, quái, đồ tương tác | 100% |
| 7 | Lá gần, cành cây, bụi tiền cảnh | 105–115% |

Phần mặt đất phải được ghép từ ô. Công trình lớn và cảnh xa có thể vẽ thành từng mảng nguyên.

Cùng một khu rừng có thể chuyển từ ban ngày sang đêm bằng thay bảng màu, ánh sáng, đom đóm và đèn. Những vật thể đặc trưng của nhiệm vụ đêm vẫn cần hình riêng.

---

## Nhóm C — Vật phẩm, trang bị và báu vật

| Nhóm | Số lượng | Cỡ gốc | Khung | Dùng lại | Vẽ riêng | Ưu tiên |
|---|---|---|---|---|---|---|
| Trang bị nhìn thấy | 5 phần đã chốt, đề xuất thêm đồ lưng | Khớp 96×80 | Theo khung người | Đổi màu cùng kiểu may | Kiểu áo, giáp, giày khác dáng | 1–2 |
| Nhẫn cụ | Chưa có danh sách đầy đủ | 20×20 đến 32×32 | 1–4 | Xoay, đổi hướng | Kunai, phi tiêu, bùa, dây | 1 |
| Đồ hồi phục | Chưa chốt | 24×24 hoặc 32×32 | 1–3 | Bình, túi cùng loại | Cơm, mì, thuốc đặc biệt | 1–2 |
| Nguyên liệu | Chưa chốt | 24×24 | 1 | Mức chất lượng | Nhóm vật liệu khác nhau | 2 |
| Báu vật | 35 thành phần theo bốn bộ | 32×32 | 1–6 | Khung chất lượng, ánh sáng | 7 kiếm, 10 nhẫn, dấu từng mảnh | 3 |
| Thưởng bộ báu vật | 4 bộ × 4 lựa chọn | 32×32 đến 64×64 | 1–6 | Nền biểu tượng | Dấu thưởng theo công dụng | 3 |
| Tiền tệ | Vàng, ngọc đã được nhắc tới | 16×16 hoặc 24×24 | 1–4 | Ánh sáng | Hình tiền và ngọc | 1 |

Hai bộ chín mảnh chakra có dùng chung vật phẩm hay không vẫn chưa rõ. Vì vậy 35 là số vị trí thành phần theo thiết kế, chưa chắc cần 35 hình hoàn toàn khác nhau.

---

## Nhóm D — Thuật và hiệu ứng

### Kiểm đếm chính xác 128 thuật

| Nhóm thuật | Số lượng |
|---|---|
| Cơ bản | 6 |
| Di chuyển | 4 |
| Thể thuật | 9 |
| Nhẫn cụ | 8 |
| Hỏa | 5 |
| Phong | 5 |
| Lôi | 5 |
| Thổ | 5 |
| Thủy | 5 |
| Ảo thuật | 6 |
| Y thuật | 5 |
| Phong ấn | 5 |
| Thuật theo truyện | 6 |
| Gia tộc | 54 |
| **Tổng** | **128** |

Riêng Kỳ Lân Sấm nằm trong nhóm thuật truyện nhưng mang hệ Lôi. Nếu đếm theo thuộc tính hệ sẽ có 26 thuật mang một trong năm hệ.

### Tài nguyên cần làm

| Tài nguyên | Số lượng | Cỡ gốc | Khung | Dùng lại và vẽ riêng |
|---|---|---|---|---|
| Biểu tượng thuật | 128 | 32×32 | 1 | Mỗi thuật một hình dễ nhận |
| Biểu tượng ấn tay | 12 | 32×32 | 1 | Vẽ riêng từng thế tay |
| Biểu tượng hệ | 5 | 24×24 | 1 | Dùng trong hồ sơ và bảng thuật |
| Dấu gia tộc | 18 | 24×24 | 1 | Mỗi tộc một dấu |
| Trạng thái đặc biệt | 11 | 16×16 | 2–6 | Dùng chung giữa các thuật có cùng trạng thái |
| Hiệu ứng cơ sở | Đề xuất 36 bộ | 32×32 đến 128×128 | 4–12 | Ghép thành nhiều thuật |
| Hiệu ứng tuyệt kỹ | Đề xuất 20–30 bộ đầu | 128×128 trở lên | 8–20 | Vẽ riêng theo thuật quan trọng |
| Phản ứng giấy chakra | 5 | 32×32 | 4–8 | Phải khác chuyển động |
| Hiệu ứng trúng đòn | Đề xuất 8 | 32×32 | 3–6 | Dùng chung theo loại sát thương |

Không cần làm 128 × 7 bộ hiệu ứng cho bảy cấp thuật. Có thể giữ hình cơ bản và tăng số hạt, chiều dài, nhịp chuyển động ở các cấp cao.

---

## Nhóm E — Giao diện, kể chuyện và âm thanh

| Nhóm | Số lượng | Cỡ | Trạng thái hoặc thời lượng | Tái sử dụng | Ưu tiên |
|---|---|---|---|---|---|
| Giao diện chiến đấu | 1 bộ | Theo màn hình | Thường, nhấn, khóa, hồi chiêu | Dùng toàn game | 1 |
| Khung bảng thông tin | Đề xuất 8 kiểu khung | 16×16 đến 64×64, ghép co giãn | 2–4 | Dùng chung nhiều cửa sổ | 1 |
| Cửa sổ chức năng | Chưa chốt tổng, đề xuất lập trước 24 màn | Theo màn hình | Theo chức năng | Khung, nút, danh sách | 1–3 |
| Biểu tượng chức năng | 38 hình cũ, tổng mới chưa chốt | 24×24 hoặc 32×32 | 1–3 | Khung chung | 1 |
| Tranh truyện | Khoảng 40 | 1366×768 hoặc 1920×1080 | 1–3 lớp | Có thể dùng lại bối cảnh | 2–5 |
| Chân dung hội thoại | Chưa chốt | 96×96 | 3–5 biểu cảm | Dùng lại đầu nhân vật | 2 |
| Âm thanh thuật | 128 dấu hiệu âm thanh | Âm thanh ngắn | 0,2–3 giây | Ghép âm nền, âm ra đòn, âm chạm | 1–5 |
| Âm thanh môi trường | Chưa chốt | Vòng lặp | 20–60 giây | Dùng chung theo vùng | 1–3 |
| Âm thanh giao diện | Đề xuất 12–16 tiếng | Âm thanh ngắn | 0,1–1 giây | Dùng toàn game | 1 |
| Nhạc nền | Chưa chốt, đề xuất 10–14 bản | Vòng lặp | 60–150 giây | Theo vùng và tình huống | 2–5 |
| Lồng tiếng | 0 | — | — | Theo quyết định không dùng giọng | — |

Kho cũ có 22 hiệu ứng × 12 khung và 6 âm thanh. Các số này là hiện trạng tài nguyên thử, chưa đủ để coi là bộ hoàn chỉnh.

---

# IV. Thiết kế nhận dạng riêng cho năm làng

Mình dùng tên trong mã ở cột đầu để tiện đối chiếu, kèm tên mới đề xuất cho Phong Vân. Tên mới chưa phải quyết định chính thức.

| Làng trong mã | Tên riêng đề xuất | Dáng kiến trúc và vật liệu | Màu chủ đạo | Chuyển động và dấu hiệu |
|---|---|---|---|---|
| Lá | **Thanh Lâm** | Nhà gỗ nhiều mái, cầu trên tán cây, tháp chuông | Xanh lá, đỏ son, vàng nắng | Lá xoay, dây cờ đung đưa, người bật qua cành |
| Cát | **Hoàng Sa** | Nhà đất nện hình vòm, tháp hứng gió, mái vải | Vàng đất, đỏ gạch, xanh ngọc | Cát lướt sát sàn, áo choàng quấn người, bước thấp |
| Sương Mù | **Hải Vụ** | Nhà sàn, cọc đá, cầu gỗ, dây neo | Lam xám, bạc, xanh biển | Sương cuộn ngang, nước nhỏ, người lướt nhanh rồi mất dấu |
| Mây | **Thiên Lôi** | Nhà bám đỉnh núi, tháp đồng, cầu dây cao | Vàng sáng, trắng, tím than | Mây luồn dưới chân, cờ giật mạnh, người lao ngắn cực nhanh |
| Đá | **Xích Nham** | Khối đá chồng tầng, nhà khoét vách, cầu treo | Nâu đỏ, đồng, xám than | Bụi rơi, đá rung, bước nặng, bật qua vực |

### Biểu tượng làng mới

Không sử dụng biểu tượng trán trong phim và cũng không dùng lại nguyên biểu tượng của mẫu 2 cho cả năm làng.

| Làng | Biểu tượng đề xuất |
|---|---|
| Thanh Lâm | Ba hạt mầm ôm một hình thoi |
| Hoàng Sa | Hai đồi cát cắt qua mặt trời vuông |
| Hải Vụ | Một giọt nước bị chia bởi ba nét ngang |
| Thiên Lôi | Hai đỉnh núi nối bởi đường gấp khúc |
| Xích Nham | Ba phiến đá lệch tâm tạo thành cổng |

Logic nhận dạng xuất phát từ môi trường sinh sống và cách ninja luyện tập. Người chơi phải nhận ra làng đang đứng ngay cả khi chưa nhìn tên bản đồ.

### Học viện của từng làng

| Làng | Hình ảnh sân học viện | Bài tập nhận diện |
|---|---|---|
| Thanh Lâm | Cây đại thụ, hiên gỗ, lá rơi | Giữ lá và chạy trên thân cây |
| Hoàng Sa | Hẻm đá có mái che | Giữ bầu nước giữa gió cát |
| Hải Vụ | Sàn gỗ trên hồ | Tìm chuông bằng âm thanh |
| Thiên Lôi | Sân treo giữa hai đỉnh núi | Phối hợp hai người cùng ra đòn |
| Xích Nham | Sân đá trong lòng núi | Giữ đá và điều khiển trọng lượng |

Đây là cách biến ba chương đầu riêng của năm làng thành khác biệt thực sự trong hình ảnh.

---

# V. Nhận dạng riêng cho 18 gia tộc

Tên trong bảng là tên đối chiếu từ lang.js. Các mẫu trang phục, vật liệu và chuyển động dưới đây là thiết kế riêng đề xuất.

## 1. Thanh Lâm — Sáu gia tộc

| Gia tộc | Dáng nhận diện | Màu và chất liệu | Chuyển động đặc trưng, lý do |
|---|---|---|---|
| Hyūga | Thân thẳng, hai bàn tay mở, tay áo rộng | Trắng ngà, tím nhạt, vải mềm | Xoay gót và đánh bằng lòng bàn tay vì nhắm dòng chakra |
| Nara | Người mảnh, vai thả, tay thường đặt thấp | Rêu, đen, vải thô | Ít di chuyển khi ra thuật, bóng bò sát đất để trói |
| Akimichi | Thân tròn, đai lớn, bao thức ăn | Đỏ gạch, kem, da dày | Dồn trọng lượng rồi lăn, phình to từng phần |
| Inuzuka | Lưng chúi, chân khuỵu, thú đồng hành | Nâu đỏ, lông thú, da thuộc | Chạy thấp và vồ theo cặp vì phối hợp chó nhẫn |
| Yamanaka | Dáng cao thanh, tóc dài lệch, vòng cài hoa | Hồng tím, xanh bạc, lụa | Đứng tập trung, đưa hai tay định hướng tinh thần |
| Aburame | Áo hình chuông, cổ cao, mắt được che | Xanh đen, xám, vải nhiều lớp | Thân gần như đứng yên, đàn bọ tách khỏi tay áo |

## 2. Hoàng Sa — Ba gia tộc hoặc trường phái

| Gia tộc | Dáng nhận diện | Màu và chất liệu | Chuyển động đặc trưng |
|---|---|---|---|
| Kazekage | Bình cát dẹt hình bán nguyệt sau lưng | Vàng xỉn, xanh ngọc, gốm | Người đứng yên, cát tự nâng lên đỡ đòn |
| Đội Con Rối | Bọc rối dài lệch vai, ngón tay xòe | Tím mận, gỗ sơn, dây | Tay giật ngắn, rối tấn công từ xa |
| Phái Quạt Gió | Quạt nhiều nan hình cánh lệch | Trắng cát, xanh lam, kim loại | Bước chéo, xoay hông, quạt mở rồi gập |

## 3. Hải Vụ — Ba gia tộc

| Gia tộc | Dáng nhận diện | Màu và chất liệu | Chuyển động đặc trưng |
|---|---|---|---|
| Hōzuki | Thân mềm, bình nước ngang hông | Lam trong, bạc, thủy tinh | Người tan thành dòng nước rồi tụ lại |
| Yuki | Áo nhiều vạt nhọn, trâm băng | Xanh băng, trắng, pha lê | Trượt nhẹ, đổi vị trí giữa các mặt băng |
| Kaguya | Vai nhô, cẳng tay có giáp ngà | Trắng xương, đỏ sẫm, vật liệu ngà | Xoay người như múa, mọc lưỡi xương từ tay |

## 4. Thiên Lôi — Ba gia tộc hoặc trường phái

| Gia tộc | Dáng nhận diện | Màu và chất liệu | Chuyển động đặc trưng |
|---|---|---|---|
| Yotsuki | Vai rộng, cổ tay lớn, chân trụ khỏe | Vàng đồng, chàm, kim loại | Nén người rồi lao thẳng như sét |
| Chinoike | Áo choàng dài, mắt đỏ tối | Đỏ rượu, đen, vải bóng | Di chuyển chậm, tạo dòng chất lỏng chứa sắt và ảo ảnh |
| Đội Kiếm Mây | Bao kiếm chéo dài vượt vai | Trắng, cobalt, thép | Đổi chân liên tục, nối nhiều nhát chém |

## 5. Xích Nham — Ba gia tộc hoặc trường phái

| Gia tộc | Dáng nhận diện | Màu và chất liệu | Chuyển động đặc trưng |
|---|---|---|---|
| Kamizuru | Khăn sọc, hộp tổ ong hình lục giác | Vàng mật, than, sáp | Ong bay thành cụm, mật rơi giữ chân |
| Đội Nổ | Hai túi lớn ngang hông, găng nặn đất | Cam đất, trắng phấn, đất sét | Nặn nhanh, thả sinh vật đất rồi lùi trước khi nổ |
| Dòng Tsuchikage | Giáp vai lệch, vòng đá lơ lửng | Đỏ nâu, bạc, đá | Bước lúc nặng lúc nhẹ, đá nổi và rơi theo trọng lượng |

**Lưu ý quan trọng:** dấu tộc phải gắn được lên nhiều kiểu trang bị. Nếu một người đổi áo làm mất toàn bộ dấu tộc thì hệ thống nhận dạng chưa đạt.

Mỗi tộc nên có ba mức thể hiện.

- Dấu nhỏ luôn hiện trên nhân vật.
- Một đặc điểm hình thể hoặc phụ kiện riêng.
- Một chuyển động đặc trưng khi dùng bí thuật.

---

# VI. Thiết kế 132 quái theo 22 chặng

## 1. Phân loại thực tế trong mã

| Loại quái | Số lượng |
|---|---|
| Người | 24 |
| Quái thú | 24 |
| Bóng | 20 |
| Thú lớn | 17 |
| Thú thường | 16 |
| Hồi sinh | 12 |
| Bản sao | 11 |
| Mộc hoặc vật canh giữ | 6 |
| Rối | 2 |
| **Tổng** | **132** |

Mỗi chặng có sáu mục quái, gồm ba thường, một tinh anh, một đầu đàn và một quái đêm.

Mình đề xuất thiết kế theo **họ chuyển động**. Ví dụ lợn rừng và lợn nanh dài có thể dùng chung cấu trúc chạy, nhưng đầu đàn phải có vai cao, nanh lớn, bờm cứng và tư thế báo húc khác.

Mục tiêu ban đầu khoảng **70–85 bộ thân gốc** cho 132 quái. Đây là dự toán mỹ thuật, cần phân tích từng con trước khi chốt số bộ thân thực tế.

## 2. Nhận dạng riêng cho từng chặng

| Chặng | Hình khối và vật liệu | Màu chủ đạo | Chuyển động và logic |
|---|---|---|---|
| HV — Học viện | Gỗ, dây rơm, thú nhỏ tròn | Nâu mật, cam, xanh lá | Mộc nhân rung, cáo vồ, lợn cúi đầu húc. Dạy đọc đòn |
| P01 — Chuyến đi đầu | Áo tơi rách, vuốt xích, bản sao nước | Lam xám, sắt gỉ | Kéo về gần, phục kích trong sương, tan thành nước |
| P02 — Rừng tử thần | Nhiều đốt, chân dài, vảy lớn | Xanh độc, nâu đen | Bò dưới đất, nhảy đột ngột, siết con mồi |
| P03 — Làng bị đánh | Giáp xâm nhập, rắn phá tường | Vàng cát, đỏ cháy | Phóng từ xa, phá vật cản, nhiều đầu tấn công |
| P04 — Thị trấn sòng bạc | Thân người nặng, dây nợ, túi thuốc | Đỏ rượu, vàng bẩn | Vệ sĩ nhảy đè, tay chân áp sát, sên để lại độc |
| P05 — Truy đuổi | Dây tơ, ống âm, quỷ nhiều chi | Tím đậm, xanh bệnh | Giữ chân bằng tơ, gọi quỷ, tạo đòn theo nhịp |
| P10 — Cứu làng Cát | Khớp rối, càng bọ cạp, đất sét | Đỏ gỗ, đồng, trắng phấn | Rối gập khớp, chim đất bay rồi nổ, bọ cạp chui cát |
| P11 — Hang thí nghiệm | Vảy trắng, ống đựng, da lột | Trắng lạnh, tím xám | Trườn, tách xác, bật khỏi vật chứa |
| P12 — Mộ và năm hệ | Đất nứt, giáp cũ, bùa phong ấn | Xám tro, xanh lục nhạt | Trồi khỏi đất, lắp lại cơ thể, phát chakra theo hệ |
| P13 — Kẻ săn thưởng | Mặt nạ dị dạng, chỉ đen, kim loại | Đen, đỏ cổ, màu hệ | Mỗi mặt nạ có đường bay và cách đánh riêng |
| P15 — Làng Mưa | Ống dẫn nước, mai cua, giấy gấp | Xanh dầu, thép xám | Bơi, trượt, bò trên ống, tách đầu, giấy bay |
| P17 — Làng đổ nát | Thú triệu hồi cỡ lớn, sừng và mỏ khoan | Nâu bụi, tím than | Húc phá nhà, đẻ thêm đầu, tàng hình và lao từ trên |
| P19 — Hội nghị | Giáp phiến, lông tuyết, mặt nạ thép | Trắng, xanh lạnh, đỏ son | Bước ngang phòng thủ, chém gọn, núp trong bão tuyết |
| P21 — Đảo sấm | Thú đảo cơ bắp, xúc tu, đuôi lớn | Xanh nhiệt đới, tím điện | Vượn đập đất, mực kéo, sóc phóng ngang |
| P22 — Đội quân hồi sinh | Giáp nứt, cung, bùa nổ | Xám xác, lam ma | Đi thành hàng, bật dậy sau khi gục, cần phong ấn |
| P24 — Chiến trường ảo ảnh | Vỏ ngao, dầu bóng, khối bụi, cát vàng | Vàng kim, xanh lục nhạt | Hình giả trượt lệch, bóng dầu phồng nổ, cát tràn |
| P25 — Hang gọi hồn | Đá vảy rắn, xương, quan tài | Trắng ngà, tím hang | Mở quan tài, ghép cơ thể, múa kiếm gãy nhịp |
| P27 — Quái thú chiến tranh | Mảnh thịt giả tưởng, gai gỗ, đuôi khổng lồ | Nâu tím, đỏ than | Mảnh nhỏ nhập thành lớn, đuôi quét và phóng gai |
| P28 — Không gian lệch | Mặt nạ vỡ, rễ, cọc đen | Đen tím, xanh rêu | Xuyên qua đòn, rễ hút, cọc mọc thành vòng |
| P30 — Trăng đỏ | Cầu đen, kén treo, rồng sét | Đỏ trăng, đen tuyền | Cầu lơ lửng truy đuổi, bóng biến mất, kén hồi sức |
| P33 — Nhiều cõi | Thỏ tuyết, đá sống, dung nham, axit | Trắng lạnh, cam nóng, xanh axit | Đổi môi trường, trượt băng, bò thành vũng, phun lửa |
| P34 — Trận cuối | Tay chakra, tượng đá, bóng ký ức | Lam trắng, đỏ tím | Bắt giữ, truy đuổi, tái hiện kỹ năng cũ, tượng đập đất |

### Quy tắc phân biệt sáu quái trong mỗi chặng

| Vai trò | Cách nhận ra |
|---|---|
| Quái thường 1 | Thân cơ bản, đòn dễ đọc |
| Quái thường 2 | Khác dáng và khoảng cách tấn công |
| Quái thường 3 | Có hành vi gây khó chịu hoặc hỗ trợ |
| Tinh anh | Thêm bộ phận chiến đấu và tư thế báo đòn rõ |
| Đầu đàn | Dáng lớn, trọng tâm và nhịp di chuyển khác |
| Quái đêm | Thay đổi hành vi, mắt sáng hoặc vật liệu phát quang |

Không nên biến một con quái ban ngày thành quái đêm chỉ bằng phủ màu tím.

---

# VII. Thiết kế từng trùm

Mỗi trùm cần có một dấu hiệu giúp người chơi đoán được cách đối phó ngay trong trận. Đây là điều đặc biệt quan trọng với lối chơi chọn mục tiêu, giữ đánh và tự bấm né đã chốt.

## 1. Từ Học viện đến P13

| Chặng | Trùm trong mã | Nhận diện hình ảnh và chuyển động |
|---|---|---|
| HV | Thầy Hắc Vân | Áo giáo viên xẻ chéo màu chàm, cuộn thuật bọc sáp. Giả dạng thầy thật, tư thế nói chuyện hơi lệch |
| P01 | Kiếm khách sương mù | Đao bản rộng khuyết cạnh, áo tơi ướt. Mất trong sương, xuất hiện bằng vệt nước dưới chân |
| P02 | Xà Nhân | Thân dài, cổ áo hình hàm rắn, da trắng ngà. Trườn sát đất rồi vươn người bắt mục tiêu |
| P03 | Cậu bé cát và quái thú | Bình gốm dẹt, cánh tay cát phình một phía. Cát tự dựng lá chắn, khi ướt chuyển nặng |
| P04 | Y sư phản làng | Áo ngắn xanh xám, đai túi thuốc. Dừng chân và ép hai bàn tay khi hồi máu |
| P05 | Lãnh Phong mang ấn | Dáng gọn, áo tối lệch vai. Dấu nguyền lan theo đường nứt, lưng mở thành các phiến giáp |
| P05 | Bốn thuộc hạ Âm Thanh | Bốn dáng riêng gồm thân nặng, chân dài căng tơ, người thổi sáo, cặp thân ghép. Đánh bổ trợ nhau |
| P10 | Người múa rối cát đỏ | Ba hình dạng gồm vỏ bọ cạp thấp, rối sắt cao và người điều khiển nhỏ. Chuyển pha bằng vỡ lớp vỏ |
| P10 | Thợ đất sét | Túi đất trắng, găng nặn lớn, sinh vật bay bằng đất. Trước khi tự nổ, bề mặt xuất hiện vết nứt sáng |
| P11 | Xà Nhân lột xác | Giữ đặc điểm của P02, thêm lớp da bong như vải. Lột ba lần và để lại xác cần xử lý |
| P12 | Cựu vệ binh gọi xác | Giáp lễ cũ màu đất, bốn dây nối từ lưng xuống đất. Dây căng khi hấp thụ sức mạnh |
| P13 | Kẻ bất tử | Vũ khí móc cong, vòng nghi thức dạng nhiều cạnh. Dấu chakra liên kết hiện giữa hai người |
| P13 | Kẻ nhiều tim | Thân bằng bó sợi đen, năm lõi có hình khác nhau. Từng lõi bung ra đánh theo hệ |

## 2. Từ P15 đến P25

| Chặng | Trùm trong mã | Nhận diện hình ảnh và chuyển động |
|---|---|---|
| P15 | Cô gái giấy | Áo làm từ phiến giấy xếp lớp, trắng lam. Cơ thể tách thành đàn giấy, dính lại khi gặp dầu và nước |
| P15 | Ba thân mắt vòng | Một thân gầy quan sát, một thân mang giáp, một thân gọi thú. Ba người quay đầu đồng thời |
| P17 | Sáu thân một ý chí | Sáu dáng chuyên biệt, mỗi người có vật dụng nghề riêng. Dòng nhìn nối nhau khi chia sẻ tầm mắt |
| P19 | Người cá mập | Vai rộng, da xanh xám, vũ khí vảy cá răng cưa. Bơi vòng và hút chakra khi áp sát |
| P19 | Lão già một tay đầy mắt | Thân gầy, tay bọc mười khóa hình mắt bằng ngọc. Mỗi lần hồi sinh tắt một khóa |
| P21 | Bóng của chính mình | Dùng chính bộ trang bị người chơi, thêm viền nước ngược sáng. Bắt chước năm thuật đang mang |
| P22 | Kiếm khách kim khâu | Thân mảnh, vũ khí dạng kim dài, dây thép bạc. Lướt qua nhiều người để nối dây |
| P22 | Cô gái nanh sét | Hai lưỡi kiếm ngắn hình chạc, giáp vàng xanh. Chụm kiếm dẫn sét xuống vũng nước |
| P22 | Kiếm khách bùa nổ | Cuộn giấy lớn gắn cán vũ khí, màu đỏ đồng. Chém tới đâu trải giấy nổ tới đó |
| P22 | Kiếm khách búa rìu | Một tay nặng, một tay nhẹ, dây xích dài. Ném búa rồi kéo rìu phá chắn |
| P22 | Kiếm khách kiếm đôi | Hai thanh ghép thành lưỡi đổi hình màu lam thép. Ra dấu thách đấu riêng một người |
| P22 | Người anh mắt đỏ | Áo tối rộng, cổ áo nhọn, ánh đỏ dưới mí. Đòn ảo bắt đầu bằng một nhịp ngẩng đầu |
| P24 | Thủ lĩnh sương cũ | Áo lễ màu ngọc trai, hình phản chiếu rung. Con ngao thật ẩn giữa các vật thể chiến trường |
| P25 | Người gọi hồn | Dáng cong, da vảy trắng, vòng rung sau lưng. Phát ánh chớp và sóng âm làm mất phương hướng |

## 3. Từ P27 đến trận cuối

| Chặng | Trùm trong mã | Nhận diện hình ảnh và chuyển động |
|---|---|---|
| P27 | Quái thú khổng lồ | Thân chiếm phần lớn nền, mười đuôi như rễ cây cổ. Mỗi đuôi là một mục tiêu riêng |
| P28 | Kẻ đeo mặt nạ | Mặt nạ gốm lệch tâm có đường nứt, áo xám. Cơ thể tách thành ô không gian khi đòn xuyên qua |
| P28 | Người hai màu | Thân chia hai vật liệu gỗ trắng và nhựa cây đen. Mọc lên từ đất, gọi bản sao người quen |
| P30 | Kẻ mạnh nhất thời loạn | Giáp phiến đỏ sẫm, nhiều vòng lơ lửng. Hút thuật vào lòng bàn tay, bóng tạo vết chân riêng |
| P33 | Bà tổ chakra | Áo dài nhiều tầng như màn trời, trắng ngọc. Nâng tay thay đổi màu và trọng lực toàn cảnh |
| P34 | Bà tổ hóa thỏ mười đuôi | Khối năng lượng hình thú, tai dài và đuôi phân nhánh. Hai bên thân có dấu phong ấn đối xứng |
| P34 | Lãnh Phong trận cuối | Giữ gương mặt người bạn từ Học viện, trang phục rách sau chiến tranh. Động tác nhanh dần rồi nặng dần vì kiệt sức |

## 4. Hai trùm thế giới trong hành trình

| Chặng | Trùm | Thiết kế |
|---|---|---|
| P14 | Rùa hồ sương | Mai đá như đảo nhỏ, rêu và san hô xanh. Thu chân lăn tròn, phả sương làm hiện nỗi sợ |
| P16 | Sên bong bóng | Thân ngọc trắng mềm, bọt ánh tím. Trườn chậm, nhốt người vào bong bóng để đồng đội giải cứu |

Hai trùm này được ghi trong hành trình nhưng chưa nằm trong 34 mục BOSS của mã hiện tại.

## 5. Mỗi trùm cần bao nhiêu khung?

| Loại | Số trạng thái đề xuất | Tổng khung dự kiến |
|---|---|---|
| Trùm đầu game | 7–10 | 12–18 |
| Trùm người thông thường | 10–14 | 20–32 |
| Trùm có hai giai đoạn | 14–20 | 30–50 |
| Trùm khổng lồ | 10–16 | 24–48 và các bộ phận rời |
| Trùm nhiều người | 8–14 mỗi người | Tính riêng từng thành viên |
| Trùm cuối | 18–30 | 45–80 |

Bất kỳ trùm nào cũng cần thể hiện được các thời điểm đứng, di chuyển, chuẩn bị đánh, ra đòn, kết thúc đòn, trúng đòn và gục.

Đặc biệt, động tác báo đòn phải kéo dài đúng thời gian mà luật chiến đấu cho phép người chơi phản ứng.

---

# VIII. Vĩ thú và thú triệu hồi

## 1. Vĩ thú

Tài liệu yêu cầu chín con, tuy nhiên chưa có đủ hồ sơ tạo hình và luật cho từng con. Bảng sau là hướng sáng tạo dựa vào đặc tính tương ứng trong phim.

| Số đuôi | Hình tượng riêng đề xuất | Vật liệu và màu | Chuyển động |
|---|---|---|---|
| 1 | Thú cát thân tròn tai lớn | Cát vàng, gốm nứt | Cuộn cát thành giáp, đập bụng tạo sóng |
| 2 | Linh miêu hai đuôi | Lửa lam, ngọc đen | Bật qua lại, để dấu chân cháy |
| 3 | Rùa đảo cổ | Đá phủ rêu, san hô | Cuộn mai, lăn và phun sương |
| 4 | Vượn núi lửa | Đá bazan, dung nham | Chống tay nhảy, đấm nứt đất |
| 5 | Thú móng guốc sừng dài | Trắng sứ, hơi nước | Phun hơi tăng tốc rồi húc |
| 6 | Sên thủy tinh | Ngọc trắng, bọt tím | Trườn và tạo màng bong bóng |
| 7 | Bọ cánh giáp | Xanh bọ hung, cánh hổ phách | Vỗ cánh đổi cao độ, tung phấn |
| 8 | Thú biển sừng cong | Tím mực, da biển | Vung xúc tu độc lập, phun mực |
| 9 | Linh thú chín dải đuôi | Cam đồng, than đỏ | Hạ thấp thân trước khi vồ, đuôi tạo sóng chakra |

Mỗi con cần dự trù ba loại tài nguyên.

- Hình dạng khổng lồ ngoài thế giới.
- Hiệu ứng sức mạnh bao quanh người đang mang vĩ thú.
- Biểu tượng phong ấn và trạng thái thời gian sở hữu.

Quái thú mười đuôi P27 là tài nguyên trùm riêng, không tính vào chín vĩ thú.

## 2. Thú triệu hồi

Kho chưa chốt số loài có thể ký giao ước. Quyết định đã rõ là mỗi người chỉ được chọn một loài cả đời.

Đề xuất thử sáu họ đầu tiên để kiểm tra độ đa dạng.

| Loài đề xuất | Dáng chuyển động | Vai trò hình ảnh |
|---|---|---|
| Cóc núi | Co chân rồi bật cao | Đập đất, chịu đòn |
| Rắn hang | Trườn theo đường cong | Siết và giữ chân |
| Sên thuốc | Bò thấp, tách thành phần nhỏ | Hồi phục, bảo vệ |
| Chó săn | Chạy sát đất, đánh hơi | Truy đuổi, phát hiện |
| Chim săn | Bay vòng rồi lao xuống | Trinh sát, đánh xa |
| Vượn đá | Chống tay bật nhảy | Áp sát, phá chắn |

Sáu loài này là danh sách đề xuất sản xuất thử, chưa phải danh sách đã duyệt của game.

---

# IX. Làm 128 thuật sao cho không giống nhau

## 1. Mỗi hệ phải khác cách vận động

| Hệ | Hình khối | Màu | Chuyển động |
|---|---|---|---|
| Hỏa | Đầu nhọn, lưỡi lửa, mảng tro | Vàng trắng, cam, đỏ | Bốc lên, nở rộng, tàn thành tro |
| Phong | Cung cong mỏng, khoảng rỗng | Trắng xanh, ngọc nhạt | Cắt ngang, xoáy, kéo lá và bụi |
| Lôi | Đường gãy góc, nhánh nhỏ | Trắng, xanh điện, tím | Chớp ngắn, giật đột ngột, tắt nhanh |
| Thổ | Khối vuông, phiến nứt | Nâu, vàng đất, xám | Trồi từ dưới, vỡ nặng, rơi xuống |
| Thủy | Giọt cong, lớp sóng, bọt | Xanh biển, trắng bạc | Dồn dòng, cuộn, văng rồi chảy xuống |

Ngay cả khi chuyển ảnh sang đen trắng, người chơi vẫn phải phân biệt được năm hệ qua hình dáng và chuyển động.

## 2. Bộ 36 hiệu ứng cơ sở đề xuất

| Nhóm | Số bộ | Nội dung |
|---|---|---|
| Chakra và kết ấn | 4 | Tụ tay, tỏa thân, dồn chân, giải phóng |
| Thể thuật | 5 | Đấm, đá, vệt lao, bụi chân, va đập |
| Năm hệ | 15 | Mỗi hệ có hình phóng, hình đường, hình vùng |
| Ảo thuật | 3 | Méo cảnh, bóng đôi, dấu mê |
| Y thuật | 2 | Hồi phục, giải trạng thái |
| Phong ấn | 3 | Dấu dưới đất, dây trói, khóa chakra |
| Thuật cơ bản | 4 | Phân thân, biến thân, thế thân, gọi thú |
| **Tổng** | **36** |  |

Các bộ này được ghép với hình riêng của từng thuật.

Ví dụ cùng hệ Hỏa có năm thuật trong dữ liệu.

| Thuật | Đặc điểm bắt buộc |
|---|---|
| Cầu Lửa | Một khối tròn nặng, đuôi lửa ngắn |
| Hoa Lửa | Nhiều tia nhỏ xòe ra |
| Rồng Lửa | Đầu thú có hàm, thân uốn dài |
| Tro Nổ | Đám tro tối đứng lại rồi phát nổ |
| Biển Lửa | Sóng lửa rộng bò trên mặt đất |

Một thuật hoàn chỉnh nên được xây từ bốn phần hình ảnh và âm thanh.

1. Báo hiệu trước khi dùng.
2. Hình xuất phát từ nhân vật.
3. Hình đường đi hoặc vùng tác động.
4. Hình và tiếng khi chạm mục tiêu.

Đây là cách tận dụng tài nguyên mà vẫn bảo đảm mỗi thuật có dấu hiệu riêng như chủ dự án đã yêu cầu.

---

# X. Rà lại tám câu hỏi ban đầu

| Câu | Đánh giá | Kết luận của giám đốc mỹ thuật |
|---|---|---|
| (a) Ghép sáu lớp đã đủ chưa? | Đã chốt một phần | Sáu nhóm đồ phù hợp. Khi vẽ cần tách trước sau như bảng 13 lớp. Đây là việc đội làm hình tự xử lý |
| (b) Mười hai tư thế đã đủ chưa? | Chưa đủ theo tài liệu | Giữ 16 cho Học viện, hướng tới 24 cho bộ người chơi hoàn chỉnh |
| (c) Vẽ ở kích thước nào? | Câu hỏi kỹ thuật hợp lý | Gốc 96×80, người cao khoảng 55 hạt, xuất 384×320 bằng phóng nguyên lần |
| (d) Nam nữ chung quần áo? | Chưa chốt | Đề xuất dùng chung cấu trúc, tách đầu tóc và những kiểu áo cần dáng riêng |
| (e) 132 quái có cần vẽ riêng? | Không nên đặt thành lựa chọn có hoặc không | Mỗi quái có nhận diện riêng, dùng chung chuyển động và thân khi cùng cấu tạo |
| (f) Mỗi trùm cần bao nhiêu tư thế? | Tài liệu chỉ cho ví dụ trùm đầu | Tính theo cơ chế chiến đấu, khoảng 7–30 trạng thái |
| (g) Cảnh nguyên bức hay chia lớp? | Kho đã định hướng chia lớp | Chia bảy lớp, mặt đất ghép ô, công trình và cảnh xa vẽ từng mảng |
| (h) Khoảng 100 thuật dùng hiệu ứng thế nào? | Cần sửa số lượng thành 128 | Dùng 36 bộ cơ sở đề xuất, thêm hình riêng cho từng cơ chế đặc biệt |

**Theo mình, không cần đem cả tám câu này hỏi chủ dự án.** Phần lớn đã có căn cứ hoặc thuộc trách nhiệm chuyên môn của người làm hình.

## Bảy câu thực sự nên hỏi chủ dự án

Mình viết theo dạng có thể gửi nguyên văn để chủ dự án trả lời nhanh.

### 1. Năm làng muốn đặt tên thế nào?

- **A.** Tên riêng hoàn toàn, vẫn giữ đặc điểm rừng, cát, sương, mây, đá.
- B. Giữ tên làng trong phim, tự thiết kế toàn bộ hình.
- C. Để mình đề xuất thêm nhiều tên rồi chọn.

**Đề xuất A**, phù hợp yêu cầu mới nhất.

### 2. Người chơi nam và nữ mặc cùng một bộ đồ thì muốn trông thế nào?

- **A.** Cùng kiểu áo quần, khác mặt, tóc và dáng nhẹ.
- B. Mỗi bộ đều có bản nam và nữ riêng.
- C. Một số bộ đặc biệt mới chia nam nữ.

**Đề xuất A cho giai đoạn đầu.**

### 3. Dấu gia tộc có luôn nhìn thấy khi thay trang bị không?

- **A.** Luôn thấy một dấu nhỏ, khi dùng bí thuật mới hiện đặc điểm lớn.
- B. Luôn hiện đầy đủ phụ kiện gia tộc.
- C. Chỉ hiện khi dùng bí thuật.

**Đề xuất A.**

### 4. Khi nhiều người đánh trùm, muốn nhìn hiệu ứng của người khác thế nào?

- A. Hiện đầy đủ tất cả.
- **B.** Hiện rõ của mình, giảm hiệu ứng người khác.
- C. Chỉ hiện đòn quan trọng của người khác.

**Đề xuất B**, đặc biệt khi một khu có 30–50 người.

### 5. Năm làng có cần thầy và bạn học khác nhau ngay từ đầu không?

- **A.** Mỗi làng có thầy và bạn riêng.
- B. Cùng bạn học, thay thầy và quần áo.
- C. Làm hoàn chỉnh một làng trước để thử, sau đó vẽ riêng các làng còn lại.

**Đề xuất C trong sản xuất, A trong bản hoàn chỉnh.**

### 6. Thú triệu hồi khi đi theo người chơi sẽ lớn cỡ nào?

- **A.** Bình thường nhỏ hơn người, khi ra tuyệt kỹ mới lớn.
- B. Luôn cao ngang người.
- C. Luôn giữ đúng kích thước từng loài, kể cả rất lớn.

**Đề xuất A.**

### 7. Lúc nào người chơi được đeo băng trán?

- **A.** Thi đỗ là được đeo ngay, sau đó đi lấy lại cuộn thuật.
- B. Thi đỗ nhưng phải hoàn thành đêm mất cuộn thuật mới được trao.
- C. Thầy trao trong buổi lễ khi gặp tổ mới.

**Đề xuất B** nếu muốn giữ đêm mất cuộn thuật thành cao trào tốt nghiệp. Nếu ưu tiên đúng luật đã chạy thì chọn A.

---

# XI. Bộ nhỏ nhất đủ chơi màn Học viện

## 1. Xác định đúng phạm vi

luat.js đang có chín nhiệm vụ theo thứ tự.

| Bài | Nội dung | Tài nguyên đặc biệt cần có |
|---|---|---|
| 1 | Nhập học | Thầy, ba bạn, hội thoại |
| 2 | Mộc nhân | Mộc nhân, đấm, đá, cộng tiềm năng |
| 3 | Chiếc lá | Lá trên trán, dồn chakra |
| 4 | Bia gỗ | Bia, kunai, dấu trúng |
| 5 | Ba thuật cơ bản | Phân thân, biến thân, thế thân, mộc xoay |
| 6 | Đấu tập | Lãnh Phong và động tác chiến đấu |
| 7 | Thi tốt nghiệp | Ném, đấu tập, phân thân |
| 8 | Đêm cuộn thuật cấm | Rừng đêm, kẻ bịt mặt, Hắc Vân |
| 9 | Tổ mới | Băng trán, đồng đội, thầy Thượng nhẫn |

Mình chia làm hai mốc để tránh vẽ thừa.

## 2. Mốc A — Đủ chơi từ nhập học tới thi đỗ

Đây là bộ nhỏ nhất mình khuyên sản xuất trước cho một sân học viện thử nghiệm.

### Nhân vật và đồ tập

| Tài nguyên | Số khung |
|---|---|
| Học viên chính | 16 |
| Thầy Bạch Mộc | 4 |
| Nhật Minh | 4 |
| Tiểu Mai | 4 |
| Lãnh Phong | 8 |
| Mộc nhân thường | 4 |
| Mộc nhân xoay | 4 |
| Bia sạch và bia trúng | 2 |
| Khúc gỗ đứng và đổ | 2 |
| Kunai | 1 |
| Lá | 1 |
| **Tổng hình trạng thái** | **50** |

50 hình ở đây là 50 trạng thái nhìn thấy sau khi ghép. Khi xuất từng bộ phận rời, số tệp sẽ cao hơn.

### Cảnh

- Một sân học viện chia lớp.
- Một bộ nền đất và bậc hiên.
- Một bộ cây, hàng rào, nhà trường, cờ và đồ trang trí.
- Một cảnh đấu tập dùng lại sân học viện.

### Hiệu ứng tối thiểu

| Hiệu ứng | Khung đề xuất |
|---|---|
| Đấm trúng | 4 |
| Đá trúng | 4 |
| Bụi chạy và tiếp đất | 4 |
| Né | 4 |
| Tụ chakra giữ lá | 6 |
| Phân thân | 6 |
| Biến thân | 6 |
| Thế thân | 6 |
| Mộc nhân báo xoay | 3 |
| Mộc nhân vỡ | 5 |
| Kunai trúng bia | 3 |
| Khói gục | 6 |
| **Tổng** | **57** |

### Giao diện tối thiểu

- Thanh máu, chakra và tên.
- Tên khu vực, nhiệm vụ và tiến độ.
- Cần di chuyển bên trái.
- Nút đấm, nhảy, né, tương tác.
- Năm ô thuật.
- Nút cơm hồi phục.
- Túi đồ, bảng tiềm năng, bảng hội thoại.
- Mũi tên chọn mục tiêu và thanh máu đối thủ.
- Bảng học thuật, kết ấn và thi.
- Bảng kết quả thi.

Ba thuật Học viện hiện sử dụng tổng cộng sáu loại ấn tay trong luật cũ. Nên vẽ đủ 12 biểu tượng ngay từ đầu để tránh phải đổi giao diện khi mở rộng.

### Âm thanh tối thiểu

Đề xuất khoảng 18 tiếng riêng, gồm bước chân, nhảy, đáp đất, đấm, đá, gỗ rung, gỗ vỡ, ném, trúng bia, mộc xoay, tụ chakra, ba thuật, chọn nút, hoàn thành bài, thi đỗ và thi trượt.

Có thể dùng một vòng âm thanh môi trường sân trường trong lần thử đầu.

## 3. Mốc B — Đủ chơi hết chín bài và luyện ngoài giờ

Bổ sung vào mốc A.

| Tài nguyên thêm | Số lượng đề xuất |
|---|---|
| Học viên nữ | 16 trạng thái ghép |
| Băng trán tốt nghiệp | 1 bộ phụ kiện |
| Thầy Thượng nhẫn | 4–8 trạng thái |
| Cáo rừng | 5–8 trạng thái |
| Lợn rừng | 5–8 trạng thái |
| Lợn nanh dài | 6–10 trạng thái |
| Dơi đêm | 4–6 trạng thái |
| Kẻ bịt mặt | 6–8 trạng thái |
| Thầy Hắc Vân | 7–12 trạng thái |
| Cuộn thuật cấm | 1 hình |
| Rừng ban ngày | 1 bộ lớp |
| Rừng ban đêm | Biến thể và vật thể riêng |
| Hiệu ứng giả dạng, ném và báo đòn | 3–5 bộ |

Trong tran.js, bản chiến đấu hiện tại thực sự dùng bốn khu gồm sân, rừng, đêm và đấu tập. Khu rừng đang đặt bốn con cáo cùng loại. Khu đêm có hai kẻ bịt mặt và một Hắc Vân.

Vì vậy, nếu chỉ kiểm thử đúng mã hiện tại, chưa cần vẽ đủ tất cả thú rừng ngay.

**Giới hạn của bộ nhỏ này:** đây là bản thử một làng. Bản mở đầu đầy đủ theo quyết định còn cần năm lựa chọn làng, 18 dấu gia tộc, nam nữ, các kiểu tóc và đoạn mở đầu điều khiển trưởng làng trong hai phút. Không nên nhầm bộ thử Học viện với bản mở game hoàn chỉnh.

---

# XII. Ba hình thử đầu tiên và lời nhắc vẽ bằng tiếng Anh

Mình chọn ba hình này vì chúng kiểm tra ba vấn đề quan trọng nhất.

1. Nhân vật chính có đúng mẫu 2 khi thu nhỏ không?
2. Nhân vật khác có thực sự khác nhau về dáng không?
3. Người, cảnh và đồ vật có cùng kích thước hạt pixel không?

Chưa làm bảng 16 tư thế ngay. Nếu hình đứng chưa đạt thì 15 hình còn lại cũng phải làm lại.

## Hình thử 1 — Học viên chính đứng

**Mục đích:** Chốt tỷ lệ, khuôn mặt, tóc, trang phục, viền và kích thước hạt.

- Khung xuất 384×320.
- Khung vẽ gốc 96×80.
- Người cao khoảng 55 hạt gốc.
- PNG nền trong suốt.
- Nhìn sang phải.
- Điểm chân (192,304).

```text
Create ONE original 2D pixel-art character sprite for an
original side-scrolling mobile ninja MMORPG called Phong Van.

Use the attached approved reference image, man-hinh-2.webp,
as the primary visual reference for character proportions,
pixel density, outline weight, lighting, color contrast and
the relationship between the character and the environment.

Draw ONLY the main academy student in a neutral combat-ready
standing pose, facing RIGHT in a readable three-quarter
side view.

CHARACTER DESIGN:
An original young male ninja academy student with a compact
body approximately 2.6 heads tall, a large expressive head,
short sturdy legs, clearly readable fists and slightly
oversized shoes.

Dark violet hair arranged in a few large, sharp, swept-back
locks, with a small tied section at the back. Strong eyebrows,
large determined eyes with visible white areas, warm skin,
a short red scarf flowing behind him, a dark navy training
outfit with small warm-gold trims, a cloth waist sash
and dark practical ninja shoes.

His forehead must be completely bare. He has not graduated.
Both hands are empty and visible. No permanent weapon.

PIXEL ART REQUIREMENTS:
Design on a strict 96 by 80 logical pixel grid.
The visible character should be approximately 55 logical
pixels tall including the hair.
Use genuinely visible square pixel clusters.
Use dark blue-black outlines, generally one logical pixel
thick, with selectively thicker outer corners.
Use three main flat shading levels per material and a few
small controlled highlights.
Light comes from the upper left.
Maintain a strong readable silhouette at actual gameplay size.

OUTPUT:
One single 384 by 320 pixel PNG, created by exact 4x
nearest-neighbor enlargement of the logical pixel artwork.
Transparent alpha background.
The ground-contact anchor is at x=192, y=304.
Keep the entire hair, scarf, hands and shoes inside the frame.
Leave transparent space around the figure.
No ground shadow baked into the character.

STRICTLY FORBIDDEN:
No forehead protector, no metal headband, no weapons,
no village logos from existing franchises, no copied anime
characters, no copyrighted game sprites, no text, no labels,
no scenery, no interface, no multiple poses, no vector art,
no smooth gradients, no anti-aliasing, no airbrushing,
no painterly texture, no 3D rendering, no blurred pixels,
no fake pixel-art filter and no watermark.
```

**Điều kiện đạt:** thu nhân vật xuống cao khoảng 110 điểm ảnh, vẫn nhận rõ mắt, tóc tím, khăn đỏ, nắm tay, quần áo và dáng đứng.

---

## Hình thử 2 — Ba bạn học và thầy Bạch Mộc

**Mục đích:** Giải quyết trực tiếp vấn đề nhiều hình giống nhau.

- Một bảng 4 cột × 1 hàng.
- Cỡ xuất 1536×320.
- Mỗi ô 384×320.
- Nền trong suốt.
- Bốn người khác nhau hoàn toàn về dáng.

```text
Create ONE horizontal pixel-art character lineup for Phong Van,
an original side-scrolling mobile ninja MMORPG.

Use the attached approved reference image man-hinh-2.webp
for visual style, pixel scale, outline thickness, compact
character proportions and lighting.

If the approved main student sprite is attached, use it ONLY
as a rendering-style and scale reference.

The goal of this image is to prove that four characters can
belong to the same game while remaining immediately
distinguishable by their black silhouettes alone.

LAYOUT:
A single horizontal row of exactly FOUR equally sized cells.
Final canvas 1536 by 320 pixels.
Each cell is 384 by 320 pixels, based on a 96 by 80 logical
pixel grid enlarged exactly 4x using nearest-neighbor.
Transparent alpha background.
Place each character's foot anchor at local x=192, y=304
within its own cell.
All four characters face RIGHT in a three-quarter side view.
No grid lines, no labels and no overlapping cells.

LEFT TO RIGHT:

1. NHAT MINH
A cheerful, energetic academy boy with a broad round head,
short uneven chestnut hair, a compact barrel-shaped torso,
a sleeveless ochre training vest, a green cloth belt and
large wrapped fists. He leans forward slightly as if eager
to run. His silhouette is broad and rounded.

2. LANH PHONG
A calm, competitive academy boy with a narrow angular face,
straight blue-black hair cut asymmetrically around the jaw,
a high folded training collar, a dark indigo short jacket
and light gray trousers. He stands upright with one fist low
and one hand defensively raised. His silhouette is narrow,
sharp and controlled. Avoid tall spiky hair.

3. TIEU MAI
A confident academy girl with two low rounded hair buns,
short curved side locks, a muted coral training tunic,
a cream waist wrap, practical dark trousers and small
reinforced shoes. One hand rests on her hip.
Her silhouette should be triangular and balanced.

4. MASTER BACH MOC
An elderly academy instructor with a broad forehead,
large white eyebrows, a high white ponytail, a long layered
white beard, a deep teal robe with restrained gold edging,
a curved wooden teaching staff and a slightly stooped posture.
He should be visibly older, wider and slightly taller
than the three students.

The three students have completely bare foreheads.
They are academy students who have not graduated.

STYLE:
Genuine handcrafted-looking pixel art with clearly visible
square clusters, dark blue-black outlines, three major flat
shading levels per material, controlled small highlights,
strong readable expressions and upper-left lighting.
Students approximately 54–57 logical pixels tall.
The instructor approximately 61–65 logical pixels tall.

Every character must have a unique head contour, hair shape,
body mass, shoulder width, stance and clothing outline.
Do not reuse the same base silhouette with a different color.

FORBIDDEN:
No copied Naruto or other franchise characters, no existing
clan emblems, no copyrighted game assets, no identical faces,
no repeated hairstyle, no palette-swap characters,
no forehead protectors on students, no weapons on students,
no scenery, no ground shadows, no UI, no text, no watermark,
no gradients, no smooth vector outlines, no anti-aliasing,
no painterly strokes and no blurred pixels.
```

**Điều kiện đạt:** khi tô đen cả bốn người, vẫn nhận ra Nhật Minh tròn, Lãnh Phong góc cạnh, Tiểu Mai hai búi thấp và thầy già có gậy.

---

## Hình thử 3 — Sân Học viện hoàn chỉnh để thử tỷ lệ

**Mục đích:** Chốt đồng bộ môi trường với nhân vật.

- Cỡ xuất 1672×940.
- Cỡ vẽ gốc 836×470.
- Nền kín, không trong suốt.
- Một bức duyệt tổng thể trước khi tách lớp.
- Không vẽ sẵn người, mộc nhân, bia tương tác và giao diện.

```text
Create ONE original pixel-art environment background for the
academy courtyard of Phong Van, an original 2D side-scrolling
mobile ninja MMORPG.

Use the attached approved reference image man-hinh-2.webp
as the primary reference for the cheerful atmosphere,
bright mountain scenery, side-scrolling composition,
color richness, environmental depth and pixel-art rendering.

Design a completely original academy location for a forest
mountain village. Do not copy any existing anime village,
building, emblem or commercial game background.

OUTPUT AND PIXEL SCALE:
Final image exactly 1672 by 940 pixels.
Create the artwork on a consistent 836 by 470 logical pixel
grid and enlarge exactly 2x using nearest-neighbor.
Use an opaque full-color background with no transparency.
Landscape composition for a horizontal side-scrolling game.

The player character will be approximately 110 screen pixels
tall when placed in this environment.
Every building, step, fence, plant and decorative prop must
respect that scale.

CAMERA AND PLAYABLE GROUND:
Use a fixed horizontal side-view camera.
No isometric perspective and no top-down perspective.
Keep the main walkable ground-contact line at approximately
y=705 in the final image.
The principal path must be broad, flat and unobstructed.
Include a clearly readable raised wooden academy veranda
on the left, with its playable surface at approximately
y=628, spanning roughly x=90 to x=590.

ENVIRONMENT COMPOSITION:
Upper background: vivid clear blue sky, chunky white clouds
and several receding layers of cool blue mountain ridges.

Middle distance: a green mountain valley, scattered original
timber buildings, a distinctive small bell tower with a
blue-tiled roof, flowering trees and atmospheric depth.

Left side: an original warm wooden academy building with
red-brown pillars, blue ceramic roof tiles, sliding wooden
doors, a golden lantern and a raised veranda.

Right side: a large old tree with dark textured bark,
bright green foliage, a decorative hanging rope and several
small blue and gold fabric pennants carrying an original
three-seed geometric emblem.

Central gameplay area: a clean warm sandy courtyard with
a simple wooden fence behind it. Keep this area visually calm
so that characters and interactive training objects will
remain easy to see.

Bottom foreground: a clearly readable side cutaway of dark
rock, roots, moss, small ferns and a few restrained flowers.
The top edge of the playable platform must remain continuous.

PIXEL ART STYLE:
Clearly visible square pixel clusters at a consistent scale.
Crisp stepped edges, controlled three-to-four tone material
shading, strong sunlight from the upper left.
Use darker outlines on near objects and lighter lower-contrast
edges in distant scenery.
Preserve the bright and inviting visual quality of the
approved reference without excessive micro-detail.

This is a clean environment approval image.
The scene should be designed so that sky, mountains,
buildings, ground and foreground vegetation can later be
recreated as separate scrolling layers.

ABSOLUTELY EXCLUDE:
No people, no characters, no animals, no training dummies,
no archery targets, no interactive weapons, no floating items,
no health bars, no UI buttons, no dialogue, no signs with
letters, no text, no numbers, no watermark, no existing
franchise symbols, no copied game assets, no photorealism,
no painterly brushwork, no smooth airbrushed gradients,
no 3D rendering, no depth-of-field blur and no fake
pixelization filter.
```

**Điều kiện đạt:** đặt nhân vật hình thử 1 vào sân, chân chạm đúng nền, người không quá nhỏ hoặc quá lớn, hạt pixel của nhân vật khớp với gỗ, đá và hàng rào.

Ba lời nhắc trên quy định kích thước mục tiêu. Công cụ tạo ảnh có thể không giữ chính xác lưới pixel, nền trong suốt hoặc điểm chân ngay lần đầu. Phần này cần kiểm tra và chuẩn hóa trước khi đưa hình vào game.

---

# XIII. Thứ tự sản xuất mình đề nghị

| Đợt | Công việc | Điều kiện chuyển đợt |
|---|---|---|
| 0 | Thống nhất tỷ lệ pixel và những quyết định còn thiếu | Không còn mâu thuẫn ảnh hưởng bộ thử |
| 1 | Ba hình thử ở trên | Chủ dự án duyệt khi nhìn đúng kích thước chơi |
| 2 | Tách bộ phận học viên, thử thay áo, tóc, giày | Đứng, chạy, đấm không lệch bộ phận |
| 3 | Hoàn thiện 16 tư thế và bộ đồ tập | Chơi được các bài cơ bản |
| 4 | Giao diện, ba thuật, âm thanh Học viện | Chơi được tới thi đỗ |
| 5 | Rừng, Hắc Vân, cuộn thuật, tổ mới | Chơi hết chín bài |
| 6 | Năm làng, 18 dấu tộc, tạo nhân vật | Kiểm tra năm lựa chọn khởi đầu |
| 7 | P01–P05 | Hoàn thành giai đoạn đầu và trùm tương ứng |
| 8 | P10–P19 | Mở rộng thuật, thú và hệ thống săn trùm |
| 9 | P21–P34 | Đại chiến, biến hình, trùm lớn |
| 10 | Ngoại truyện, hoạt động lâu dài, trang bị mở rộng | Kiểm tra đồng bộ toàn bộ thế giới |

## Nguyên tắc nghiệm thu trước khi duyệt bất kỳ bộ hình nào

- Đúng mẫu 2 khi nhìn trên màn hình chơi.
- Nhân vật không bị lệch chân giữa các khung.
- Hạt pixel của người và cảnh thống nhất.
- Không có viền trắng hoặc nền thừa.
- Đổi áo không làm mất dấu nhận diện gia tộc.
- Học viên chưa đỗ không có băng trán.
- Nhân vật tay không khi chưa ra chiêu.
- Nhìn bóng đen vẫn phân biệt được các nhân vật quan trọng.
- Quái có động tác báo đòn dễ hiểu.
- Hiệu ứng không che mục tiêu và dấu báo nguy hiểm.
- Không sao chép hình, biểu tượng, nhân vật hoặc giao diện nguyên bản từ phim và NRO.
- Thử cả máy tính và điện thoại nằm ngang.

---

**Chốt đề xuất của mình:** giữ mẫu 2 làm chuẩn duy nhất, chọn lưới nhân vật gốc 96×80, sản xuất ba hình thử trước, sau đó làm bộ Học viện 50 trạng thái hình và 57 khung hiệu ứng tối thiểu. Khi bộ này chơi được và được duyệt, mới mở rộng sang 18 gia tộc, 132 quái, 34 trận trùm trong mã và 128 thuật.

Việc này phù hợp với hướng chủ dự án đã chọn trong KE-HOACH.md là hoàn thiện luật và xác định nhu cầu trước khi tạo tài nguyên hàng loạt.

Mình chưa tạo hình mới, chưa thay đổi mã game và chưa sửa các hình cũ.
