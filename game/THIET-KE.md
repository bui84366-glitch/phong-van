# Thiết kế màn Học viện ninja

**Trạng thái ngày 24/12/2026: chờ chủ dự án duyệt.** Chưa lập trình màn học viện mới. [Bản chơi đơn cũ](../ban-thu/) vẫn giữ nguyên. Nguyên tắc chủ dự án nêu: “tất cả đều phải giống phim naruto dựa trên game nro”. Nội dung bám Naruto và Naruto Shippuden, cách chơi và giao diện bám Ngọc Rồng Online (NRO). Loại Boruto.

[Sân học viện 0.28](../tai-nguyen/ban-sua/README.md) cho thấy học viên chưa có băng trán và bài thể thuật dùng nắm đấm. Chỉ dùng để duyệt hình. Các con số, tên và ô kỹ năng trong ảnh chưa phải luật chơi.

## Chủ dự án đã chọn ngày 24/12/2026

| Câu hỏi | Lựa chọn |
|---|---|
| Khi đánh nhau, điều khiển kiểu nào? | Kết hợp. Chọn mục tiêu và đánh như NRO, tự né và tự dùng thế thân đúng lúc như phim. |
| Nhân vật mạnh lên bằng cách nào? | Kết hợp. Có điểm tiềm năng để cộng như NRO, thuật mới phải học thầy và luyện như phim. |
| Kết ấn thế nào? | Lúc học và lúc thi tự bấm từng ấn. Học xong thì khi đánh chỉ bấm một nút. |
| Thi tốt nghiệp thế nào? | Thi ném và đấu tập trước, cuối cùng thầy gọi tên lên làm phân thân. |

Phản hồi nguyên văn về ảnh mẫu 1: “làm giao diện giống nro thế này k đẹp”. Ảnh mẫu 2 vẽ lại theo bố cục NRO.

Phản hồi nguyên văn về ảnh mẫu 2: “ok nhân vật và phong cách hình ảnh giống nro hơn”. Hiểu là bố cục giao diện được, còn nhân vật và nét vẽ cần gần NRO hơn. Đây là chỉ đạo mới hơn bốn ảnh mẫu ban đầu, cần thử hình trước khi vẽ cả bộ.

Quan sát từ [ảnh NRO](https://gomobi.vn/home/images/screenshot/1458721603_screen640x640-2.jpeg), chỉ để tham khảo, không chép hình:

- Nhân vật nhỏ trên màn hình, thân gọn, ít chi tiết, mảng màu phẳng, viền tối mảnh.
- Cảnh nền tươi, hình khối đơn giản, mặt đất thấy rõ lớp cỏ và đất, có nhiều bậc cao thấp để nhảy.
- Trang phục, kiểu tóc và bối cảnh vẫn là ninja tự sáng tác.

## Tạm tính, chủ dự án chưa trả lời

1. Có bạn học do máy điều khiển để nói chuyện và làm đối thủ đấu tập. Không thay người chơi thật trong bài chung (quyết định 09, 10).
2. Được chọn nam hoặc nữ. Làm nam trước vì chưa có hình nữ.
3. Tập ở trường trước, thầy cho phép mới vào rừng làm bài thực địa và đánh thú.
4. Từ nhập học tới tốt nghiệp khoảng 30 phút.

Câu 11 về lúc chuyển từ tự luyện sang bài chung vẫn chờ chủ dự án. Bản này chơi một mình nên không quyết thay.

Chủ dự án trả lời các câu hỏi cốt truyện: “làm giống phim naruto”. Xem [cốt truyện và chín nhiệm vụ của chương 1](COT-TRUYEN.md). Các điều tạm tính ở trên áp dụng theo đó.

## Luồng chơi

1. Chọn làng, chọn gia tộc của làng đó, đặt tên. Đổi làng thì bỏ gia tộc cũ. Thiên hướng chakra rút một lần, giữ kín, không hiện ở đâu. Chưa thử giấy.
2. Vào sân học viện. Nhận và trả bài tại cùng một thầy. Luyện lại thoải mái.
   - Điều khiển chakra: giữ lá trên trán.
   - Thể thuật: mộc nhân, sau đó đấu tập tay đôi, chào trước và làm hoà sau trận.
   - Phân thân cơ bản (chỉ là ảo ảnh, không đánh được), biến thân, thế thân.
   - Phóng kunai và shuriken vào bia.
3. Thi: ném, đấu tập, cuối cùng là phân thân. Mỗi phần Đạt hoặc Chưa đạt. Chưa đạt thì thầy chỉ chỗ sai, vẫn là học viên, tập rồi thi lại.
4. Đỗ mới nhận băng trán và thành Hạ nhẫn. Học xong bài không tự lên hạng.
5. Tự lưu, có nút chơi lại từ đầu. Dùng được bàn phím và cảm ứng.

**Tên tạm, chưa duyệt:** làng Đào Sơn, Trúc Khê, Nguyệt Đăng. Thầy Bạch Mộc. Nhân vật Hạ Phong trong ảnh mẫu.

## Căn cứ trong phim

Đã đọc bài viết và tóm tắt, chưa xem tập phim. Đây là bài của người hâm mộ, không phải nguồn chính thức.

| Chi tiết | Căn cứ |
|---|---|
| Lá trên trán | [Naruto 88](https://cvmsekai.com/naruto-episode-88-focal-point-the-mark-of-the-leaf/) |
| Chào trước và làm hoà sau đấu tập | [Shippuden 277](https://www.bubbleblabber.com/2015/01/review-naruto-shippuden-unison-sign/) |
| Ném trúng bia trước lớp | [Shippuden 177](https://cvmsekai.com/naruto-shippuden-episode-177-irukas-ordeal/) |
| Thi phân thân, trượt thì chưa tốt nghiệp | [Naruto 1](https://cvmsekai.com/mizuki_naruto/) |
| Mộc nhân, thi nhiều phần, chấm Đạt hoặc Chưa đạt | Ý của game, chưa thấy nguồn trong phim |

Đã hỏi ChatGPT ngày 24/12/2026. Theo góp ý: thêm đấu tập, thầy nhận xét khi trượt, kết ấn từ dễ đến khó, giữ bản đầu nhỏ. Chưa theo: bài phối hợp với hai bạn học do máy điều khiển.

## Giao diện theo NRO

![Ảnh mẫu 2](anh-mau/man-hinh-2.png)

Bảng tên và sức mạnh ở góc trái nối với thanh máu, thanh chakra. Tên khu và nhiệm vụ trên nền mờ. Năm ô chiêu nhỏ ở giữa đáy. Nút tròn để đánh, nhảy và ăn cơm nắm hồi sức. Khung và nút tự vẽ, không lấy hình của NRO. Băng trán của học viên trong ảnh chỉ là hình tạm. [Ảnh mẫu 1](anh-mau/man-hinh-1.png) giữ để so sánh.

## Kỹ thuật đề xuất

Dùng web thuần (HTML, CSS, JavaScript) vì bấm một tệp là chơi được trên Windows, không phải cài. Đổi lại, muốn lên Android và iPhone phải đóng gói thêm. Luật chơi tách khỏi phần vẽ để sau này đưa lên máy chủ.
