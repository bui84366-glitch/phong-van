# Phong Vân · Hiệu ứng hình

**208 bảng trong thư viện chính và 22 bảng cũ · 2.760 khung.** [Bảng ghép 128 thuật](thuat.json) dùng đúng mã của [luật thuật](../../game/luat/thuat.js). Mỗi thuật có hình chính riêng. Giữ nguyên bước chuẩn bị, va chạm và các giá trị null. Chỉ gọi va chạm khi trận xác nhận.

## Tra hình cho 128 thuật

- 16 thuật dùng lại hình riêng sẵn có. [Mã dựng bổ sung](rieng.cjs) vẽ 123 bảng cho 112 thuật còn lại, gồm 110 hình đơn, 8 dấu triệu hồi và 5 cầu mang hệ. Tìm theo tên thuật trong trình xem. Nhóm **Thuật riêng** chỉ chứa phần mới.
- Dùng `chinh` cho thuật đơn. Với Triệu Hồi và Cầu Xoáy Mang Hệ, tra `bienThe` theo loài (cho, meo, ran, sen, rua, dieu, coc, khi) hoặc hệ (hoa, phong, loi, tho, thuy). Khi chưa biết loài hay hệ, dùng `coSo` làm hình chung. Giá trị `chinh` ở hai dòng này là hình mẫu để xem. Không tự gán loài hoặc hệ trong trận.
- `coSo` giữ mã cũ để đối chiếu, tiền tố cu/ trỏ tới bộ cũ. Không chồng hình mẫu lên bản riêng. `rieng` mô tả ý đồ hình ảnh. Lấy điểm neo và cờ lặp từ manifest.js. Dừng vòng lặp theo sự kiện thật. Đường nối và khoảng cách hai đầu là mẫu, cần đặt lại theo vị trí nhân vật khi ghép cảnh.
- 139 hình chính tính cả biến thể. Kiểm bằng `node kiem.cjs` sau khi lấy đủ kho. Chép cùng thuat.json khi dựng lại. Thời lượng hình không quy định sát thương, thời gian hồi hoặc tầm đánh.

**[Mở trình xem](index.html)** sau khi tải và giải nén. Giữ nguyên cấu trúc của cả tai-nguyen và bo-tai-nguyen để so đủ hai bộ. Chọn nhóm Đối chiếu hoặc Giấy thử để xem bản cũ. Chọn một hình, chạm vào dải khung để dừng, đổi nền, lật hướng hoặc bật điểm neo. Nút Tải PNG lấy cả bảng trong suốt. Trên GitHub, trang HTML chỉ hiện mã nguồn.

Đồ họa chuyển động gốc do Codex thực hiện ngày 25/12/2026, giờ Việt Nam. Vẽ bằng [mã dựng](dung.cjs), không lấy hình từ game hay phim. Chuẩn tham khảo là [B18](../../game/anh-mau/san-nam-nguoi-b18.png), [luật di chuyển](../../game/luat/di-chuyen.js), [quyết định mới](../../game/QUYET-DINH.md) và [đề xuất mỹ thuật](../DE-XUAT-CHATGPT.md). Đây là tài nguyên thử hình, chưa tích hợp hay duyệt phát hành. Giữ nguyên [bộ cũ](../../bo-tai-nguyen/hieu-ung/README.md) và âm thanh cũ. Bài giấy theo quyết định mới cho tự chọn hệ đầu.

## Học viện và nguy hiểm · 0.37

- Đủ 12 tình huống học viện ở mục IX và bảng tối thiểu trong đề xuất. Đấm, đá, bụi, né, giữ lá, phân thân, biến thân, thế thân, mộc nhân báo xoay, mộc nhân vỡ, trúng bia và khói khi gục. Mỗi hình có 12 khung, không ép người chơi đợi hết hoạt ảnh.
- Thêm va đập mạnh, đỡ, kết ấn, ngắt ấn, bốn báo đòn trùm và dấu chung. Học cách NRO giữ mục tiêu dễ thấy trên màn ngang. Để phân biệt thuật, dùng quỹ đạo, nhịp, vật còn lại tại chỗ như gỗ thế thân. Đọc [căn cứ phim](../../tai-lieu/KIEM-CHUNG-PHIM.md) và [tham khảo NRO](../../tai-lieu/NRO.md). Hình mới là giải pháp của Phong Vân.
- Chỉ phát hình trúng sau sự kiện xác nhận. Ảo ảnh không tạo va chạm. Không máu. Kết ấn theo thời gian thật của thuật. Nếu bị ngắt thì gỡ ngay hình kết ấn và dùng dấu ngắt. Né 260 ms theo luật mới.
- Khi đông người, giảm trước các vệt trang trí của người khác. Giữ dấu nguy hiểm, hướng, đích, người đang chọn và kết quả của mình. Không để màu sắc hoặc âm thanh là dấu hiệu duy nhất.

### Gắn với cảnh

Bảng 512 × 384, bốn cột, ba hàng, mỗi khung 128 × 128 RGBA. Khung 0 ở trái trên. [Danh mục](manifest.js) có mã, đường dẫn, thời lượng một lượt, cờ lặp, điểm neo và cách đặt. Lấy phần nguyên của 12 lần tỉ lệ thời gian đã chạy. Với hiệu ứng lặp lấy thời gian dư theo chu kỳ, còn hiệu ứng một lượt thì gỡ ở cuối. Trong trang xem có thể phát lại nhiều lần để so. Vẽ theo điểm ảnh, không làm mờ. Trừ tọa độ neo đã nhân tỉ lệ khỏi đích. Lật quanh neo khi nhìn trái. Neo tính từ cạnh khung nên tọa độ ngang sau lật bằng 128 trừ x.

| Dấu | Thời gian chuẩn | Đặt ở đâu và khi nào dừng |
|---|---|---|
| Chém | 600 ms | Phía ra tay. Hình chỉ báo hướng, kiểm vùng thật theo sự kiện vung. |
| Lao | 750 ms | Sát chân. Dừng tia ở mép nền. |
| Giáng | 850 ms | Vẽ tâm tại đích e.dich, cao hơn mặt đất 20. Nhân hình với 140/52 cho trùm. Giữ khung cuối thêm quãng bay 620 ms đến lúc chạm đất. Quái nhảy thường dùng 105/52 và bay 580 ms. |
| Ném | 600 ms | Gốc đạn cách trùm 34 theo hướng nhìn, cao 60. Xoay tia giữa theo hướng ngắm, hai tia lệch ±0,22 radian. |

Lấy thời gian báo thực từ trạng thái bao. Khi trùm dưới nửa máu dùng 85% thời gian chuẩn nhưng tối thiểu 550 ms. Quái thường báo theo từng loài. Khi hủy đòn, xóa cả dấu. Không dùng mép ảnh làm vùng gây sát thương.

### Dựng lại và kiểm

Cần Node.js với @napi-rs/canvas 0.1.100 và pngjs 7.0.0. Từ thư mục này, chạy trong thư mục đầu ra trống. Bỏ tùy chọn --roi nếu chỉ cần bảng.

~~~sh
node dung.cjs thu-muc-moi --roi
node kiem.cjs thu-muc-moi
node kiem.cjs
~~~

Trong kho chỉ giữ bảng và danh mục dùng được khi mở ngoại tuyến. Khi xuất rời có thêm manifest.json và frames theo từng mã. Mã SHA-256 nằm trong [danh mục dự án](../../kiem-thu/danh-muc.sha256). Chưa kiểm trên điện thoại thật, chưa nghiệm thu sát thương, đồng bộ hay hiệu năng trận đông người.

### 11 dấu trạng thái · 0.37.1

[Nguồn vẽ](trang-thai.cjs) lấy đủ tên từ HIEU của luật thuật. Thu nhỏ về 32 px bằng điểm ảnh gần nhất, không che tên. Hất văng chỉ phát một lần theo hướng lực. Mười dấu còn lại chỉ lặp khi trạng thái tương ứng còn hiệu lực. Tốc độ biểu tượng độc không phải tốc độ trừ máu.

### Hỏa Độn · Cầu lửa, luồng lửa và lửa lan · 0.37.2

Cầu Lửa có tâm sáng, đầu nặng và đuôi tàn ngược hướng bay. Luồng uốn theo hướng tay. Vùng lửa lan từ chân ngọn giữa ra hai mép. Dùng nhiều khối nhỏ khi cần Hoa Lửa. Dùng r-rong-lua cho đầu và thân riêng của Rồng Lửa.

### Phong Độn · Vành gió, cánh cắt và lốc cuốn · 0.37.3

Giữ khoảng rỗng ở giữa. Đường phóng có ba vệt mảnh, không đồng nghĩa ba lần gây sát thương. Lá cuốn từ dưới lên chỉ hướng gió khi không phân biệt được màu.

### Lôi Độn · Điện cầu, tia phân nhánh và sét giáng · 0.37.4

Ba dạng có lõi vàng theo màu Lôi trong luật, viền tím và tia gãy góc. Chỉ đổi nhánh trong vùng nhỏ, tránh nháy toàn màn hình. Đường phóng là mẫu hình dự phòng, không tự thêm thuật vào luật.

### Thổ Độn · Đá xoáy, dải đá và mũi đá trồi · 0.37.5

Vết rạn sáng chạy trên phiến tối. Các mũi mọc lệch nhịp theo hướng tấn công. Vụn đá có điểm cao nhất rồi rơi lại, bụi xòe tại chân. Mép bụi không mở rộng vùng đánh.

### Thủy Độn · Khối nước, sóng, giọt văng và gợn chân · 0.37.6

Sóng có mào bọt trắng, thân nhiều lớp và giọt rơi theo quỹ đạo. Tách gợn khi bước trên nước với bọt khi rơi xuống nước. Khối bay là mẫu dự phòng. [Đối chiếu 10 tập, NRO và bốn bài kỹ thuật](NGUON.md).

### Sửa cụm khói, tàn lửa và nhánh điện · 0.37.7

Thay các vòng hạt đều nhau bằng khối khói có chung đường bao, bung nhanh và tan dần. Tàn bay chậm lại, nhỏ dần. Lôi tách nhánh nhỏ khỏi đường chính và giữ dáng tia chính qua hai khung để dễ nhìn.

### Chakra · Tụ tay, tỏa thân, dồn chân và xả · 0.37.8

Đặt lớp tỏa phía sau người, lấy điểm neo tay theo tư thế và xoay lớp chân theo vách. Dừng khi nhân vật rời chỗ bám, chấm dứt tụ lực hoặc bị ngắt. Xả không tự gây trúng.

### Ảo thuật, y thuật và lật đúng điểm neo · 0.37.9

Ba lớp ảo giác gồm gợn lệch pha, bóng đôi và dấu mê. Tách hồi phục khỏi giải trạng thái. Khi lật ngang trong trình xem, hiệu ứng có neo lệch tâm tự thu vừa vùng xem. Số tọa độ đổi theo hướng, điểm đặt trên màn hình đứng yên.

### Trận ấn, trói, khóa, gọi thú, vũng độc và khiên · 0.37.10

Phần này hoàn thành 36 hình nền tảng theo đề xuất. Phong ấn có ba cách đọc. Trận nằm dưới chân, dây siết vào người, khóa khép ở tâm. Dấu gọi thú dùng sau khi học được thuật, không đặt vào học viện. Giữ rõ viền độc bán kính 78 và hướng đỡ của khiên.

### Sửa phi tiêu thứ hai và thời gian va chạm · 0.37.11

Trong [sân cũ](../../bo-tai-nguyen/index.html), hai phi tiêu lệch nhau 130 ms. Mỗi viên bay đủ 650 ms. Viên đầu chạm ở 650 ms, viên sau ở 780 ms tính từ lúc phóng viên đầu. Dấu trúng tồn tại 200 ms cho từng viên. Vụ nổ sau cầu lửa dùng đúng 480 ms. Không thay WAV hoặc luật sát thương.

### Trình xem chung và bảng đối chiếu 128 thuật · 0.38

Mở nguyên bộ sẽ thấy 86 hiệu ứng. Chọn nhóm hoặc gõ tên không dấu. Các nhóm cũ dùng đường dẫn tới ảnh sẵn có. Xem [nguồn và giới hạn](NGUON.md) trước khi chỉnh màu, thời lượng và điểm đặt.

### Sáu vật liệu · 0.40

Mở trình xem và lọc **Vật liệu**. [Nguồn vẽ](vat-lieu.cjs) dùng chung bộ xuất. Khiên cát đỡ một phía, vỏ đá bám hai tay, gương băng nằm bốn góc. Ngục nước có màng và bọt. Cầu bọ có hai vòng cánh xoay. Xích khép móc ở giữa, không tùy tiện tạo sát thương. Hình lặp theo thời gian hiệu lực. [Bảng âm thanh](../am-thanh/thuat.json) chỉ gọi tiếng ở thời điểm bắt đầu hoặc xác nhận đúng sự kiện, không phát theo từng vòng hình. Khi chép nguồn dựng, cần mang theo cả vat-lieu.cjs, trang-thai.cjs và dung.cjs.

### Sáu dấu thuật · 0.40.1

Lọc **Dấu thuật** để so hai cỡ cầu xoáy, tia tụ ở tay, giáp điện, truyền chakra và kim nước. [Nguồn dựng](tu-thuat.cjs) đi cùng các tệp cjs còn lại. Tia ở tay có hướng, giáp nằm hai bên thân, vòng kim thu về tâm đích. Đường truyền chảy từ (12,64) đến (116,64), lật theo tâm bàn tay. Trong cảnh thật cần nối đúng hai điểm tay theo từng khung. Không biến chiều dài mẫu thành tầm chiêu hoặc tự đổi thời gian hồi theo độ dài tiếng.


### Hành trình · 0.40.5

Trong [trình xem](index.html), lọc nhóm **Hành trình**. [Bảng 38 chặng](../am-thanh/38-CHANG.md) ghi lúc phát, điều cần kiểm khi tắt tiếng và năm kiểu giấy cũ. [Mã dựng](hanh-trinh.cjs) được gọi tự động từ dung.cjs. Không thay tệp cũ.

| Tệp | Dùng ở đâu | Giới hạn |
|---|---|---|
| [Hai ngọn đèn](sheets/den-gio.png) | P01B và P38 | Một cặp trên giá, chỉ lúc cả hai sáng. Khi cầm riêng dùng các bảng bên dưới. |
| [Nhặt cuộn](sheets/cuon-viec.png) | P06 | Phản hồi nhận đồ sau xác nhận, không tự cộng thêm cuộn. |
| [Đánh vào mai](sheets/mai-da.png) | P09 | Biểu diễn bật đòn, không tính phá giáp. |
| [Lột xác](sheets/lot-xac.png) | P11 | Vỏ tách ra. Không hiện gỗ, trạng thái gục hoặc thưởng sớm. |
| [Vòng che](sheets/vong-che.png) | P30 | Dấu thu vào từ bốn hướng. Bán kính thật do trận quyết định. |
| [Băng vỡ](sheets/manh-bang.png) | P33 | Mảnh rơi lệch nhau, không dùng thay gương quanh đối thủ. |

### Đèn cầm tay · P01B và P38

Mỗi đèn dùng một đối tượng riêng, neo (64, 19) vào tay. [Đèn sáng](sheets/den-cam.png) và [đèn tắt](sheets/den-tat.png) lặp 1.440 ms. Khi trận xác nhận đèn bị thổi tắt, phát [gió thổi tắt](sheets/den-gio-tat.png) một lần trong 720 ms rồi chuyển sang đèn tắt. Nếu vào cảnh sau sự kiện, dùng thẳng đèn tắt. Ngôi sao đổi thành vạch ngang để phân biệt khi mất màu. Không hiện đồng thời giá hai đèn và đèn rời cho cùng vật.
