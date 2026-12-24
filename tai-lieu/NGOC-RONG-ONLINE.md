# Kiểm chứng Ngọc Rồng Online · Phân khu, phối hợp và quyền sử dụng

**Rà lại ngày 24/12/2026 (UTC).** Đọc cùng [bảng cơ chế NRO](NRO.md). Đã mở lại các trang giới thiệu, ảnh công khai và bản tin dưới đây. Chưa đăng nhập chơi, xem mã nguồn hay đo tải máy chủ NRO.

**Kết luận cho Phong Vân.** Nên kiểm tra trước xem hai học viên ở hai khu khác nhau có tìm được nhau, gặp đúng thầy và hiểu bài nào được tính chung hay không. Ba nguồn chi phối từng phần của trải nghiệm này.

- [Đối chiếu phim](DOI-CHIEU.md) cho thấy học viên có thể cùng làm bài trước tốt nghiệp. Tổ ba Hạ nhẫn và thầy hình thành sau đó.
- [NRO](NRO.md) gợi ý cách hiển thị đích nhiệm vụ và phân biệt thành tích cá nhân với thành tích chung. Các thông báo theo máy chủ cho thấy luật có thể khác giữa các đợt.
- [Yêu cầu của chủ dự án](YEU-CAU.md) xác định đợt thử mở, mục tiêu trên 1.000 người cùng lúc trong toàn thế giới và khoảng 30–50 người mỗi khu làng. Không tìm thấy căn cứ để gán các con số đó cho NRO hoặc phim.

## Ba trường hợp dễ hiểu sai

| Điều quan sát được | Điều cần phân biệt | Cách áp dụng vào Phong Vân |
|---|---|---|
| Ảnh tạo nhân vật trên Google Play có tên máy chủ và lựa chọn nhân vật. Hai bản tin Vũ Trụ 15 mô tả ngoại lệ riêng. | Máy chủ mang tên riêng có thể có luật riêng. Ảnh không cho thấy cách NRO chia khu hoặc lưu nhân vật. | Bạn bè đổi khu trong cùng làng vẫn giữ nhân vật, gia tộc và tiến độ. Không buộc người chơi tạo lại nhân vật để gặp bạn. |
| Ảnh bản đồ phân biệt nơi đang đứng và đích nhiệm vụ. | Biết đúng địa điểm chưa đủ để hai người gặp nhau nếu họ ở hai khu. | Đề xuất cho thấy rõ tên làng, số khu hiện tại và khu của bạn khi có lời mời. Cách mời và quyền chia sẻ vị trí còn chờ duyệt. |
| Bản tin Trung thu nói thành viên tham gia rước đèn, phần thưởng có thể áp dụng cho cả bang. | Người có mặt, người tham gia và người hưởng kết quả là ba nhóm có thể khác nhau. | Đề xuất chỉ tính kết quả bài phối hợp cho học viên đủ điều kiện. Cùng khu chưa tự lập nhóm, chưa được nhận thưởng và chưa trở thành tổ Hạ nhẫn. |

## Đề xuất thử trên giấy trước khi viết mã

Giả sử một làng có khu A và B. Đặt tạm giới hạn B là 40 người để kiểm tra tình huống, chưa ấn định mức tối đa thực tế. Một học viên ở B muốn gặp bạn đang ở A.

| Ca | Thao tác | Điều cần kiểm chứng khi có bản online |
|---|---|---|
| K1 | B còn chỗ. Bạn chuyển từ A sang B. | Hai người thấy nhau tại B, không còn bản sao ở A. Nhân vật giữ nguyên tiến độ cá nhân. |
| K2 | B đã có 39 người. Hai người khác nhau cùng xin vào. | Chỉ một người nhận chỗ cuối cùng. Người còn lại vẫn ở khu cũ và biết lý do. Phương án chờ hoặc đổi sang khu khác còn mở. |
| K3 | Người chuyển bị rớt mạng sau khi máy chủ đã nhận yêu cầu. | Khi vào lại, chỉ có một nhân vật tại một khu. Không nhân đôi chỗ, tiến độ hay phần thưởng. |
| K4 | Hai học viên gặp nhau, một bạn đang luyện riêng, một bạn đã nhận bài chung. | Hiển thị rõ điều kiện vào bài. Chưa tự áp dụng cơ chế bù đồng đội AI của tổ Hạ nhẫn. Được tự luyện khi chờ. Theo câu 11, vào bài chung ngay khi thầy gọi. |

Nếu 1.200 người cùng về một làng và mỗi khu có 40 người thì cần 30 khu. Đây chỉ là phép chia số người. Phải đo riêng thời gian chuyển khu, lỗi kết nối lại, độ trễ và độ mượt trên điện thoại. [Bản thử cũ](../ban-thu/game.js) lưu tiến độ trên trình duyệt. Chưa chạy được K1–K4 bằng bản đó. Xem [luồng chơi và kế hoạch đo tải](LUONG-CHOI.md).

## Kiểm tra lại nguồn giới thiệu và hình ảnh

- [TeaMobi trên Google Play](https://play.google.com/store/apps/details?id=com.bluedragonss.boysss&hl=vi), [Gomobi](https://gomobi.vn/home/game/Chu-Be-Rong-6.html), [Gomobi cho iOS](https://ios.gomobi.vn/game-ngoc-rong-online) và [cổng hỗ trợ](https://hotro.gomobi.vn/trang-chu) xác nhận mối liên hệ giữa tên Chú Bé Rồng và Ngọc Rồng Online. Lần đọc đầu trang giới thiệu Gomobi trả 403, lần đọc lại bằng curl trả 200. Hai bản giới thiệu Gomobi gần trùng nhau.
- Đã xem sáu ảnh Google Play. Ảnh 1, 3, 5 thể hiện hành động trên địa hình ngang. Ảnh 2 có chi phí tăng chỉ số. Ảnh 4 có ô tên, máy chủ và các nút chọn. Ảnh 6 tách vị trí hiện tại và đích nhiệm vụ. [Ảnh Gomobi](https://gomobi.vn/home/images/screenshot/1458721603_screen640x640-2.jpeg) có năm ô thao tác và khung trò chuyện. Ảnh không xác nhận số kết nối thật, luật giao dịch hoặc giới hạn kỹ năng của mọi phiên bản.
- [Trang chủ](https://ngocrongonline.com/), [trang được bản tin dẫn tới](https://ngocrongonline.com/trang-chu) và [diễn đàn](https://forum.ngocrongonline.com/app/dien-dan-0) đều trả HTTP 403. Chưa đọc được các trang này. Chưa xác minh cách chia khu, xếp hàng, công thức sát thương hoặc cơ chế đổi máy chủ của NRO.

## Kiểm tra bản tin và bổ sung chứng cứ

Ngày trong bảng là ngày đăng, có thể khác ngày bắt đầu. Khi Gomobi đổi trang, tìm theo tên và ngày. Chỉ xét bài có nội dung về Ngọc Rồng Online. Các thông báo về trò chơi khác cùng trang không áp dụng cho NRO.

| Ngày đăng năm 2026 | Bài đã đọc | Điều rút ra |
|---|---|---|
| 22/07 | [Hè 2 · Trở về làng](https://gomobi.vn/home/tin-tuc-7.html) | Có hoạt động tìm đồ và đổi quà tại địa điểm cụ thể. Phân biệt nơi thực hiện và nơi nhận kết quả. |
| 31/07 | [Sao Pha Lê 10](https://gomobi.vn/home/tin-tuc-6.html) | Vật liệu cho từng bước nâng cấp khác nhau. Phần thưởng theo số món nâng cấp chỉ được nêu cho 01–09/08. |
| 19/08 và 21/09 | [Khai mở máy chủ](https://gomobi.vn/home/tin-tuc-5.html) và [Chính thức khai mở Vũ Trụ 15](https://gomobi.vn/home/tin-tuc-4.html) | Bài đầu ghi 25/08 và giới hạn Sao Pha Lê tới 30/11. Bài sau ghi 28/08 và giới hạn đục lỗ, ép tới 31/10. Chưa xác nhận ngày áp dụng thực tế. |
| 22/08 và 21/09 | [Trung thu 1](https://gomobi.vn/home/tin-tuc-4.html) và [Trung thu 2](https://gomobi.vn/home/tin-tuc-3.html) | Phần 1 có rước đèn bang hội, thưởng kinh nghiệm trong một giờ. Phần 2 giới thiệu khu khám phá và giải cứu. Cần ghi rõ đợt nào áp dụng luật nào. |
| 19/10 | [Ngàn hoa trao tặng](https://gomobi.vn/home/tin-tuc-2.html) | Khuyến mãi một đợt loại trừ máy chủ 15. Đây là ví dụ về ngoại lệ theo máy chủ, chưa cho biết cách chia khu. |
| 20/11 | [Chào mừng Ngày Nhà giáo Việt Nam](https://gomobi.vn/home/tin-tuc-1.html) | Có tích điểm, chế tạo thiệp và tặng quà thầy cô. Hoạt động theo lịch có thể mở rộng trải nghiệm ngoài truyện. |
| 18/12 | [Điều ước đêm đông và Mở rộng sức mạnh](https://gomobi.vn/home/tin-tuc-0.html) | Phân biệt hoạt động chung có thời hạn với thông báo thay đổi giới hạn trang bị. |

Chưa duyệt việc đưa sự kiện, nạp tiền, bảng xếp hạng hoặc nâng cấp nhiều tầng vào Phong Vân. Không sử dụng ưu đãi hay giá trị chỉ số của NRO làm mặc định.

## Có thể chỉ đổi đúng những chi tiết NRO đã đổi để tránh bản quyền không?

Chưa có bằng chứng về một danh sách thay đổi như vậy. Gomobi giải thích bản đồ họa pixel phục vụ thiết bị cấu hình thấp. [Trang chính thức Dragon Ball](https://en.dragon-ball-official.com/about/) mô tả quá trình phát triển từ truyện tranh sang phim và trò chơi. Những thông tin ấy không xác nhận quyền chuyển thể của một game cụ thể.

[WIPO](https://www.wipo.int/en/web/copyright/faq-copyright) phân biệt ý tưởng và cách thể hiện, đồng thời nêu quyền chuyển thể. Đổi tên hoặc chuyển sang pixel không tự bảo đảm quyền sử dụng. Dự án có thể tham khảo các cơ chế phổ biến. Dùng nhân vật, nhiệm vụ, giao diện và âm thanh sáng tác riêng hoặc tư liệu phù hợp được cung cấp. Ghi nguồn, tác giả, phạm vi cho phép và bằng chứng trước khi phát hành. Đợt này chỉ dẫn liên kết, không nhập hình ảnh hoặc âm thanh NRO vào game.
