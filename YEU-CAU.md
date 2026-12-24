# Game nhập vai ninja online nhiều người

**Giai đoạn 01 · Phân tích và hỏi từng quyết định.** Theo [tin gửi cùng bốn ảnh](tai-lieu/nguon-0.16/TRO-CHUYEN.md), tiếp tục đề bài ban đầu ở phạm vi phân tích. Giữ quyết định 01–10. Chưa viết mã, thay tài nguyên đang dùng hoặc phát hành.

**Hồ sơ yêu cầu 0.20 · Giai đoạn 01 · Đang làm rõ phạm vi**

Tài liệu này là điểm bắt đầu cho dự án làm lại. Các quyết định dưới đây dựa trên yêu cầu trong cuộc trao đổi hiện tại, có tính đến những lần chủ dự án đính chính. Tên thương mại chưa được chọn.

**Sửa theo yêu cầu sau câu 10.** [Đối chiếu 01–10 và nguồn từng tập](tai-lieu/DOI-CHIEU.md) giải thích thay đổi. [Nhật ký](tai-lieu/NHAT-KY-CAU-HOI.md) giữ lời đã trả lời. Khi có nhiều trường hợp trong phim, dùng bối cảnh của học viên và tổ mới tốt nghiệp làm chuẩn cho bước đầu. Chưa tự thêm kỳ thi, tính năng hay cách thưởng.

## 1. Ý tưởng của chủ dự án

Tôi muốn làm game nhập vai ninja 2D màn hình ngang. Tôi thích cách Ngọc Rồng Online đưa người chơi vào thế giới lấy cảm hứng từ phim. Tôi muốn áp dụng cách tiếp cận đó cho hành trình trưởng thành của một nhẫn giả, lấy cảm hứng từ Naruto và Naruto Shippuden. Loại Boruto khỏi nghiên cứu và thiết kế, bao gồm cả bản điện ảnh. Nhiều người chơi thật phải có thể gặp nhau trong cùng thế giới.

**Nguyên tắc thiết kế quan trọng nhất** là xuất phát từ thế giới và logic của phim Naruto khi thiết kế từng tính năng. Ngọc Rồng Online là ví dụ về cách chuyển thể Dragon Ball thành game. Không có cơ chế nào của Ngọc Rồng Online mặc nhiên bắt buộc. AI có thể đề xuất thay đổi, thay thế hoặc bỏ một cơ chế để phù hợp với phim và cần xin chủ dự án duyệt trước khi triển khai.

**Phạm vi áp dụng** bao gồm toàn bộ trải nghiệm người chơi. Dùng các phần phim làm căn cứ cho nội dung, hành vi nhân vật, nhịp hành động và âm thanh. Dùng bốn ảnh mẫu của chủ dự án làm chuẩn thể hiện thế giới đó bằng pixel art 2D và nhân vật chibi.

## 2. Những yêu cầu đã xác nhận

| Nội dung | Yêu cầu |
|---|---|
| Thế giới | Chơi online nhiều người trong bản đồ chung. Chủ dự án đã rút lựa chọn chỉ chơi trong phòng riêng 2–4 người. |
| Nền tảng | Đã duyệt phương án D của câu hỏi nền tảng. Game hướng tới Android, iPhone (iOS), máy tính Windows và trình duyệt web. Thứ tự triển khai chưa chốt. |
| Cảm giác chơi | Xây dựng trải nghiệm sống và trưởng thành như một nhẫn giả. Mỗi đề xuất cần nêu rõ điều gì xuất phát từ phim, phần nào được thiết kế riêng để chơi online và lý do lựa chọn. |
| Nội dung | AI tự tìm và đối chiếu tư liệu công khai về Naruto, Naruto Shippuden cùng các phim điện ảnh và ngoại truyện trong phạm vi hai loạt này. Ghi nguồn và những điểm còn chưa chắc chắn. Chủ dự án duyệt các lựa chọn thiết kế. |
| Phát triển nhân vật | Đã đồng ý về hướng thiết kế với năm thuộc tính chakra cơ bản gồm Hỏa, Phong, Lôi, Thổ và Thủy. Nhân vật có thể học thêm thuộc tính, phối hợp nhẫn thuật, thể thuật, phân thân và thế thân. Người chơi không bị khóa vào một lớp nhân vật. |
| Nhân vật và lời thoại | Tham khảo phim khi xây dựng vai trò, tính cách, quan hệ thầy trò và đồng đội, trang phục, biểu cảm, cách nói và phong cách chiến đấu. |
| Hình ảnh | Bám phong cách bốn ảnh do chủ dự án gửi. Dùng pixel art 2D nhiều chi tiết, nhân vật chibi, màu sắc rõ và hoạt ảnh dễ đọc khi chiến đấu. |
| Chuyển động và hiệu ứng | Đối chiếu tư thế di chuyển, kết ấn, thi triển thuật, né tránh và phản ứng trúng đòn với logic của phim. Mỗi thuật cần có dấu hiệu hình ảnh và âm thanh nhất quán. |
| Âm thanh | Tham khảo không khí và nhịp cảm xúc trong phim khi thiết kế nhạc nền, tiếng môi trường, bước chân, vũ khí và nhẫn thuật. Nếu có lồng tiếng, áp dụng cùng nguyên tắc cho diễn xuất giọng nói. |
| Giao diện và vật phẩm | Thiết kế bản đồ, biểu tượng, trang bị, túi đồ và sổ nhiệm vụ theo thế giới nhẫn giả. Giữ thông tin dễ đọc trên điện thoại và máy tính. |
| Quyền sử dụng | Tìm hiểu cách Ngọc Rồng Online chuyển thể tác phẩm. Ghi rõ nguồn, giới hạn của thông tin và quyền sử dụng tư liệu dự kiến đưa vào game. |
| Cách làm việc | Dùng tiếng Việt dễ hiểu. Phỏng vấn từng bước, giải thích lựa chọn cho người không chuyên. Chưa viết mã mới cho đến khi làm rõ yêu cầu, phạm vi và kế hoạch. |

### Cách duyệt ý tưởng

Thực hiện [quy trình ghi nhật ký câu hỏi](tai-lieu/NHAT-KY-CAU-HOI.md). Tất cả câu hỏi và phần làm tiếp đều bám phạm vi đã chốt. Xem [căn cứ và chỗ còn khác phim](tai-lieu/DOI-CHIEU.md) trước khi đặt câu hỏi. Mỗi lần AI đề xuất một quyết định về nội dung, lối chơi, hình ảnh hoặc âm thanh, AI cần giải thích ngắn gọn trải nghiệm của người chơi, điểm được và điểm đánh đổi. Chủ dự án có thể duyệt, yêu cầu sửa hoặc bỏ đề xuất. Ghi quyết định vào hồ sơ trước khi đưa ý tưởng vào kế hoạch. Nếu chưa có câu trả lời, giữ trạng thái chờ duyệt.

Ví dụ minh họa cho ý tưởng 01 là khi giấy thử chakra tách đôi, người chơi nhìn thấy đường cắt, nghe một tiếng gió ngắn rồi đọc được kết quả Phong. Cách dàn dựng này còn chờ duyệt. Ưu tiên nhân vật, hình ảnh và âm thanh sáng tác riêng. Nếu cần dùng nhân vật cụ thể, cảnh quay hoặc bản thu từ phim, chủ dự án cung cấp tư liệu tương ứng để xem xét chuyển thể và kiểm tra quyền sử dụng trước khi phát hành.

**Đính chính hồ sơ 0.3.** Câu trả lời D áp dụng cho câu hỏi nền tảng. Chủ dự án chưa duyệt việc để gia tộc và xuất thân quyết định thuộc tính chakra.

**Đã duyệt · Ý tưởng 01 · Khám phá thiên hướng chakra.** Trong [Naruto Shippuden, tập 55, Wind](https://en.wikipedia.org/wiki/Naruto:_Shippuden_season_3#Episodes), nhẫn giả truyền chakra vào giấy thử để khám phá thiên hướng tự nhiên của mình.

Quy tắc đã duyệt cho game gồm ba bước.

1. Khi tạo nhân vật, hệ thống chọn ngẫu nhiên một trong năm thuộc tính cơ bản đúng một lần và lưu kín kết quả. Đây là cách chuyển ý tưởng thiên hướng bẩm sinh thành luật chơi.
2. Khi thầy hướng dẫn rèn biến đổi tính chất chakra, người học truyền chakra vào giấy để phát hiện thiên hướng đã có. Giấy cháy với Hỏa, tách đôi với Phong, nhăn lại với Lôi, vụn thành bụi với Thổ và ướt với Thủy. Thử lại vẫn cho cùng kết quả. Theo hành trình tham chiếu ở [Shippuden 55–56](https://naruto-official.com/en/anime/naruto2/list/01_500), đặt nội dung này trong quá trình rèn luyện về sau, tách khỏi nhập học và thi tốt nghiệp. Chưa chốt nhiệm vụ cụ thể.
3. Nhân vật học các thuật cùng thuộc tính bẩm sinh dễ hơn và có thể rèn luyện thêm thuộc tính khác. Mức lợi thế cụ thể còn chờ duyệt.

**Đã duyệt · Ý tưởng 02, phương án A · Chọn làng rồi chọn gia tộc.** Khi tạo nhân vật, người chơi chọn làng xuất thân trước. Trò chơi hiện các gia tộc thuộc làng đó để người chơi tự chọn. Thiên hướng chakra vẫn được xác định riêng theo ý tưởng 01. Đây là thứ tự khai báo xuất thân khi tạo nhân vật. Nhân vật bước vào lớp với dòng họ sẵn có. Không diễn giải thành gia nhập hay đổi dòng họ trong sân trường. Tên làng, tên gia tộc và danh sách có thể chọn ở bản đầu sẽ được duyệt riêng.

**Đã duyệt · Ý tưởng 03, phương án C · Năng lực gia tộc dựa theo phim Naruto.** Mỗi gia tộc có con đường phát triển phù hợp với truyền thống được mô tả trong phim. Khi thiết kế từng gia tộc, cần phân biệt ba nguồn năng lực.

- **Huyết kế giới hạn** gắn với di truyền. Điều kiện biểu hiện, thức tỉnh hoặc làm chủ tùy từng năng lực trong phim.
- **Bí thuật gia tộc** được truyền dạy và rèn luyện theo truyền thống của gia tộc.
- **Kỹ năng chuyên môn** phát triển qua thực hành, chẳng hạn như thể thuật, trinh sát hoặc sử dụng nhẫn cụ.

Chọn gia tộc không mở sẵn mọi chiêu. Người biết dùng hai hệ riêng rẽ chưa chắc có khả năng dung hợp chúng thành huyết kế. Phải xét từng trường hợp, kể cả giới hạn và cái giá khi dùng quá sức. Thiên hướng chakra bẩm sinh vẫn được xác định riêng theo ý tưởng 01. Từng năng lực, điều kiện mở, ưu nhược điểm, số thuộc tính có thể học và giới hạn chiêu dùng cùng lúc còn chờ duyệt.

**Đã duyệt · Ý tưởng 04 · Khởi đầu tại Học viện ninja.** Hành trình từ học viên đến khi tốt nghiệp lấy cảm hứng từ [phần mở đầu Naruto](https://naruto-official.com/en/about). Sau khi chọn làng và gia tộc, người chơi nhập học tại học viện của làng đã chọn.

1. Tập điều khiển chakra và rèn thể thuật cơ bản.
2. Học thuật phân thân cơ bản, biến thân và thế thân. Phân biệt phân thân cơ bản với ảnh phân thân tạo bản thể có thể hành động. Không lấy trường hợp đặc biệt ở mở đầu phim làm chuẩn tốt nghiệp của mọi học viên.
3. Luyện phóng kunai và shuriken.
4. Dự thi tại học viện. Khi được công nhận tốt nghiệp mới nhận băng trán và trở thành Hạ nhẫn. Nếu chưa được công nhận, nhân vật vẫn là học viên. Kết thúc buổi tập hoặc đạt một số nhiệm vụ không tự tăng hạng.
5. Được xếp tổ, gặp thầy, thể hiện khả năng phối hợp rồi mới nhận nhiệm vụ ở cấp Hạ nhẫn. [Naruto 3–6](https://naruto-official.com/anime/naruto1/list/01_227) là trình tự tham chiếu. Bài thầy giao cho tổ mới và kỳ thi Trung nhẫn đều tách khỏi kỳ thi tốt nghiệp.

Các kỹ năng trên là hướng huấn luyện của dự án. Chưa ấn định một đề thi chung cho mọi làng. Bài thử giấy cụ thể, cách đánh giá phối hợp, tiêu chí chấm thi và điều kiện thăng cấp tiếp theo còn chờ duyệt.

**Đã duyệt · Ý tưởng 05, phương án B · Tổ đội sau tốt nghiệp.** Tổ tiêu chuẩn mới tốt nghiệp gồm ba Hạ nhẫn và một thầy hướng dẫn cấp Thượng nhẫn (Jōnin) do game điều khiển. Ưu tiên người chơi thật ở cả ba vị trí Hạ nhẫn. Khi thiếu người trong nhiệm vụ cốt truyện, đội có thể bổ sung đồng đội AI để tiếp tục hành trình. Các tổ đội cùng sinh hoạt trong thế giới online chung.

| Người chơi thật trong tổ | Hạ nhẫn AI có thể bổ sung | Thầy hướng dẫn |
|---|---|---|
| 1 | 2 | 1 Thượng nhẫn |
| 2 | 1 | 1 Thượng nhẫn |
| 3 | 0 | 1 Thượng nhẫn |

Đội hình trên áp dụng cho tổ mới tốt nghiệp. Khi xét phối hợp, cần quan sát thành viên hỗ trợ nhau thay vì chỉ đếm đối thủ bị hạ. Không mặc định mọi thầy ra cùng đề, loại một người hay buộc người chơi thi lại. Nhóm được triệu tập cho nhiệm vụ đặc biệt trong phim có thể khác quy mô. Chưa thêm loại đội đó vào game.

Việc bù đồng đội AI chỉ dành cho chỗ thiếu của Hạ nhẫn trong nhiệm vụ cốt truyện đã đủ điều kiện. Thầy có vai trò hướng dẫn riêng. Không dùng AI để cấp quyền vào nhiệm vụ, thay người thi hoặc tự lấp nhóm học viện.

**Đã duyệt hướng theo phim · Ý tưởng 06 · Hợp tác giữa các làng.** Phương án 6C phù hợp nhất với yêu cầu này. Trong [Naruto Shippuden, tập 9](https://naruto-official.com/en/anime/naruto2/list/01_453), Làng Lá nhận tin khẩn từ Làng Cát và cử đội cứu viện. Nhẫn giả hai làng cùng tham gia nhiệm vụ.

Áp dụng vào game theo mục đích của từng nhiệm vụ.

- **Nhiệm vụ nội bộ** dành cho nhẫn giả cùng làng, ví dụ bảo vệ kho bí thuật của làng.
- **Nhiệm vụ liên làng** cần có lý do để hợp tác, như lời yêu cầu cứu viện và lệnh điều động. Chỉ xét người của làng được tham gia và đúng phân công. Có người phải giữ làng dù đồng đội lên đường. Hợp tác trong một nhiệm vụ không tự đổi làng hay tổ gốc.

Hai tình huống trên minh họa luật chơi. Tên và nội dung nhiệm vụ cụ thể vẫn chờ duyệt. Quy tắc này chỉ xác định ai có thể nhận nhiệm vụ cùng nhau. Thế giới online chung và cơ chế bổ sung đồng đội AI cho cốt truyện theo 5B vẫn được giữ nguyên.

### Đợt thử online đầu tiên · Đã duyệt ngày 23/12/2026

- **07 · Quy mô.** Mục tiêu hơn 1.000 người chơi thật cùng lúc trong toàn thế giới, cộng tất cả các làng. Đếm mỗi người đang chơi một lần, loại trừ AI, người còn xếp hàng ngoài thế giới và phiên cũ khi kết nối lại. Học viên đã vào sân và tự luyện trong khi chờ bạn vẫn là một người đang chơi. Đây là mục tiêu thiết kế. Chưa đo tải, chưa chốt mức tối đa hoặc số người hiện cùng màn hình.
- **08 · Người tham gia.** Mở tự do cho tất cả mọi người, không giới hạn theo danh sách mời. Cách đăng nhập, xử lý khi đông và thời điểm mở thử sẽ duyệt riêng. Quyết định này không cấp phép phát hành ngay hoặc đổi kho riêng tư sang công khai.

### 09 · Phối hợp ở học viện · Đã chốt hướng theo phim

Chủ dự án yêu cầu “Làm giống phim”. Học viên có thể phối hợp trước tốt nghiệp. Trong [Naruto 158](https://naruto-official.com/anime/naruto1/list/01_382), giáo viên chuẩn bị bài thực địa, một người đã tốt nghiệp dẫn nhóm học viên. Người giao bài và người dẫn nhóm có thể khác nhau. Có bài rèn kỹ năng cá nhân và bài chung của lớp. Nhóm tập chưa phải tổ chính thức. Có duy trì nhóm giữa các bài hay không còn mở. Sau khi được công nhận tốt nghiệp, ba Hạ nhẫn được xếp thành tổ với một thầy Thượng nhẫn theo 5B.

Xem [căn cứ và tình huống kiểm tra](tai-lieu/LUONG-CHOI.md). Tham khảo [Shippuden 453](https://naruto-official.com/en/anime/naruto2/list/01_897) cho tổ sau tốt nghiệp. Chưa chốt bài tập cụ thể, số học viên mỗi nhóm, cách bắt đầu bài chung hoặc thứ tự triển khai kỹ thuật. Quy tắc bù đồng đội AI cho nhiệm vụ cốt truyện của tổ Hạ nhẫn không tự áp dụng cho lớp học.

### 10 · Tự luyện trong lúc chờ · Đã duyệt ngày 24/12/2026

Học viên chưa có bạn cùng tập được phép tự luyện trong lúc chờ. Phân biệt việc một người rèn thao tác với việc đã chứng minh khả năng phối hợp cùng bạn. Quyết định này không chốt cách ghép nhóm, khi nào chuyển bài, kinh nghiệm, phần thưởng hay cách tính hoàn thành. Không tự thêm đồng đội AI vào lớp. [Lời đáp](tai-lieu/NHAT-KY-CAU-HOI.md).

## 3. Bốn ảnh mẫu cần giữ làm chuẩn

| Ảnh | Chi tiết cần đối chiếu khi thiết kế |
|---|---|
| Làng ban ngày | Hoa anh đào bên trái, quán gỗ có đèn lồng, làng và thác nước xa dần theo từng lớp, cổng đỏ bên phải, đường ngang sáng và rõ. |
| Rừng và cảnh đêm | Rừng trúc xanh, cầu đỏ, tượng cáo, thác nước. Cảnh đêm có trăng đỏ, núi xanh tím, cổng lớn và lá phong đỏ. |
| Nhân vật | Nhẫn giả tóc xanh đậm buộc cao, khăn đỏ, dáng chibi. Có tư thế đứng, chạy, nhảy, vung kiếm, kết ấn, bị thương. Thầy, người bán hàng, thú, mộc nhân và quái có hình dáng riêng. |
| Biểu tượng | Chân dung, túi da, bản đồ, cuộn nhiệm vụ, chiêu thức có vệt sáng, đồ hồi phục, vũ khí, tiền và giáp. Cần nhận ra được từng món ở kích thước nút bấm. |

Đã rà [bốn mẫu hiển thị trong tin nhắn ngày 24/12](tai-lieu/anh-mau/README.md). Không thay bằng bản dựng ngày 23/12. Xem [bốn ảnh dựng lại và giới hạn sử dụng](tai-lieu/anh-dung-lai/README.md). Sự xuất hiện của một vật trong ảnh chưa đủ để coi cơ chế sử dụng vật đó là chức năng đã duyệt. Cần đối chiếu với ảnh gốc khi thiết kế.

## 4. Vấn đề cần giải quyết trước khi lập trình

**Làm sao để người chơi thấy mình đang sống trong một thế giới ninja có những người khác cùng tham gia?** Ví dụ để thảo luận là hai người tự vào cùng làng, nhìn thấy nhau di chuyển, rủ nhau nhận nhiệm vụ và cùng đánh một kẻ địch. Khi một người mất mạng rồi trở lại, cả hai vẫn thấy cùng kết quả trận đấu và phần thưởng được ghi nhận đúng.

Tình huống trên giúp phân biệt bản chơi đơn, bản mô phỏng nhiều nhân vật và game online thực sự. Đây là ví dụ kiểm chứng ý tưởng, chưa phải danh sách chức năng được duyệt.

### Phân tích giai đoạn 01 · Người đầu tiên đến sân tập

Một người mới vào đúng làng khi chưa có bạn cùng trình độ. Mục tiêu hơn 1.000 người tính trên cả thế giới, trong khi một bài học chỉ có thể tập hợp những người đủ điều kiện tại cùng thời điểm. Vì vậy, ngay cả khi thế giới đông người, vẫn có thể có một học viên đứng chờ. Đây là rủi ro cần kiểm chứng, chưa có số đo về thời gian đợi hay tỉ lệ bỏ cuộc.

[Naruto 158](https://naruto-official.com/en/anime/naruto1/list/01_382) mô tả bài tập sinh tồn có người hướng dẫn. [Shippuden 480](https://naruto-official.com/en/anime/naruto2/list/01_924) cho thấy một người tự luyện trong rừng. [Shippuden 453](https://naruto-official.com/en/anime/naruto2/list/01_897) phân biệt tốt nghiệp và gia nhập tổ. Ba tình huống này không quy định cách xếp hàng online. [NRO](tai-lieu/NRO.md) cho thấy giá trị của việc người chơi tự điều khiển nhân vật và nhận biết mục tiêu, chưa xác nhận luật chờ bạn tương tự.

| Hai hướng đã so sánh | Lợi ích | Điều cần kiểm |
|---|---|---|
| **Đã chọn** · Cho tự luyện trong lúc chờ | Người đến sớm tiếp tục tập thao tác đã học. | Người chơi có nhận ra lúc bạn đến và hiểu bài chung vẫn chưa hoàn thành không? |
| Đã bỏ · Chờ đủ bạn mới tập tiếp | Cả nhóm có thể nghe hướng dẫn và bắt đầu cùng lúc. | Người đến đầu có bị kẹt ở giờ ít người hoặc bỏ buổi học không? |

**Quyết định 10** cho tự luyện trong khi chờ. Chỉ xét quyền luyện, chưa quyết định số người, cách mời, tính điểm hay phần thưởng. Quy tắc 5B về đồng đội AI sau tốt nghiệp không tự áp dụng cho học viện.

**Cách kiểm khi được phép làm bản mẫu** dùng ba tình huống với dữ liệu mẫu. Một người đến trước, bạn đến trong lúc đang luyện, rồi một người mất kết nối. Quan sát người chơi có biết việc nào làm được ngay, khi nào có thể phối hợp và phần nào đã được ghi nhận. Ghi thời gian chờ thực tế và dấu hiệu nhầm bài. Chưa chạy thử hay chốt ngưỡng đạt.

[Bảng hình](tai-lieu/anh-mau/README.md) cho thấy tư thế kết ấn và mộc nhân phù hợp để minh họa việc tự luyện. Chưa có căn cứ từ ảnh để gán cho mộc nhân khả năng thay thế đồng đội hay dùng cổng đỏ làm lối ghép nhóm.

### Những nhóm tính năng cần khảo sát cho thế giới ninja online

| Nhóm | Cần tìm hiểu và quyết định |
|---|---|
| Bản đồ chung | Làng, vùng luyện tập, di chuyển giữa các khu, cách tìm bạn cùng khu khi đông người. |
| Nhân vật và chiến đấu | Tạo nhân vật, luyện sức mạnh, cách học thêm thuộc tính, phối hợp các thuật, nhiệm vụ thăng cấp và trang bị. |
| Hợp tác | Trò chuyện, kết bạn, lập đội, bang hội, đánh quái và săn trùm chung, chia vật phẩm và kinh nghiệm. |
| Đối kháng | Thách đấu, thi đấu, điều kiện được tấn công và cách bảo vệ người mới. |
| Kinh tế | Mua bán với nhân vật trong game, trao đổi giữa người chơi, cách phòng mất hoặc nhân đôi vật phẩm. |
| Tài khoản | Cách vào game, lưu nhân vật, khôi phục tiến độ khi đổi máy hoặc mất kết nối. |

Đối chiếu từng nhóm với hoạt động của nhẫn giả trong phim và nhu cầu của người chơi trong thế giới chung. Danh sách này phục vụ khảo sát. Chủ dự án sẽ duyệt phạm vi phiên bản đầu.

### Phạm vi nghiên cứu và giới hạn

[Tư liệu về làng và gia tộc](tai-lieu/LANG-VA-GIA-TOC.md) ghi nguồn, ví dụ trong phim và cách áp dụng quyết định 2A và 3C. Các tên trong bảng chỉ dùng để đối chiếu.

[Đối chiếu hiện hành](tai-lieu/DOI-CHIEU.md) liên kết [38 phần truyện và 720 tập](tai-lieu/NGHIEN-CUU-TV.md), [10 phim điện ảnh và tư liệu bổ trợ](tai-lieu/PHIM-VA-NGOAI-TRUYEN.md) và [nghiên cứu NRO](tai-lieu/NRO.md). Đây là công việc tra cứu, chưa xem toàn bộ phim hoặc chơi thử trực tiếp NRO. Chưa xác minh giấy phép chuyển thể. Đổi tên hay vẽ lại bằng pixel chưa đủ để xác nhận quyền sử dụng. Ưu tiên nội dung gốc và tài nguyên phù hợp được cung cấp.

## 5. Những quyết định còn mở

Phỏng vấn lần lượt, mỗi lượt chỉ hỏi một quyết định. Không yêu cầu chủ dự án tự viết đặc tả kỹ thuật.

1. **Thứ tự triển khai.** Đã chọn đủ bốn nền tảng. Cần xác định thứ tự kiểm thử và phát hành khi lập kế hoạch.
2. **Mật độ trong một khu.** Khi đông người cùng vào học viện, mỗi người cần nhìn thấy và tương tác với bao nhiêu người ở gần? Xem [các tình huống thử](tai-lieu/LUONG-CHOI.md).
3. **Nhiệm vụ đầu tiên.** Nhiệm vụ nội bộ và liên làng nào sẽ có mặt trong bản chơi thử?
4. **Bài tập chung tại học viện.** Học viên được tự luyện khi chờ. Khi bạn tới thì chuyển sang bài chung thế nào? Chưa chọn cách ghép bạn, cách tính hoàn thành hoặc bài thi cho bản đầu.
5. **Nguồn lực.** Ngân sách, giới hạn chi phí vận hành mỗi tháng, thời gian mong muốn và tư liệu có sẵn.

Chưa chốt tên game, doanh thu, máy chủ, công nghệ, sức chứa tối đa hoặc ngày phát hành.

## 6. Quy trình 24 giai đoạn

| Giai đoạn | Công việc theo thứ tự |
|---|---|
| 01–04 | 01 Phân tích ý tưởng và vấn đề thực tế. 02 Nghiên cứu sản phẩm tham khảo và nhu cầu. 03 Phỏng vấn làm rõ. 04 Chốt bản đầu tối thiểu có thể chơi được và chức năng. |
| 05–08 | 05 Lập kế hoạch và phản biện. 06 Chọn công nghệ và kiến trúc. 07 Lập tài liệu và quy tắc. 08 Thiết kế hành trình người chơi và sơ đồ màn hình. |
| 09–12 | 09 Chốt phong cách và bộ quy tắc giao diện. 10 Làm bản mẫu tương tác. 11 Kiểm tra và chỉnh trải nghiệm. 12 Dựng giao diện với dữ liệu mẫu. |
| 13–16 | 13 Quản lý Git và đồng bộ nhánh làm việc trên GitHub theo mục 7. 14 Thiết kế dữ liệu và lưu trữ. 15 Xây máy chủ và luật chơi. 16 Kết nối dữ liệu thật. |
| 17–20 | 17 Đăng nhập và phân quyền nếu cần. 18 Tích hợp dịch vụ hoặc AI nếu cần. 19 Kiểm thử chức năng và giao diện. 20 Kiểm thử tự động và độc lập. |
| 21–24 | 21 Sửa lỗi và kiểm tra lại các phần liên quan. 22 Tối ưu hiệu năng và bảo mật. 23 Đóng gói, chuẩn bị phát hành. 24 Triển khai khi được phép, bàn giao và bảo trì. |

## 7. Quy tắc làm việc và bàn giao

[Lời chủ dự án và yêu cầu bổ sung](tai-lieu/nguon-0.16/TRO-CHUYEN.md) lưu đủ 24 giai đoạn, 30 nguyên tắc và mẫu báo cáo. Bảng ở mục 6 tóm tắt các giai đoạn. Git và việc ghi chép áp dụng ngay từ bước đầu.

- AI hỗ trợ quản lý sản phẩm, phân tích yêu cầu, kiến trúc, trải nghiệm và giao diện, phát triển, kiểm thử, tối ưu, quản lý tài liệu. Giải thích rõ phần chủ dự án cần tự thao tác.
- Giữ nguyên mục tiêu. Ghi rõ đề xuất, lý do, chi phí và rủi ro trước khi thêm, bỏ hoặc thay đổi chức năng. Ưu tiên cách làm đơn giản và bền vững.
- Làm từng bước nhỏ, kiểm tra sau mỗi bước. Dùng dữ liệu mẫu trước khi kết nối thật. Phân biệt thiết kế, mô phỏng, bản chạy thật và bản phát hành. Không dùng tính năng giả để nghiệm thu bản hoàn thiện.
- Lưu từng câu hỏi, lựa chọn, câu trả lời, đính chính và tư liệu theo [quy trình](AGENTS.md), kể cả khi câu còn chờ. Lưu phiên bản trước thay đổi lớn. Giữ dữ liệu và bí mật an toàn. Không tự phát hành, mua dịch vụ hay thực hiện giao dịch trả phí.
- Chủ dự án đã cho phép và yêu cầu cập nhật sáu tệp, commit và đẩy nhánh làm việc vào đúng kho GitHub riêng tư sau mỗi mốc nhỏ đã kiểm tra. Không tự gộp vào main. Nếu chưa có kho đích hoặc thiếu quyền, lưu commit tại máy và báo rõ. Xem [quy trình](AGENTS.md).
- Cập nhật tiến độ, lỗi, cách xử lý, bằng chứng kiểm thử và quyết định quan trọng vào tệp để người khác tiếp tục được. Không báo hoàn thành khi chưa kiểm chứng. Tận dụng phần đã đạt yêu cầu sau khi đối chiếu với phạm vi mới.
- Báo cáo sau mỗi giai đoạn cần ghi mục tiêu, công việc, kết quả, tệp thay đổi, chức năng, kiểm thử, lỗi đã phát hiện và đã sửa, lỗi còn lại, phần chưa kiểm tra, phiên bản, Git, GitHub, việc tiếp theo và quyết định cần xác nhận.

## 8. Báo cáo hiện tại

Đọc [tiến độ](PROJECT_STATUS.md), [việc còn lại](TODO.md), [lỗi](BUGS.md), [thay đổi](CHANGELOG.md), [kiểm thử](TEST_REPORT.md) và [bàn giao](HANDOFF.md) trên cùng một nhánh. Dùng [bảng 32 kỹ năng](tai-lieu/BO-KY-NANG.md) để chọn người phụ trách.

Bản thử cũ chỉ dùng đối chiếu và kiểm thử hồi quy. Loại nhiệm vụ chính 11–12 và ngoại truyện 11 khỏi cơ sở thiết kế theo yêu cầu mới. Bản thử cũ mang tên Nhẫn Giả Phong Vân, có Kaito, 12 nhiệm vụ chính, 11 ngoại truyện và 5 khu vực. Các lựa chọn của bản cũ chưa ràng buộc sản phẩm mới. [Luồng chơi](tai-lieu/LUONG-CHOI.md) phân biệt các quyết định hiện có với đề xuất cần duyệt.
