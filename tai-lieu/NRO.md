# Ngọc Rồng Online · Cách đưa thế giới truyện vào trò chơi

[Đối chiếu NRO và Naruto · 31–40](../tai-nguyen/nhan-vat/mau-31-40/doi-chieu/README.md) · Mỗi nhân vật cần đối chiếu vai tương ứng trong Naruto hoặc Naruto Shippuden trước khi vẽ. Ghi tên, tập tham khảo và đặc điểm thể hiện qua dáng người, nét mặt hoặc thế đánh. Nếu chưa rõ vai tương ứng, ghi rõ để đối chiếu thêm. Xem ở cỡ nhỏ như NRO, che tên và kiểm tra xem còn phân biệt được từng người qua dáng hay không.

[Giao diện chức năng và thứ tự triển khai](../game/GIAO-DIEN-CHUC-NANG.md)

## Di chuyển, chọn địch và ra chiêu · 25/12/2026

**Kết luận cho sân tập.** Phải tách ba trạng thái để kiểm thử riêng. Ai đang bị nhắm tới? Chiêu nào đang được chọn? Nhân vật đã thực hiện đòn nào? Viền xanh của một ô không chứng minh đòn đã trúng.

| Việc | Bằng chứng NRO | Giới hạn |
|---|---|---|
| Di chuyển | [Bài Android](https://download.com.vn/chu-be-rong-cho-android-113918) nhắc cần ảo và nút chiêu. [Ảnh trên PC](https://st.download.com.vn/data/image/2016/10/12/Chu-be-rong-chieu-tan-cong.jpg) có nhân vật ở trên không khi có đòn tầm xa. | Không suy ra cử chỉ bay hoặc mức tiêu hao KI từ ảnh. |
| Nhận mục tiêu | [Ảnh mục tiêu Mộc nhân](https://st.download.com.vn/data/image/2017/11/24/Chu-be-rong-online-choi-game.jpg) có tên ở góc trái và dấu tam giác trên đầu mộc nhân. [Hướng dẫn nhiệm vụ](https://www.thegioididong.com/game-app/tong-hop-danh-sach-nhiem-vu-ngoc-rong-online-tu-a-z-moi-nhat-1354624) ghi đánh ngã 5 mộc nhân. | Phân biệt số địch hạ với số lần đánh. Không áp chỉ tiêu 5 cho Phong Vân. |
| Học và dùng chiêu | [TeaMobi, ảnh 2/6](https://play.google.com/store/apps/details?id=com.bluedragonss.boysss&hl=vi) hiển thị cấp chiêu. [Bài PC](https://download.com.vn/chu-be-rong-104686) có ảnh Q, W, E với W viền xanh. [Bài iOS](https://download.com.vn/chu-be-rong-online-cho-ios-119612) có ảnh năm ô và ô đầu viền xanh. | Ảnh cũ minh họa nhiều bố cục. Không lấy phím PC làm mặc định cho di động. |
| Đánh và hồi chiêu | Ảnh người chơi gửi có nút nắm đấm riêng và số giây trên vài ô. Ảnh PC có số sát thương. | Chưa xác minh chạm để chọn hay thi triển ngay, giữ đánh có lặp không, nút nắm đấm có dùng chiêu đã chọn không. |

### Đối chiếu Phong Vân B18

Đọc mã tại mốc 5e19b83. Đây là hành vi của sân thử Phong Vân. Chưa kiểm chứng bằng chơi NRO.

- [Chạm màn hình](../godot/canh/san_thu.gd) chọn địch còn sống hoặc đặt điểm chạy ngang trên đất. [Cần trái B18](../game/DIEU-KHIEN-B18.md) dự kiến kéo lên nhảy, kéo chéo nhảy có hướng. Thử đi và nhả trước khi đánh để tránh lẫn lệnh.
- [Xử lý trong trận](../godot/luat/tran.gd) ưu tiên địch đã chọn, tìm địch gần khi mất mục tiêu. Chạm đánh gửi một lệnh. Giữ cho phép lặp khi không kéo ngang. Với đòn tấn công ngoài tầm, nhân vật có điểm chạy tới. Thử đổi địch giữa đường và kiểm tra lệnh cũ bị hủy.
- Chạm ô thuật chủ động gửi lệnh dùng thuật một lần sau khi kiểm tra hồi và chakra. Không cần bấm Kunai để xác nhận. Có nhánh xử lý lần bấm thứ hai cho [Phân thân](../godot/luat/phan_than.gd). Thử riêng kỹ năng tự dùng khi không có địch. Không tự chuyển sang đánh thường khi thiếu chakra.
- Giữ cách dùng hiện có trong lúc khảo sát. Nếu muốn đánh bằng chiêu đang chọn, phải thử riêng vì thay đổi này ảnh hưởng thao tác bấm lần hai, tiêu hao và nhịp đánh.

### Cách xác minh trên bản NRO cụ thể

Ghi phiên bản, nền tảng, chế độ điều khiển. Quay màn hình có chỉ điểm chạm. Mỗi lần thử chờ hồi xong, đủ KI và không bật hỗ trợ tự đánh.

1. Đứng yên, kéo ngang rồi nhả. Lặp với kéo lên ngắn, giữ lên và kéo chéo. Ghi lúc rời đất, hạ xuống, thay đổi KI.
2. Đứng gần hai mộc nhân. Chạm một mục tiêu đúng một lần, chờ rồi chạm lần hai. Ghi lúc đổi tên, hiện dấu, tự chạy và mất HP. Thử nút vòng riêng.
3. Chọn địch trong tầm. Chạm một chiêu tầm xa một lần, không bấm gì thêm. Kiểm tra viền, KI, hồi và HP địch. Khi chiêu sẵn sàng, thử chạm lần hai rồi thử nút nắm đấm ở lượt riêng. So với một chiêu cận chiến ngoài tầm.
4. So sánh chạm và giữ nắm đấm 3 giây. Đếm lần gây sát thương, nhả tay, thử kéo lùi và đổi mục tiêu. Chỉ kết luận đánh lặp nếu quan sát được nhiều đòn riêng biệt.

## Giao diện điện thoại · Đối chiếu 25/12/2026

[Thiết kế Phong Vân B18](../game/DIEU-KHIEN-B18.md) ghi cách áp dụng và điều kiện thử. Đã đọc lại [Gomobi](https://gomobi.vn/home/game/Chu-Be-Rong-6.html) và sáu ảnh [TeaMobi trên Google Play](https://play.google.com/store/apps/details?id=com.bluedragonss.boysss&hl=vi). Chưa chơi thử NRO. Trang ngocrongonline.com chặn truy cập.

| Nguồn và mức chắc chắn | Quan sát | Ứng dụng cho Phong Vân |
|---|---|---|
| Google Play, ảnh 2/6, thấy rõ | Bốn thẻ Nhiệm vụ, Hành trang, Kỹ năng, Chức năng. Bảng Kỹ năng ghi điểm tiềm năng, HP, KI, sức đánh, giáp, chí mạng, chi phí tăng và cấp chiêu. | Dùng khung tên mở bốn thẻ. Nhiệm vụ xem tiến độ. Hành trang xem, mặc và dùng đồ. Kỹ năng xem điều kiện học, chi phí và gán ô. Chức năng đặt âm thanh và trợ giúp. Dùng chakra, không tự thêm hệ điểm mới. |
| Google Play, ảnh 6/6, thấy rõ | Bản đồ hiển thị nơi hiện tại Rừng thông Xayda và địa điểm nhiệm vụ Tháp Karin. | Mở từ nhiệm vụ, đánh dấu riêng vị trí người chơi và đích, cho biết gặp ai để trả bài. |
| Google Play, ảnh 4/6 và mô tả Gomobi | Chọn nhân vật và đặt tên. Gomobi mô tả luyện tập, phối hợp chiến đấu và tranh tài. | Giữ luồng tạo người riêng. Chưa suy ra quy tắc ghép đội hay thi đấu từ ảnh. |
| Ảnh 596 × 335 chủ dự án gửi, có dấu GameHub.Pro, chỉ tham khảo bố cục | Góc trái có tên, số và hai thanh màu. Phía dưới có biểu tượng kèm thời gian. Bên phải có bong bóng chat, nút mũi tên vòng, vật phẩm kèm số và nắm đấm. Giữa dưới có bảy ô, một số hiện giây. | Khi có hiệu ứng, hiển thị thời gian còn lại dưới thanh trạng thái. Giữ năm ô thuật của Phong Vân, hiện hồi chiêu trên ô. Dùng Kunai, cơm nắm và đổi mục tiêu theo luật sân. |

Ảnh người chơi chỉ có trong chat, chưa có tệp gốc hay quyền phân phối. Không đưa ảnh đó vào kho. Ảnh tĩnh chưa xác nhận cử chỉ nhảy, chức năng chính xác của nút vòng, cách mở menu hay công dụng đậu thần trên từng bản NRO. Kéo lên để nhảy là yêu cầu của chủ dự án. Không đưa cơ chế bay hay hồi KI vào Phong Vân theo suy đoán. Trong sân thử, cơm hồi 35% HP tối đa làm tròn lên, giới hạn ở HP tối đa, chờ 8 giây.

**Ngày tra cứu 23/12/2026.** Tài liệu nghiên cứu phục vụ [yêu cầu Phong Vân](YEU-CAU.md). Đã đọc giới thiệu, xem ảnh giao diện và đối chiếu thông báo của nhà phát hành. Chưa đăng nhập chơi hoặc đo máy chủ.

**Điểm đáng học nhất** là cách biến một chi tiết quen thuộc của truyện thành việc người chơi tự làm. Chẳng hạn, người chơi đi tìm ngọc để thực hiện điều ước. Sự kiện tháng 12 còn ghi rõ việc thu thập bảy viên ngọc băng để triệu hồi rồng. Với Phong Vân, một ví dụ tương ứng đã được duyệt là tự truyền chakra vào giấy, quan sát giấy biến đổi rồi mới biết thiên hướng. Chính thao tác đó giúp người chơi hiểu luật của thế giới.

## Nhận diện đúng trò chơi

[Gomobi giới thiệu Chú Bé Rồng](https://gomobi.vn/home/game/Chu-Be-Rong-6.html) và liên kết tới [bản Android của TeaMobi](https://play.google.com/store/apps/details?id=com.bluedragonss.boysss&hl=vi) cùng [trang Ngọc Rồng Online của Gomobi cho iOS](https://ios.gomobi.vn/game-ngoc-rong-online). [Trang hỗ trợ Gomobi](https://hotro.gomobi.vn/trang-chu) mô tả Chú Bé Rồng là game nhập vai hành động theo cốt truyện 7 viên ngọc rồng. Tin gắn nhãn Chú Bé Rồng dùng tên Ngọc Rồng Online trong nội dung. Đây là cơ sở dùng tên viết tắt NRO trong tài liệu.

## Từ xuất thân tới hoạt động chung

Mức **cao** áp dụng cho nội dung nhà phát hành công bố. Mức **trực quan** chỉ xác nhận chi tiết thấy được ở ảnh quảng bá. Cột cuối nêu nhận xét cho Phong Vân. Các chi tiết mới vẫn chờ duyệt.

| Hệ thống | Bằng chứng trong NRO | Bài học cho Phong Vân |
|---|---|---|
| Xuất thân và tạo nhân vật | **Cao.** TeaMobi và Gomobi cùng mô tả ba hành tinh. Gomobi nêu Trái Đất, Xayda và Namếc. **Trực quan.** Ảnh 4/6 trên Google Play cho thấy ô tên và các lựa chọn nhân vật. | Để người chơi hiểu mình thuộc cộng đồng nào ngay khi tạo nhân vật. Phong Vân đã chốt làng trước gia tộc. Thiên hướng bẩm sinh được giữ kín, kể cả khi xem trước ngoại hình. |
| Thao tác và chiến đấu | **Cao.** Cả hai trang giới thiệu xác nhận trực tiếp điều khiển nhân vật. **Trực quan.** Ảnh 1, 3, 5 trên Google Play có địa hình ngang, chênh cao và đòn đánh. [Ảnh Gomobi ở thung lũng](https://gomobi.vn/home/images/screenshot/1458721603_screen640x640-2.jpeg) cho thấy thanh trạng thái, dãy năm ô và thông tin trò chuyện. | Kiểm tra người chơi có thể vừa di chuyển vừa nhận ra mục tiêu và dấu hiệu ra chiêu trên điện thoại. Thử khi nhiều người cùng tập. Số ô kỹ năng và cách bố trí phải theo nhu cầu riêng. |
| Luyện tập và lựa chọn tăng trưởng | **Trực quan.** [Ảnh 2/6 của TeaMobi](https://play-lh.googleusercontent.com/2n60TUGTTT1wTjAK2Es_QR10QWILXDHQ4kGjgSlQVLd8M2RtrTfaEYagQKo22JJ0sG-H7tHgSDUDQ9C1iQeH2A=w526-h296) hiển thị điểm tiềm năng, giá tăng HP, KI, sức đánh, giáp, chí mạng và cấp chiêu. | Khi học một thuật, cho biết cần luyện gì và sau khi học thì làm được gì. Có thể thử cho thầy nhận xét điều khiển chakra, thay vì gộp mọi kỹ năng vào một con số sức mạnh. |
| Bản đồ và nhiệm vụ | **Trực quan.** [Ảnh 6/6 của TeaMobi](https://play-lh.googleusercontent.com/0yPi2mVs2kVvw4SQVvNfJbJGwcUemzUIquI0qKy7i1CKLFHlKkBRyM70rv4tBLO5PGT980fyp1u6BQc5dJ4cjQ=w526-h296) ghi vị trí Rừng thông Xayda và địa điểm nhiệm vụ Tháp Karin. | Khi thầy giao bài, người mới cần phân biệt nơi đang đứng với nơi cần đến. Đến đúng sân tập và đủ điều kiện nhận bài là hai bước có thể kiểm tra riêng. |
| Nhân vật dẫn đường và mục tiêu dài hạn | **Cao.** Gomobi nêu các nhân vật quen thuộc, đánh doanh trại, đại hội võ thuật và săn ngọc để ước. Mô tả chưa nêu hết điều kiện vào từng hoạt động. | Dùng vai trò thầy, kỳ thi và nhiệm vụ làng để dẫn dắt hành trình. Giữ tổ chính thức sau tốt nghiệp. Thi đấu giữa người chơi vẫn là đề xuất riêng. |
| Tổ chức cộng đồng | **Cao trong sự kiện.** Tin Trung thu phần 1 mô tả rước đèn tại khu vực bang hội. Hoàn thành thì cả bang được nhân đôi kinh nghiệm trong một giờ. | Xác định riêng ai tham gia, ai có đóng góp và ai hưởng kết quả. Một lớp học, một tổ ba Hạ nhẫn, một gia tộc và một làng có vai trò khác nhau. |
| Trang bị và vật phẩm | **Cao trong bản tin.** Hướng dẫn Sao Pha Lê 10 mô tả gặp nhân vật phụ trách, đục lỗ, cường hóa, rồi khảm ngọc tìm từ trùm. Mỗi bước có nguyên liệu riêng. | Nếu duyệt nâng cấp nhẫn cụ, cần cho người chơi biết nguyên liệu sẽ mất, tác dụng và cách nhận lại kết quả khi mất mạng. Cách nâng cấp nhiều tầng làm tăng việc học cho người mới. |
| Sự kiện và kinh tế | **Cao trong sự kiện.** Bản tin Noel kết hợp thu thập, săn trùm, trang trí chung, đổi điểm, xếp hạng và khuyến mãi nạp. Google Play cũng ghi có mua trong ứng dụng. | Phân biệt thành tích do luyện tập với thưởng do chi tiêu. Phong Vân chưa chọn cách thu phí. Cần cân nhắc công bằng trước khi gắn vật phẩm trả tiền với thi cử hoặc sức mạnh. |
| Máy chủ và quy tắc theo đợt | **Cao về phạm vi, chưa chắc về ngày mở.** Hai thông báo Vũ Trụ 15 cùng mô tả bảng xếp hạng và ngoại lệ cho máy chủ mới. Mốc mở và thời hạn giới hạn tính năng lại khác nhau. | Ghi rõ phiên bản, thời gian và đối tượng cho từng luật. Mục tiêu hơn 1.000 người đồng thời của Phong Vân cần được đo riêng trên toàn thế giới và ở một khu đông người. |

## Tình huống gợi ý để kiểm tra thiết kế

Hai học viên cùng ở sân trường. Một bạn tự luyện, bạn kia đang nhận bài từ thầy. Cả hai nhìn thấy nhau, nhưng chỉ khi xác nhận cùng tham gia bài chung mới xuất hiện mục tiêu của nhóm. Nếu một bạn rời mạng, người còn lại cần biết phần nào đã được ghi nhận và có thể làm gì tiếp. Khi quay lại, người đã rời mạng cần thấy đúng tiến độ và chỉ nhận thưởng hợp lệ một lần.

Đây là tình huống để xét [luồng học viện](LUONG-CHOI.md). Nguồn NRO gợi ý cách thể hiện mục tiêu và phân biệt phạm vi nhận thưởng. Cách ghép học viên, quyền học một mình và điều kiện hoàn thành bài phải được quyết định theo trải nghiệm Phong Vân. Không dùng quy tắc đồng đội AI trong nhiệm vụ cốt truyện để tự giải quyết bài học.

## Đối chiếu thông báo và giới hạn

Trang tin Gomobi phân trang theo thời gian. Nếu có bài mới, tìm theo tiêu đề và ngày đăng dưới đây. Ngày đăng có thể khác ngày áp dụng.

| Ngày đăng | Tên bài và nguồn | Nội dung đã đọc |
|---|---|---|
| 31/07/2026 | [Chức năng Sao Pha Lê 10](https://gomobi.vn/home/tin-tuc-6.html) | Hai bước tiêu nguyên liệu, khảm ngọc và nguồn ngọc. Quà theo mốc nâng cấp được mô tả ở mục nhiệm vụ có thời hạn riêng. |
| 19/08/2026 và 21/09/2026 | [Khai mở máy chủ – Vũ Trụ 15](https://gomobi.vn/home/tin-tuc-5.html) và [Chính thức khai mở Vũ Trụ 15](https://gomobi.vn/home/tin-tuc-4.html) | Bài trước nêu ngày 25/08, bài sau ghi 28/08. Chưa xác minh ngày mở thực tế. Cả hai đều mô tả giới hạn một số chức năng trong đợt thi đua. |
| 22/08/2026 | [Sự kiện Trung thu 2026 – Phần 1](https://gomobi.vn/home/tin-tuc-4.html) | Dùng vật phẩm gọi trùm ở địa điểm cụ thể, đổi phần thu thập tại nhân vật sự kiện, làm bánh và rước đèn bang hội. |
| 18/12/2026 | [Sự kiện Noel 2026 – Điều ước đêm đông](https://gomobi.vn/home/tin-tuc-0.html) | Khoảng công bố 18/12/2026–18/01/2027. Phân biệt phần điều ước của từng người với hoạt động trang trí chung. |

Đã mở lại TeaMobi, Gomobi và tin Trung thu để kiểm tra chéo. Hai trang giới thiệu có nhiều câu giống nhau, cùng thuộc hệ thống phát hành. [Trang chủ](https://ngocrongonline.com/trang-chu) và [diễn đàn](https://forum.ngocrongonline.com/app/dien-dan-0) trả HTTP 403 khi kiểm tra. Chưa kiểm chứng hướng dẫn chi tiết ở hai nơi này, cách chia thưởng thường ngày, cơ chế giao dịch, luật đệ tử, số người mỗi khu, độ trễ hay công nghệ máy chủ. Những ảnh nhiều nhân vật không cho biết có bao nhiêu người thật đang kết nối.

Gomobi công khai mô tả việc bám sát nguyên tác và nêu tên nhân vật. Chưa thấy tài liệu liệt kê thay đổi nhằm tránh vi phạm bản quyền hoặc điều khoản cấp phép chuyển thể. Thông tin giấy phép cung cấp dịch vụ trò chơi ở cuối trang không xác nhận quyền sử dụng từng nhân vật, hình ảnh hay bản nhạc. Chỉ dẫn nguồn để nghiên cứu, không đưa tài sản NRO vào Phong Vân.

## Đối chiếu hai gói bàn giao ngày 24/12/2026

Trong gói 01–20, `Naruto_NRO/01.md` nêu những hệ thống cần khảo sát, còn `07.md` mô tả hình ảnh và âm thanh theo quan sát. Trong gói V1–V11, `RY_Game_Studio/01_NRO_Gameplay.md` chuyển các hệ thống đó thành ý tưởng cho game ninja. Tệp `05_Art_Animation_VFX_Audio.md` đề xuất thông số sản xuất. Hai gói cùng dẫn đến [trang chủ NRO](https://ngocrongonline.com/). Trang này vẫn trả HTTP 403. Đã mở lại trang giới thiệu và các bản tin công khai của Gomobi. Chưa cài game, đo trên thiết bị hoặc kiểm tra mã nguồn.

| Nội dung cần xác minh | Bằng chứng mới và giới hạn |
|---|---|
| Máy tính, điện thoại và đồ họa | [Trang Chú Bé Rồng](https://gomobi.vn/home/game/Chu-Be-Rong-6.html) có nút PC, JAVA và APK. Phần mô tả nêu Nokia Java, điều khiển trực tiếp và bản pixel cho máy cấu hình thấp. Chưa xác nhận riêng S40/S60, khả năng chạy hiện nay hay cách chọn mục tiêu trên mỗi máy. Tỷ lệ nhân vật 2,5–3 đầu, chiều cao 48–80 điểm ảnh và các lớp âm thanh trong gói V1–V11 là đề xuất cho dự án. |
| Địa điểm, nhân vật hướng dẫn và thưởng | [Sự kiện Hè World Cup, đăng 17/06/2026](https://gomobi.vn/home/tin-tuc-9.html) có tích điểm, đổi quà và xếp hạng. [Sự kiện Hè 2, đăng 22/07/2026](https://gomobi.vn/home/tin-tuc-7.html) có bắt cá, tìm vỏ ốc và đổi quà. Cả hai đều chỉ người chơi tới Quy Lão ở Đảo Kame. Việc dùng lại một nơi đổi quà cho nhiều hoạt động có căn cứ. Các tin này không mô tả cách chuyển khu hay công thức chia thưởng. |
| Đệ tử và tổ đội | Lời kết bản tin Hè World Cup nhắc đến “triệu hồi đệ”. Chưa đủ thông tin về cách nhận, điều khiển hoặc chia kinh nghiệm cho đệ tử. Phép đối chiếu đệ tử với đồng đội hỗ trợ trong gói V1–V11 không quyết định ai được điền vào chỗ trống trong lớp. |
| Điểm tu luyện và thi đấu | [Tin Giỗ Tổ Hùng Vương, đăng 14/05/2026](https://gomobi.vn/home/tin-tuc-12.html) nhắc đến ưu đãi tiềm năng, sức mạnh và nâng trang bị. Trang giới thiệu có đại hội võ thuật. Chưa thể suy ra tốc độ tăng điểm thường ngày, công thức sát thương hoặc luật đấu giữa người chơi từ thông tin sự kiện. |

### Ứng dụng khi lập kế hoạch cho sân tập

1. **Điểm hẹn dễ nhớ.** Thử cho học viên nhận và trả bài tại cùng một thầy. Khi đổi bài, kiểm tra xem người chơi có biết cần tới đâu, ai đang chờ và điều kiện nào còn thiếu. Đây là cách vận dụng quan sát về điểm đổi quà cố định.
2. **Phân biệt tiến độ.** Trong tình huống người đầu tiên tới sân, hiển thị riêng bài cá nhân và bài chung. Đã duyệt quyền tự luyện khi chờ bạn ở [quyết định 10](NHAT-KY-CAU-HOI.md). Cách báo tiến độ là đề xuất. Không dùng thông tin về đệ tử để tự cho AI vào lớp.
3. **Đo thời gian theo hành động.** Gói V1–V11 giả định mười bước trong 20 phút đầu. Khi được duyệt thử, ghi riêng thời gian tìm thầy, hiểu mục tiêu, thực hiện thao tác, chờ bạn và nhận phản hồi. Nếu mất nhiều thời gian, xem vướng ở chỉ dẫn hay thiếu bạn trước khi đổi độ khó. Chưa có căn cứ bắt buộc người chơi phải gặp trùm, nâng trang bị hay mở bản đồ mới trong 20 phút.
