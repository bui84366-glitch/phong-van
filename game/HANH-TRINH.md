# Phong Vân · 38 chặng từ học viện đến ngày làm hòa

**Viết lại 24/12/2026, soát lại 25/12/2026** cho khớp [điều chủ dự án đã chọn](QUYET-DINH.md) và luật trong `luat/`. Hướng đi đã duyệt. Tên, số lượng, mẹo của từng trùm vẫn là đề xuất, chưa chơi thử.

[Cách thử hình và tiếng từng chặng](../tai-nguyen/am-thanh/38-CHANG.md)

**Cách đếm** · 21 chặng chính, 6 nhiệm vụ phụ, 2 cuộc săn chung, 6 truyện trong sách và 3 phần sau chiến tranh. [Luật sức mạnh](luat/suc-manh.js) tách học viện HV khỏi P01 nên có 22 dòng, tổng cộng 189 giờ **dự tính**. Không cộng thêm 7 giờ học viện lần nữa. Dải tập dùng để tra cứu, không yêu cầu người chơi làm 720 nhiệm vụ.

## Câu chuyện trong năm dòng

Bạn là một học viên bình thường của làng mình chọn. Lãnh Phong là người giỏi nhất khóa: ở Làng Lá thì cùng lớp từ nhỏ, làng khác thì gặp cậu ở kỳ thi Trung nhẫn. Hai bạn vừa ganh đua vừa quý nhau. Lãnh Phong bỏ làng đi tìm sức mạnh và bạn không giữ được. Bạn lớn lên qua từng người thầy, từng trận thua và từng người ngã xuống. Cuối cùng bạn gặp lại cậu ở đúng thác nước năm xưa, đấu trận cuối rồi chìa tay làm hòa.

Lãnh Phong là người trong truyện, **không chiếm chỗ** của người chơi thật trong tổ. Làng, gia tộc và danh hiệu mang tên như phim, từng người mang tên riêng của Phong Vân.

Các cảnh chia tay dưới đây kể theo đường chung. Theo [quyết định về cứu người](QUYET-DINH.md), người được cứu lui về ở ẩn. Chỉ hiện kết quả riêng khi đã xác nhận đủ bước. Không báo một người đã mất cho người vừa cứu họ. [Luật cứu người](luat/hang.js) mới liệt kê 11 chuỗi. Khi còn hạn, không chốt thất bại sớm theo lời kể.

## Mỗi chặng chính chơi thế nào

Truyện chỉ là một phần của game, phần còn lại chạy như NRO. Học từ NRO: nhận việc, đánh quái để mạnh lên, hạ thuộc hạ, gặp trùm, về báo rồi mở nơi mới. Lấy từ phim: sự kiện, bài học và cảm xúc.

1. Gặp người giao việc trong làng. Một câu mục tiêu, có mũi tên chỉ đường.
2. Đi qua bản đồ có hai loại quái thường và một con đầu đàn. Luyện lấy tiềm năng.
3. Làm việc chính của truyện, như cứu người, tìm thuốc hoặc gỡ bùa.
4. Hạ thuộc hạ. Chúng dùng một phần mẹo của trùm để người chơi làm quen.
5. Đấu trùm cùng mọi người ở bản đồ chung. Mẹo gắn với bài vừa học. Gục thì bạn cứu trong 15 giây, không kịp thì tỉnh ở nhà thương rồi quay lại.
6. Về báo. Nhận thuật mới, bạn mới hoặc nơi mới.

**Luật chung**

- Hạ trùm không tự lên hạng. Hạng xét riêng theo kỳ thi và người có thẩm quyền.
- Mức sức mạnh chỉ là gợi ý. Thiếu sức thì trận khó hơn, không khóa cửa.
- Không bắt giết hàng trăm con. Mỗi việc đánh quái trong truyện tối đa khoảng mười con.
- Trùm chỉ có ở bản đồ chung, ra bất ngờ vài giờ một lần như NRO, khi ra thì báo cả game. Người đánh cú cuối lấy đồ, ai góp sức cũng được tính nhiệm vụ. Trong lúc chờ vẫn đánh quái và làm việc khác được.
- Ba chương đầu (học viện, bài thử của thầy, chuyến đi đầu tiên) khác nhau theo làng. Từ P02 năm làng đi chung truyện phim.
- Thử giấy chakra ngay sau khi tốt nghiệp, tự chọn một hệ. Đặt sớm ở P01 để người chơi có thuật hệ đầu tiên từ chuyến đi đầu. Đây là chỗ mình tạm chọn, phim để muộn hơn, ở P12.
- Tổ thiếu người thì thầy xếp bạn máy, có người thật thì thay chỗ bạn máy.

## Quái, trùm và thuật theo chặng

Bảng này lấy thẳng từ `luat/`, khi luật đổi thì bảng đổi theo. Tên trong bảng là tên dùng. Dòng Quái và Trùm ở từng chặng bên dưới kể vai của chúng trong truyện. Con ghi “đêm” chỉ ra từ 18 giờ tới 6 giờ. Mánh của từng trùm và chỗ trùm ra nằm trong `luat/quai.js`.

<!-- BANG:chang -->
| Chặng | Sức mạnh | Quái, con đầu đàn in đậm | Trùm | Thuật mở thêm |
|---|---|---|---|---|
| **HV** Học viện ninja | 20.000 | Mộc nhân tập đấm, Lợn rừng, Cáo rừng, Mộc nhân xoay tay, **Lợn nanh dài**, Dơi đêm (đêm) | Thầy Hắc Vân | Phân Thân, Biến Thân, Thế Thân, Dồn Chakra, Ném Phi Tiêu, Ném Kunai |
| **P01** Hạ nhẫn đầu tiên | 32.000 | Cướp đường, Lính đánh thuê, Kẻ mang vuốt xích, Cầm đầu toán cướp, **Bản sao nước**, Bóng trong sương (đêm) | Kiếm khách sương mù, Trùm cướp ảo ảnh, Kẻ trộm cuộn phong ấn, Học trò đất sét bỏ làng | Giải, Chạy Trên Cây, Gió Lốc Lá, Bùa Nổ, mỗi hệ một thuật, mỗi gia tộc một thuật |
| **P02** Rừng tử thần | 48.000 | Rết khổng lồ, Đỉa rừng già, Thí sinh bịt mặt, Hổ rừng tử thần, **Trăn nuốt người**, Gấu lửng đêm (đêm) | Xà Nhân | Chạy Trên Nước, Thuấn Thân, Đá Bay Nhập Trận, Sư Tử Liên Đòn, Ba Lưỡi Cối Xay Gió, Ảo Cảnh Địa Ngục, Sương Mù |
| **P03** Ngày làng bốc cháy | 72.000 | Ninja xâm nhập, Rắn phá tường, Lính cát, Chỉ huy giả dạng, **Rắn ba đầu**, Kẻ dò thám đêm (đêm) | Cậu bé cát và quái thú, Cậu bé cát dưới trăng (đêm) | Triệu Hồi, Bẫy Dây Thép, Cảnh Giả |
| **P04** Thầy lang bỏ làng | 110.000 | Tay chân sòng bạc, Kẻ đòi nợ, Sên độc đường mòn, Vệ sĩ to xác, **Chủ sòng bạc gian**, Rắn thí nghiệm (đêm) | Y sư phản làng | Hoa Sen Trước, Bàn Tay Lành, Phong Vào Cuộn, Cầu Xoáy, mỗi hệ một thuật |
| **P05** Đuổi theo người bạn cũ | 170.000 | Lính canh làng Âm Thanh, Nhện nhả tơ, Quỷ đất triệu hồi, Kẻ thổi sáo mê, **Ba quỷ khổng lồ**, Lính canh vô hồn (đêm) | Lãnh Phong mang ấn, Bốn thuộc hạ Âm Thanh | Gió Lốc Mạnh, Song Long Thăng Thiên, Cây Trói, Dao Chakra, Phân Thân Bóng |
| **P10** Cứu thủ lĩnh Làng Cát | 280.000 | Bọ cạp cát, Rối gỗ hỏng, Chim đất sét lạc, Bản sao gương mặt mình, **Rối bọ cạp giáp sắt**, Bóng ma sa mạc (đêm) | Người múa rối cát đỏ, Thợ đất sét | Rút Độc, Cầu Xoáy Lớn, mỗi gia tộc một thuật |
| **P11** Người bạn trên cầu | 460.000 | Rắn trắng, Tượng canh hang, Lính mang ấn, Vật thí nghiệm sổng chuồng, **Rắn trăm vảy**, Bóng cáo đỏ (đêm) | Xà Nhân lột xác | Khóa Năm Ngón, mỗi hệ một thuật |
| **P12** Vệt trên giấy | 760.000 | Xác bị dựng dậy, Kẻ trộm mộ, Mộc nhân năm hệ, Vệ binh sống lại, **Đống xác biết đi**, Cáo lửa chập chờn (đêm) | Cựu vệ binh gọi xác, Kẻ tắt đèn cả làng (đêm) | Phi Tiêu Phân Bóng |
| **P13** Hai kẻ không chết | 1,3 triệu | Kẻ săn tiền thưởng, Mặt nạ Gió, Mặt nạ Sét, Mặt nạ Lửa, **Mặt nạ Nước**, Tín đồ áo đen (đêm) | Kẻ bất tử, Kẻ nhiều tim | Hoa Sen Ngược, Lông Vũ Ru Ngủ, Truyền Chakra, Cầu Xoáy Mang Hệ |
| **P15** Làng Mưa | 2,2 triệu | Lính canh Làng Mưa, Cá sấu ống ngầm, Cua phun bọt, Chó đẻ thêm đầu, **Tê giác húc**, Bướm giấy canh đêm (đêm) | Cô gái giấy, Ba thân mắt vòng | Bốn Ngọn Lửa Tím |
| **P17** Sáu thân một ý chí | 3,9 triệu | Rết gai phá nhà, Bò tót triệu hồi, Chim mỏ khoan, Tắc kè tàng hình, **Gấu trúc triệu hồi**, Bóng cầm que sắt (đêm) | Sáu thân một ý chí, Người anh mắt đỏ, Bầy quạ mắt đỏ (đêm) | Điệu Vũ Trăng Khuyết, Màn Đêm, Kỳ Lân Sấm, mỗi hệ một thuật |
| **P19** Hội nghị năm làng | 6,8 triệu | Sói tuyết, Người trắng mọc từ đất, Kiếm sĩ giáp sắt, Cận vệ đeo mặt nạ, **Tướng giáp tuyết**, Bóng trong bão tuyết (đêm) | Người cá mập, Lão già một tay đầy mắt | Vòng Tay Đá |
| **P21** Bóng của chính mình | 12 triệu | Mực khổng lồ, Vượn đảo sấm, Người trắng giả đồng đội, Sóc khổng lồ, **Vua vượn đảo**, Bóng dưới thác (đêm) | Bóng của chính mình | Không có |
| **P22** Bảy thanh kiếm | 20 triệu | Lính bị gọi hồn, Cung thủ hồi hồn, Xác mang bùa nổ, Đội trưởng hồi hồn, **Tướng quân tham vàng**, Kiếm khách trong sương (đêm) | Kiếm khách kim khâu, Cô gái nanh sét, Kiếm khách bùa nổ, Kiếm khách búa rìu, Kiếm khách kiếm đôi, Kẻ mượn mặt trong trại (đêm) | Công Buổi Sớm |
| **P24** Kẻ mang mặt bạn mình | 36 triệu | Ngao nhả ảo ảnh, Người bong bóng dầu, Kẻ giả y sĩ, Lính khối bụi, **Sóng cát vàng**, Bóng mê cung (đêm) | Thủ lĩnh sương cũ, Kiếm khách dưới trăng khuyết (đêm) | mỗi hệ một thuật, mỗi gia tộc một thuật |
| **P25** Người gọi hồn | 62 triệu | Rắn đá canh hang, Bản sao ghép mảnh, Rắn tiên hóa trắng, Bóng ca nương, **Bộ xương múa kiếm**, Quan tài biết mở (đêm) | Người gọi hồn | Không có |
| **P27** Cả liên quân một đòn | 110 triệu | Mảnh quái thú to, Mảnh quái thú nhỏ, Gai gỗ bay, Mảnh ghép ba thân, **Đuôi quái thú**, Tro tàn mắt đỏ (đêm) | Quái thú khổng lồ | Dấu Trăm Ngày, Xích Phong Ấn |
| **P28** Sau lớp mặt nạ | 190 triệu | Người mặt xoắn, Rễ cây hút chakra, Bóng lọt khe, Người gỗ khổng lồ, **Que đen vây quanh**, Mặt nạ vỡ (đêm) | Kẻ đeo mặt nạ, Người hai màu | Hổ Ban Trưa, Đòn Đôi |
| **P30** Trăng đỏ | 330 triệu | Cầu đen lơ lửng, Bóng vô hình, Kén người treo, Rồng sét đen, **Hóa thân cây thần**, Mắt trăng đỏ (đêm) | Kẻ mạnh nhất thời loạn, Đoàn người mộng du (đêm) | Không có |
| **P33** Bà tổ của chakra | 580 triệu | Thỏ tuyết khổng lồ, Đá sống cõi hoang, Vũng axit biết bò, Bóng đen thì thầm, **Rồng dung nham**, Kẻ gọi bão tuyết (đêm) | Bà tổ chakra | Bước Qua Cõi, Rồng Đêm Đỏ |
| **P34** Dấu tay làm hòa | 1 tỷ | Cánh tay chakra, Cầu đen truy đuổi, Ký ức hận thù, Mình của ngày xưa, **Hai pho tượng thung lũng**, Ngàn chim đen (đêm) | Bà tổ hóa thỏ mười đuôi, Lãnh Phong trận cuối | Không có |
<!-- /BANG:chang -->

Thế thân phải bấm đúng lúc, giống phim. Ngoài thuật, mỗi chặng còn mở vài thứ ghi ở dòng **Mở ra**. Ba thứ mới có ở tài liệu, chưa có trong luật: Nội Lực, Cảm nhận, Chakra chung.

## Naruto · Lớn lên ở làng

### P01 · Hạ nhẫn đầu tiên · Naruto 1–26

Ba màn, trả bài riêng, lưu riêng. Năm làng có ba màn khác nhau, phần dưới kể đường của Làng Lá.

**P01A · Học viện.** Chín bài và một đêm trong [chương mở đầu](COT-TRUYEN.md).

- **Phim:** trượt phân thân, bị xúi lấy cuộn thuật cấm rồi được thầy bảo vệ [tập 1](https://naruto-official.com/en/anime/naruto1/list/01_225).
- **Quái:** mộc nhân, lợn rừng, cáo rừng.
- **Trùm:** **Thầy Hắc Vân**, kẻ xúi học trò lấy trộm cuộn thuật. Hỏi chuyện ngày nhập học để nhận ra kẻ giả thầy. Hắn ném phi tiêu to, có vạch báo. Dùng thế thân đúng lúc để tránh rồi phản đòn.
- **Mở ra:** băng trán, khi đã được công nhận đỗ. Giữ một thuật cơ bản khi đỗ lần đầu. [Vết nứt trên chuông](COT-TRUYEN.md) diễn ra trước Đêm cuộn thuật.

**P01B · Bài thử của thầy.**

- **Phim:** thầy dọa một người sẽ phải về học viện [tập 4](https://naruto-official.com/en/anime/naruto1/list/01_228). Bài học thật là phối hợp [tập 5](https://naruto-official.com/en/anime/naruto1/list/01_229).
- **Bạn làm:** thầy giữ hai ngọn đèn cho ba người. Lấy đèn từ tay thầy rồi mang qua sân gió. Ai cũng tranh cho mình thì đèn tắt. Có người chịu che gió thì qua.
- **Trùm:** **thầy Thượng nhẫn.** Không hạ được. Một người dụ, một người lấy, một người che.
- **Xong khi:** cả tổ tới đích cùng nhau. Lời dọa chỉ là bài thử, không ai mất băng trán.
- **Mở ra:** việc nhỏ trong làng, như tìm mèo, nhổ cỏ, giao hàng.

**P01C · Cây cầu trong sương.**

- **Phim:** nhận hộ tống người xây cầu [tập 6](https://naruto-official.com/en/anime/naruto1/list/01_230). Sát thủ chặn đường [tập 7](https://naruto-official.com/en/anime/naruto1/list/01_231). Tập giữ chakra bằng cách leo cây [tập 10](https://naruto-official.com/en/anime/naruto1/list/01_234). Cậu bé dùng gương băng [tập 13](https://naruto-official.com/en/anime/naruto1/list/01_237). Kẻ địch cũng biết khóc [tập 19](https://naruto-official.com/en/anime/naruto1/list/01_243).
- **Bạn làm:** đưa ông thợ cầu qua sông, tập chạy lên thân cây, rồi giữ cầu cho thợ làm.
- **Quái:** cướp đường, lính thuê, tên cầm đầu lính thuê.
- **Trùm:** **Kiếm khách sương mù** ẩn trong sương, tiếng bước chân và gợn nước báo hướng chém. Lần đầu chỉ cần cứu thầy khỏi quả cầu nước. Lần sau gặp thêm **cậu bé gương băng**, tấm gương có bóng người và hơi thở mờ chỉ ra thân thật.
- **Xong khi:** ông thợ an toàn và cầu nối xong. Cuối màn, người chơi chôn hai kẻ địch cạnh nhau.
- **Làng khác gặp ai:** Làng Sương Mù gặp cùng kiếm khách này. Làng Cát gặp Trùm cướp ảo ảnh, Làng Mây gặp Kẻ trộm cuộn phong ấn, Làng Đá gặp Học trò đất sét bỏ làng.
- **Mở ra:** chạy trên cây. Kỳ thi Trung nhẫn, vòng viết [tập 24](https://naruto-official.com/en/anime/naruto1/list/01_248), câu hỏi cuối [tập 25](https://naruto-official.com/en/anime/naruto1/list/01_249).

### Kỳ thi Trung nhẫn

Mở lúc 12 giờ và 20 giờ mỗi ngày, chia hạng theo sức mạnh như đại hội của NRO. Thiếu người thì thí sinh máy vào thay và rất mạnh. Chưa thi hoặc thi trượt vẫn đi tiếp truyện: vào cùng khu rừng tìm thí sinh bị lạc, gặp cùng trùm, rồi giữ lối thoát khi làng bị đánh. Muốn lên Trung nhẫn thì phải qua kỳ thi, trượt thì thi lại ở lượt sau.

### P02 · Rừng tử thần · Naruto 27–52

- **Phim:** Mỗi tổ giữ một loại cuộn và phải giành loại còn lại [tập 27](https://naruto-official.com/en/anime/naruto1/list/01_251). Có kẻ giả dạng bạn mình [tập 28](https://naruto-official.com/en/anime/naruto1/list/01_252). Một kẻ quá mạnh đột nhập [tập 30](https://naruto-official.com/en/anime/naruto1/list/01_254). Mở trộm cuộn là phạm luật [tập 35](https://naruto-official.com/en/anime/naruto1/list/01_259).
- **Bạn làm:** Người đang thi đi qua năm chặng rừng, giữ cuộn của tổ và tìm cuộn còn thiếu. Người chưa thi hoặc đã trượt vào cùng khu rừng để tìm thí sinh lạc. Có lúc một đồng đội giả xuất hiện, phải hỏi ám hiệu đã đặt ở cửa rừng.
- **Quái:** Rết và hổ rừng, hổ đầu đàn, ba tổ làng khác.
- **Trùm:** **Xà Nhân.** Ba lần quật đuôi có báo trước. Không thể hạ ở chặng này. Cả hai đường đều phải cầm cự 90 giây và kéo bạn ra khỏi vùng độc trước khi bị nuốt.
- **Xong khi:** Sau khi thoát Xà Nhân, tổ đang thi tới tháp với đủ hai cuộn còn nguyên niêm phong. Người đi cứu đưa thí sinh lạc về an toàn, không phải nộp cuộn.
- **Mở ra:** Cả hai đường đều tới P03 và được học chạy trên nước. Chỉ thí sinh qua vòng rừng vào đấu loại. Cứu người không thay kết quả thi.

### P03 · Ngày làng bốc cháy · Naruto 53–80

- **Phim:** Người bị coi là kém cỏi thắng thiên tài [tập 62](https://naruto-official.com/en/anime/naruto1/list/01_286). Làng bị đánh giữa trận chung kết [tập 68](https://naruto-official.com/en/anime/naruto1/list/01_292). Tổ đuổi theo người mang quái thú [tập 69](https://naruto-official.com/en/anime/naruto1/list/01_293). Thủ lĩnh làng hy sinh [tập 80](https://naruto-official.com/en/anime/naruto1/list/01_304).
- **Bạn làm:** Người lọt vào vòng đấu lên sân. Những người khác giữ lối thoát dưới khán đài. Khi có báo động, trận đấu dừng. Hai đường nhập lại để đưa dân ra rồi đuổi vào rừng.
- **Quái:** Ninja xâm nhập, rắn triệu hồi, người chỉ huy toán đánh cửa bắc.
- **Trùm:** **Cậu bé cát và quái thú trong người.** Dạng một có lớp cát che. Đánh nhanh ba đòn liên tiếp hoặc làm ướt cát trước khi ra thuật. Dạng hai to bằng ngọn đồi, phải leo lên đánh thức cậu bé đang ngủ trên trán.
- **Xong khi:** Dân ra hết và cậu bé tỉnh lại. Thắng trận mà dân còn kẹt thì chưa xong. Kết bằng lễ tiễn thủ lĩnh làng.
- **Mở ra:** Kết quả thi lưu riêng để xét hạng. Cậu bé cát thành bạn ở P05 và P10.

### P04 · Thầy lang bỏ làng · Naruto 81–106

- **Phim:** Học một thuật khó qua nhiều bước [tập 87](https://naruto-official.com/en/anime/naruto1/list/01_311), tập trung vào một điểm [tập 88](https://naruto-official.com/en/anime/naruto1/list/01_312). Tìm người đứng đầu mới [tập 90](https://naruto-official.com/en/anime/naruto1/list/01_314). Nhận lời thách học thuật [tập 91](https://naruto-official.com/en/anime/naruto1/list/01_315). Ba cao thủ đấu nhau bằng thú triệu hồi [tập 96](https://naruto-official.com/en/anime/naruto1/list/01_320).
- **Bạn làm:** Đi qua ba thị trấn tìm nữ y sư. Tập **Cầu Xoáy** ba bước: làm nổ bóng nước, làm nổ bóng cao su, rồi giữ lực trong một quả bóng mà không làm vỡ.
- **Quái:** Cướp đường, tay chân sòng bạc, chủ sòng bạc.
- **Trùm:** **Y sư phản làng.** Hắn tự lành nếu đứng yên ba giây. Bám sát và dùng Cầu Xoáy vừa tập để ngắt hồi máu.
- **Xong khi:** Y sư đồng ý về làng và cứu người bị thương.
- **Mở ra:** Cầu Xoáy, thuật không thuộc hệ nào. Nhà thương của làng.

### P05 · Đuổi theo người bạn cũ · Naruto 107–135

- **Phim:** Người bạn nhận lời mời của kẻ địch và rời làng [tập 109](https://naruto-official.com/en/anime/naruto1/list/01_333). Tổ truy đuổi lập ra [tập 110](https://naruto-official.com/en/anime/naruto1/list/01_334). Từng người ở lại cản địch [tập 113](https://naruto-official.com/en/anime/naruto1/list/01_337). Hai người bạn đấu nhau [tập 133](https://naruto-official.com/en/anime/naruto1/list/01_357). Lời hứa không giữ được [tập 135](https://naruto-official.com/en/anime/naruto1/list/01_359).
- **Bạn làm:** Lãnh Phong rời làng trong đêm. Đi cùng tổ truy đuổi do bạn học dẫn. Ở mỗi trạm, chọn một bạn học ở lại giữ đường và đánh cùng bạn đó.
- **Quái:** Lính canh biên giới, bốn thuộc hạ mỗi trạm một người.
- **Trùm:** **Bốn thuộc hạ:** kẻ nhốt trong vòm đất hút chakra, tìm chỗ vách lành chậm nhất. Kẻ bắn cung, né khỏi điểm mù. Hai anh em chung thân, tách ra mới đánh. Người thổi sáo gọi ba hộ pháp, ngắt tiếng sáo. **Cuối cùng là Lãnh Phong** ở thác nước.
- **Xong khi:** Trận cuối kết thúc khi cả hai kiệt sức. Lãnh Phong vẫn đi. Các bạn bị thương được đưa về đủ.
- **Mở ra:** Lời hứa đưa bạn về, theo tới P34. Khoảng nghỉ tu luyện trước Shippuden.

## Shippuden · Mất mát và trưởng thành

### P10 · Cứu thủ lĩnh làng Cát · Shippuden 1–32

- **Phim:** Thủ lĩnh làng bạn bị bắt [SP 7](https://naruto-official.com/en/anime/naruto2/list/01_451). Người đuổi theo trúng độc lạ [SP 10](https://naruto-official.com/en/anime/naruto2/list/01_454). Kết giới năm lá bùa phải gỡ cùng lúc [SP 18](https://naruto-official.com/en/anime/naruto2/list/01_462). Trận với người múa rối [SP 21](https://naruto-official.com/en/anime/naruto2/list/01_465), [SP 26](https://naruto-official.com/en/anime/naruto2/list/01_470). Một người đổi mạng để cứu [SP 31](https://naruto-official.com/en/anime/naruto2/list/01_475).
- **Bạn làm:** Cậu bé cát năm xưa, nay là thủ lĩnh, bị bắt. Vượt sa mạc, tìm ba vị thuốc giải độc, gỡ kết giới cùng tổ rồi vào hang. Người nhận lệnh giữ làng thì chặn toán đánh úp ở cổng.
- **Quái:** Bọ cạp cát, rối gỗ, bản sao canh cửa hang.
- **Trùm:** **Người múa rối.** Ba lớp: rối bọ cạp có đuôi độc, rối sắt, cuối cùng mới lộ người thật điều khiển đàn rối. Lớp nào cũng phải cắt dây trước khi đánh. Trúng độc thì có ít thời gian để dùng thuốc giải.
- **Xong khi:** Đưa được thủ lĩnh về làng. Người giữ làng xong khi cổng còn đứng. Một trong hai việc đều mở P11.
- **Mở ra:** Thuốc giải độc, học ở y sư. Đường sang làng Cát.

### P11 · Người bạn trên cầu · Shippuden 33–53

- **Phim:** Tổ có người thay ca [SP 34](https://naruto-official.com/en/anime/naruto2/list/01_478). Cuộc hẹn trên cầu với tay trong [SP 39](https://naruto-official.com/en/anime/naruto2/list/01_483). Sức mạnh bên trong mất kiểm soát [SP 42](https://naruto-official.com/en/anime/naruto2/list/01_486). Người mới khai nhiệm vụ thật [SP 48](https://naruto-official.com/en/anime/naruto2/list/01_492). Gặp lại bạn cũ [SP 51](https://naruto-official.com/en/anime/naruto2/list/01_495), [SP 52](https://naruto-official.com/en/anime/naruto2/list/01_496).
- **Bạn làm:** Tới cầu gặp tay trong, theo dấu vào căn cứ dưới đất. Bạn học mới hay vẽ tranh giữ một bức bỏ dở, ghép lại để biết cậu theo phe nào.
- **Quái:** Rắn trắng, bẫy hành lang, lính gác căn cứ.
- **Trùm:** **Xà Nhân trở lại.** Lần này đủ sức đánh. Phải hạ hắn ba lần. Đốt lớp da cũ để chặn hồi phục, để dành thuật cho lúc hắn vừa lột xong.
- **Xong khi:** Gặp Lãnh Phong. Cậu mạnh hơn hẳn, chỉ một đòn là cả tổ ngã. Đưa mọi người về.
- **Mở ra:** Họa sĩ thành bạn đồng hành trong truyện. Lý do để luyện tiếp ở P12.

### P12 · Vệt trên giấy · Shippuden 54–71

- **Phim:** Bắt đầu luyện biến đổi tính chất chakra [SP 55](https://naruto-official.com/en/anime/naruto2/list/01_499), thử giấy rồi luyện với nhiều phân thân [SP 56](https://naruto-official.com/en/anime/naruto2/list/01_500).
- **Bạn làm:** Lấy lại tờ giấy đã thử ngày mới tốt nghiệp, nhìn vệt cháy, đứt, nhăn, vụn hay ướt của hệ mình đã chọn. Sau đó luyện ba bài: gọi được hệ, giữ được hệ, đưa hệ vào đòn đánh.
- **Quái:** Mộc nhân năm hệ ở bãi tập, con đầu đàn đổi hệ liên tục.
- **Thử thách:** **Bài kiểm tra của thầy.** Thầy dùng một hệ, người chơi tìm cách qua dù thuận hay nghịch hệ. Ngoài bản đồ chung có **Cựu vệ binh gọi xác** quanh bốn lăng mộ [SP 60](https://naruto-official.com/en/anime/naruto2/list/01_504).
- **Xong khi:** Thầy xác nhận ba bài. Hệ nào cũng qua được.
- **Mở ra:** Phi Tiêu Phân Bóng, ném một thành nhiều.

### P13 · Hai kẻ không chết · Shippuden 72–88

- **Phim:** Đối thủ nối thân mình với người bị nguyền [SP 78](https://naruto-official.com/en/anime/naruto2/list/01_522). Người thầy mất [SP 80](https://naruto-official.com/en/anime/naruto2/list/01_524). Học trò lo tang rồi bày kế [SP 82](https://naruto-official.com/en/anime/naruto2/list/01_526). Kẻ có nhiều trái tim [SP 84](https://naruto-official.com/en/anime/naruto2/list/01_528). Nhốt kẻ bất tử [SP 87](https://naruto-official.com/en/anime/naruto2/list/01_531). Thuật mới [SP 88](https://naruto-official.com/en/anime/naruto2/list/01_532).
- **Bạn làm:** Thầy của một tổ bạn mất. Dự lễ tang, đọc ghi chép thầy để lại, chọn chỗ đặt bẫy rồi tách hai kẻ địch ra hai nơi.
- **Quái:** Kẻ săn tiền thưởng, bóng mặt nạ bốn hệ.
- **Trùm:** **Kẻ bất tử dùng lời nguyền.** Bị hắn lấy máu thì đánh hắn cũng đau mình, phải kéo ra khỏi vòng vẽ rồi dụ xuống hố. **Kẻ nhiều tim:** hạ từng mặt nạ bằng hệ khắc, sau đó mới hạ được hắn.
- **Xong khi:** Một kẻ bị nhốt, một kẻ bị hạ. Báo tin cho gia đình người thầy.
- **Mở ra:** Ghép hệ với Cầu Xoáy. Thuật có giá, dùng nhiều sẽ đau tay. Đường học hệ thứ hai, khó bằng cả năm cửa Sharingan cộng lại.

### P15 · Làng Mưa · Shippuden 113–143

- **Phim:** Người thầy lẻn vào làng Mưa [SP 129](https://naruto-official.com/en/anime/naruto2/list/01_573). Đấu học trò cũ [SP 131](https://naruto-official.com/en/anime/naruto2/list/01_575), gặp sáu thân [SP 133](https://naruto-official.com/en/anime/naruto2/list/01_577). Trận của hai anh em [SP 136](https://naruto-official.com/en/anime/naruto2/list/01_580), [SP 138](https://naruto-official.com/en/anime/naruto2/list/01_582). Sự thật về người anh [SP 141](https://naruto-official.com/en/anime/naruto2/list/01_585).
- **Bạn làm:** Đi trinh sát cùng một bậc thầy mà ai cũng quý. Lẻn qua ống nước, hỏi chuyện dân, tìm nơi thủ lĩnh ở. Khi bị lộ, giữ đường cho mật tin được đưa ra.
- **Quái:** Lính mưa, cá sấu triệu hồi, ba thú triệu hồi to.
- **Trùm:** **Ba thân đầu của kẻ mắt vòng.** Ba thân nhìn chung mắt nên không đánh lén được. Dùng khói che cả ba cùng lúc. Trận này kết bằng rút lui.
- **Xong khi:** Mật tin về tới làng. Người thầy không về. Sau đó xem Lãnh Phong đấu anh mình và biết sự thật về người anh.
- **Mở ra:** Cuộn mật tin, cần cho P17. Lời mời lên núi luyện với thiên nhiên.

### P17 · Sáu thân một ý chí · Shippuden 152–175

- **Phim:** Giải mật tin [SP 154](https://naruto-official.com/en/anime/naruto2/list/01_598). Luyện đứng yên với thiên nhiên [SP 155](https://naruto-official.com/en/anime/naruto2/list/01_599). Làng bị đánh [SP 157](https://naruto-official.com/en/anime/naruto2/list/01_601) rồi thành bình địa [SP 163](https://naruto-official.com/en/anime/naruto2/list/01_607). Nói chuyện với kẻ chủ mưu [SP 172](https://naruto-official.com/en/anime/naruto2/list/01_616). Hắn trả lại mạng sống cho dân [SP 175](https://naruto-official.com/en/anime/naruto2/list/01_619).
- **Bạn làm:** Giải mật tin, lên núi tập đứng yên để hút khí trời. Tin dữ tới, quay về. Cứu dân ở ba khu rồi vào giữa làng.
- **Quái:** Rết khổng lồ, chó nhiều đầu, tê giác triệu hồi.
- **Trùm:** **Sáu thân.** Thân hút thuật chỉ đánh bằng tay. Hạ thân hồi sinh trước, rồi ngăn thân gọi thú. Thân máy có điểm hở sau lưng. Thân hồi sinh đứng xa, còn nó thì thân khác sống lại. Thân đọc hồn phải ngắt đòn. Thân đẩy có quãng nghỉ ngắn giữa hai lần đẩy.
- **Xong khi:** Hạ đủ sáu thân, đi gặp người điều khiển và nghe hết chuyện của hắn. Trận kết bằng lời nói, không phải đòn cuối.
- **Mở ra:** Dạng Hiền Nhân, đứng yên để nạp. Làng dựng lại dần theo truyện của mỗi người.

### P19 · Hội nghị năm làng · Shippuden 197–221

- **Phim:** Làng đổi người đứng đầu [SP 197](https://naruto-official.com/en/anime/naruto2/list/01_641). Năm thủ lĩnh họp [SP 199](https://naruto-official.com/en/anime/naruto2/list/01_643). Bạn cũ xông vào [SP 202](https://naruto-official.com/en/anime/naruto2/list/01_646), [SP 204](https://naruto-official.com/en/anime/naruto2/list/01_648). Kẻ đeo mặt nạ tuyên chiến [SP 205](https://naruto-official.com/en/anime/naruto2/list/01_649). Trận với thủ lĩnh ngầm [SP 209](https://naruto-official.com/en/anime/naruto2/list/01_653). Hai người bạn nhìn rõ số phận của nhau [SP 215](https://naruto-official.com/en/anime/naruto2/list/01_659).
- **Bạn làm:** Hộ tống đoàn của làng qua xứ tuyết. Giữ cửa phòng họp, đưa từng thủ lĩnh ra chỗ an toàn, rồi theo dấu tới cây cầu.
- **Quái:** Sói tuyết, bản sao trắng, kiếm sĩ bị điều khiển.
- **Cảnh lớn:** **Lãnh Phong trong giận dữ.** Có bộ giáp linh hồn lớn dần qua ba mức. Càng đánh mạnh cậu càng giận. Giữ khoảng cách, bảo vệ thủ lĩnh tới khi hết giờ.
- **Trùm ở bản đồ chung:** **Lão già một tay đầy mắt**, gục mười lần mới gục hẳn, và **Người cá mập** dâng cả hồ nước.
- **Xong khi:** Năm thủ lĩnh còn sống và liên minh ra đời. Hẹn Lãnh Phong một trận cuối.
- **Mở ra:** Băng Liên Minh. Được nhận nhiệm vụ ở cả năm làng.

## Shippuden · Đại chiến

Các trạm trong chiến tranh thuộc thế giới chung. Mỗi tổ xong việc của mình, không làm xong hộ người khác.

### P21 · Bóng của chính mình · Shippuden 243–275

- **Phim:** Mực khổng lồ chặn tàu [SP 243](https://naruto-official.com/en/anime/naruto2/list/01_687). Đối mặt sức mạnh trong mình [SP 245](https://naruto-official.com/en/anime/naruto2/list/01_689). Biết chuyện cha mẹ [SP 247](https://naruto-official.com/en/anime/naruto2/list/01_691). Liên quân chưa tin nhau [SP 261](https://naruto-official.com/en/anime/naruto2/list/01_705). Chiến tranh nổ ra [SP 262](https://naruto-official.com/en/anime/naruto2/list/01_706). Đấu lại người thầy đã mất [SP 274](https://naruto-official.com/en/anime/naruto2/list/01_718).
- **Bạn làm:** Ra đảo luyện tâm. Vào hang gặp cái bóng nói những điều mình giấu. Sau đó vào đội mở đường, làm quen lính làng khác và đánh trận đầu.
- **Quái:** Mực khổng lồ, bản sao trắng, ninja được gọi về từ cõi chết.
- **Trùm:** **Bóng của mình.** Dùng đúng chỉ số và thuật của người chơi. Thắng bằng cách ngừng đánh rồi nhận nó. **Cảnh người thầy ở P13.** Theo đường chung, ông được gọi về, vừa đánh vừa chỉ chỗ hở, xin học trò ngăn mình lại. Nếu đã cứu thầy, cần kể lại cùng bài học mà không xác nhận thầy đã chết.
- **Xong khi:** Bóng nhập lại làm một, kết thúc cảnh người thầy và mở được cứ điểm liên quân.
- **Mở ra:** Nội Lực, nguồn chakra dự phòng. Bản đồ chiến trường.

### P22 · Bảy thanh kiếm · Shippuden 276–289

- **Phim:** Tượng khổng lồ phá trận [SP 276](https://naruto-official.com/en/anime/naruto2/list/01_720). Bảy kiếm khách trở lại, đội phong ấn cần người thay [SP 284](https://naruto-official.com/en/anime/naruto2/list/01_728). Hai kiếm khách đi đôi [SP 288](https://naruto-official.com/en/anime/naruto2/list/01_732). Kiếm sét [SP 289](https://naruto-official.com/en/anime/naruto2/list/01_733).
- **Bạn làm:** Thay đội phong ấn đã kiệt sức. Đánh gục từng kiếm khách rồi giữ yên cho đồng đội phong ấn, vì đánh gục chưa đủ.
- **Quái:** Bản sao trắng, lính cõi chết, đội trưởng toán đánh úp.
- **Trùm:** **Năm trong bảy kiếm khách**, mỗi thanh một mẹo. Ba trận bắt buộc: búa rìu phá mọi tường chắn thì áp sát lúc hắn vừa ném. Kim khâu kéo dây thép thì chém đứt dây trước. Nanh sét thì rời chỗ nước. Bùa nổ và kiếm đôi là trận thêm. Hai thanh còn lại nằm ở Kiếm khách sương mù (P01) và Người cá mập (P19).
- **Xong khi:** Phong ấn ba kiếm khách và giữ tuyến rút quân.
- **Mở ra:** Bùa phong ấn. Chọn một kiểu kiếm để học lâu dài.

### P24 · Kẻ mang mặt bạn mình · Shippuden 296–320

- **Phim:** Trinh sát tìm ra kẻ giả dạng [SP 296](https://naruto-official.com/en/anime/naruto2/list/01_740). Trai khổng lồ tạo ảo ảnh [SP 300](https://naruto-official.com/en/anime/naruto2/list/01_744). Lớp giáp không gì xuyên nổi [SP 301](https://naruto-official.com/en/anime/naruto2/list/01_745). Kẻ địch bằng hơi nước [SP 302](https://naruto-official.com/en/anime/naruto2/list/01_746).
- **Bạn làm:** Trong trại có lính giả. So vết thương, ám hiệu và lời kể để tìm ra. Sau đó ra bờ biển giúp thủ lĩnh làng Cát.
- **Quái:** Bản sao trắng giả dạng lính, ảo ảnh, lính cõi chết.
- **Trùm:** **Thủ lĩnh sương cũ.** Con ngao khổng lồ tạo ảo ảnh. Trùm ảo không để lại dấu chân trên cát. Tìm và phá con ngao trước. Dạng hai là bóng hơi nước phồng to thì nổ, phồng nhỏ mới đánh được.
- **Xong khi:** Bắt đúng ba kẻ giả và phong ấn trùm. Chỉ lính trong truyện bị giả dạng, người chơi thật thì không.
- **Mở ra:** Cảm nhận, thấy chỗ địch ẩn trong tầm gần.

### P25 · Người gọi hồn · Shippuden 321–348

- **Phim:** Lính nghi ngờ nhau [SP 321](https://naruto-official.com/en/anime/naruto2/list/01_765). Kẻ mạnh nhất lịch sử được gọi về [SP 322](https://naruto-official.com/en/anime/naruto2/list/01_766), năm thủ lĩnh cùng đánh [SP 323](https://naruto-official.com/en/anime/naruto2/list/01_767). Hai anh em chặn người gọi hồn [SP 334](https://naruto-official.com/en/anime/naruto2/list/01_778). Vòng lặp khiến hắn nhìn lại mình [SP 337](https://naruto-official.com/en/anime/naruto2/list/01_781). Thuật được giải [SP 340](https://naruto-official.com/en/anime/naruto2/list/01_784).
- **Bạn làm:** Tìm hang của người gọi hồn. Lãnh Phong cũng tới, cùng một phe trong chốc lát. Trong lúc đó, năm thủ lĩnh cầm chân kẻ mạnh nhất.
- **Quái:** Lính cõi chết, rắn đá, bản sao của các trùm cũ.
- **Trùm:** **Người gọi hồn.** Hang chói và ồn khiến mục tiêu tự nhả, phải nhìn dấu bụi. Hắn lặp lại một chuỗi đòn. Đọc đúng chuỗi ba lần để khóa hắn trong vòng lặp.
- **Xong khi:** Hắn tự giải thuật, lính cõi chết tan. Kẻ mạnh nhất vẫn ở lại.
- **Mở ra:** Mở lại trận với trùm cũ để luyện. Mảnh mặt nạ dẫn sang P28.

### P27 · Cả liên quân một đòn · Shippuden 362–372

- **Phim:** Quái thú mười đuôi xuất hiện [SP 363](https://naruto-official.com/en/anime/naruto2/list/01_807). Nó bắn vào nơi rất xa [SP 364](https://naruto-official.com/en/anime/naruto2/list/01_808). Một người bạn ngã xuống khi che cho người khác [SP 365](https://naruto-official.com/en/anime/naruto2/list/01_809).
- **Bạn làm:** Cùng nhiều tổ khác giữ chiến tuyến. Chọn một việc: đánh, dựng tường đất, hoặc đưa người bị thương về sau.
- **Quái:** Mảnh thịt quái thú, con lớn đẻ con nhỏ.
- **Trùm:** **Quái thú khổng lồ, dạng một.** Thanh máu chung cho cả khu. Trước đòn lớn, đủ người cùng dựng tường ở năm chỗ sáng thì đỡ được. Trận này ở bản đồ chung. Phân biệt mục tiêu giữ tuyến của tổ với điều kiện hạ trùm của cả khu.
- **Xong khi:** Qua ba đợt đánh và cứu đủ người. Người ngã xuống được nhớ tên.
- **Mở ra:** Chakra chung, đứng gần đồng đội thì hồi nhanh hơn.

### P28 · Sau lớp mặt nạ · Shippuden 373–393

- **Phim:** Tổ cũ tái hợp [SP 373](https://naruto-official.com/en/anime/naruto2/list/01_817). Hai người bạn cũ đấu nhau [SP 375](https://naruto-official.com/en/anime/naruto2/list/01_819). Kẻ đeo mặt nạ thành vật chứa quái thú [SP 378](https://naruto-official.com/en/anime/naruto2/list/01_822). Hai bạn phối hợp đánh [SP 384](https://naruto-official.com/en/anime/naruto2/list/01_828). Người ta gọi tên thật của hắn [SP 385](https://naruto-official.com/en/anime/naruto2/list/01_829).
- **Bạn làm:** Lãnh Phong trở lại, đứng cùng phía. Đuổi theo kẻ đeo mặt nạ qua nơi trống rỗng của hắn, nhặt cả ba ký ức ngay tại P28 để biết hắn là ai. Không yêu cầu đã đọc sách P26.
- **Quái:** Phân thân gai gỗ, mảnh quái thú.
- **Trùm:** **Kẻ đeo mặt nạ.** Đòn xuyên qua người hắn. Hắn chỉ có thân thật lúc đang ra tay, nên phải đợi rồi phản đòn. Dạng hai phối hợp Đòn Đôi với Lãnh Phong theo dấu nhịp trong cảnh. Không yêu cầu đã mở thuật lâu dài trước khi xong P28.
- **Xong khi:** Gọi đúng tên thật từ ba ký ức. Hắn dừng tay.
- **Mở ra:** Đòn đôi với bạn trong truyện. Người chơi cùng tổ cũng dùng được với nhau.

### P30 · Trăng đỏ · Shippuden 414–431

- **Phim:** Người thầy thể thuật mở hết tám cổng [SP 418](https://naruto-official.com/en/anime/naruto2/list/01_862), [SP 420](https://naruto-official.com/en/anime/naruto2/list/01_864). Vị tổ của ninja trao sức mạnh [SP 421](https://naruto-official.com/en/anime/naruto2/list/01_865). Tổ nhớ lại bài học đầu tiên [SP 425](https://naruto-official.com/en/anime/naruto2/list/01_869). Cả thế giới vào mộng [SP 426](https://naruto-official.com/en/anime/naruto2/list/01_870).
- **Bạn làm:** Giữ chân kẻ mạnh nhất cho thầy thể thuật mở cổng. Khi trăng đỏ lên, dùng lại bài phối hợp đầu tiên của tổ để che cho nhau.
- **Quái:** Cầu đen bay quanh trùm, rễ cây quấn người.
- **Trùm:** **Kẻ mạnh nhất.** Hắn hút nhẫn thuật phóng tới. Dùng thể thuật để đánh trúng. Cầu đen xóa mọi thuật nó chạm vào. Cuối trận hắn không thua, mục tiêu là sống qua ánh trăng.
- **Xong khi:** Cả tổ ở trong vòng che khi trăng sáng nhất.
- **Mở ra:** Nhánh mộng ở Thư viện làng. Mở Cổng Cơ Thể thì ai luyện đủ bảy cấp thể thuật đều mở được, không chờ tới chặng này.

### P33 · Bà tổ của chakra · Shippuden 459–469

- **Phim:** Bà tổ hiện ra, đưa mọi người sang cõi khác [SP 459](https://naruto-official.com/en/anime/naruto2/list/01_903). Người con đánh mẹ [SP 462](https://naruto-official.com/en/anime/naruto2/list/01_906). Kẻ đứng sau mọi chuyện lộ mặt [SP 463](https://naruto-official.com/en/anime/naruto2/list/01_907). Hai anh em đời đầu [SP 465](https://naruto-official.com/en/anime/naruto2/list/01_909).
- **Bạn làm:** Bị ném qua các cõi lửa, băng, cát, nặng trĩu và a-xít. Mỗi cõi tìm chỗ đứng an toàn trước, rồi mới đánh.
- **Quái:** Bóng đen, thỏ tuyết, đá sống.
- **Trùm:** **Bà tổ, dạng một.** Cứ một lúc lại đổi cõi. Cõi nặng thì không nhảy được, cõi băng thì trượt. Tay bà báo trước cõi sắp tới.
- **Xong khi:** Tìm được cửa về và gọi được Lãnh Phong. Xem hay bỏ qua chuyện hai anh em đều đi tiếp.
- **Mở ra:** Bước qua cửa cõi. Dùng để về làng nhanh.

### P34 · Dấu tay làm hòa · Shippuden 470–479

- **Phim:** Đi tìm bạn ở cõi khác [SP 470](https://naruto-official.com/en/anime/naruto2/list/01_914). Cả tổ phong ấn bà tổ [SP 474](https://naruto-official.com/en/anime/naruto2/list/01_918). Hai người bạn đấu trận cuối ở thác [SP 475](https://naruto-official.com/en/anime/naruto2/list/01_919), [SP 476](https://naruto-official.com/en/anime/naruto2/list/01_920). Dấu tay làm hòa [SP 478](https://naruto-official.com/en/anime/naruto2/list/01_922). Được mọi người công nhận [SP 479](https://naruto-official.com/en/anime/naruto2/list/01_923).
- **Bạn làm:** Tìm Lãnh Phong, cùng phong ấn bà tổ. Xong việc, cậu hẹn ra đúng thác nước ở P05.
- **Quái:** Không có quái ở phần cuối. Chỉ còn hai người.
- **Trùm:** **Bà tổ, dạng hai:** hai người đánh hai phía cùng lúc để phong ấn. **Lãnh Phong, ba dạng:** đủ thuật, rồi hết chakra chỉ còn nắm đấm, rồi mỗi người một đòn chậm. Người chơi dùng lại đúng những gì học từ học viện.
- **Xong khi:** Chìa tay làm dấu hòa giải đã học ở bài đấu tập. Lãnh Phong nắm lại. Cả hai cùng về làng.
- **Mở ra:** Hết truyện chính. Mở phần sau chiến tranh. Hạng vẫn xét riêng.

## Nhiệm vụ phụ

Có thể bỏ qua, không giữ chìa khóa của truyện chính. Mở sau chặng chính gần nhất phía trước.

| Mã | Dải tập | Phim | Việc của người chơi | Trùm nhỏ hoặc mẹo |
|---|---|---|---|---|
| P06 | Naruto 136–160 | Dẫn học viên đi lấy cuộn trên núi [tập 158](https://naruto-official.com/en/anime/naruto1/list/01_382) | Dẫn ba học viên nhỏ qua bẫy và đưa về trường | Khỉ đầu đàn cướp cuộn, dụ bằng quả rừng |
| P07 | Naruto 161–186 | Kẻ giả dạng vào làng [tập 161](https://naruto-official.com/en/anime/naruto1/list/01_385) | Hỏi ba người gác, tìm hai chi tiết không khớp | Kẻ giả dạng đổi mặt khi khuất sau cột |
| P08 | Naruto 187–212 | Đoàn buôn bị tập kích [tập 187](https://naruto-official.com/en/anime/naruto1/list/01_411) | Đi trước dọn đường cho xe dược liệu | Ba tên cướp đi cùng nhau, giữ xe quan trọng hơn đuổi |
| P09 | Naruto 213–220 | Cứu viện [tập 216](https://naruto-official.com/en/anime/naruto1/list/01_440), rời làng tu luyện [tập 220](https://naruto-official.com/en/anime/naruto1/list/01_444) | Giúp làng Cát rồi chào mọi người trước khi đi xa | Thú giáp cát, lật bụng mới đánh được |
| P20 | Shippuden 222–242 | Tàu kẹt ở bến [SP 223](https://naruto-official.com/en/anime/naruto2/list/01_667) | Lặn gỡ lưới cho tàu ra khơi. Bỏ qua vẫn đi từ P19 tới P21 | Cua khổng lồ, đánh càng trước |
| P23 | Shippuden 290–295 | Đánh gần nơi dân trốn [SP 291](https://naruto-official.com/en/anime/naruto2/list/01_735) | Dụ địch ra xa hầm rồi đưa dân đi | Võ sĩ hút sức, không đứng gần lâu |

## Vĩ thú ngoài bản đồ chung

Cả khu cùng săn, ra bất ngờ như mọi trùm khác. Người đánh cú cuối được mang con vĩ thú đó ba ngày, trong lúc đó bị Akatsuki săn. Hai con dưới đây có chặng truyện riêng. Đủ chín con và cách hạ nằm trong `luat/thu.js`.

| Mã | Dải tập | Phim | Con và mẹo |
|---|---|---|---|
| P14 | Shippuden 89–112 | Quái thú ba đuôi trong hồ [SP 99](https://naruto-official.com/en/anime/naruto2/list/01_543) | **Tam Vĩ, rùa ba đuôi.** Lăn tròn thì né lên bậc cao, đánh lúc nó ngửa bụng. Sương gọi nỗi sợ, đứng gần bạn để tan sương |
| P16 | Shippuden 144–151 | Người mang quái thú sáu đuôi [SP 147](https://naruto-official.com/en/anime/naruto2/list/01_591) | **Lục Vĩ, sên bong bóng.** Phá bong bóng trước khi chạm đồng đội. Nếu đã bị nhốt thì cần bạn bên ngoài chọc vỡ. Đánh để cứu người bên trong |

## Thư viện làng

Sáu phần ký ức và mộng gom vào một nơi. Làm sau cùng. Vào bằng cách mở sách, thoát lúc nào cũng được. Không đổi hạng, đồ, thiên hướng hay truyện thật.

| Mã | Dải tập | Cuốn sách | Trò chơi ngắn |
|---|---|---|---|
| P18 | Shippuden 176–196 | Người thầy cũ thời trẻ [SP 177](https://naruto-official.com/en/anime/naruto2/list/01_621) | Ném bia ở cự ly ngày xưa |
| P26 | Shippuden 349–361 | Đội mặt nạ [SP 350](https://naruto-official.com/en/anime/naruto2/list/01_794) | Lẻn qua kho không để bị thấy |
| P29 | Shippuden 394–413 | Kỳ thi năm sau của bạn bè [SP 395](https://naruto-official.com/en/anime/naruto2/list/01_839) | Chơi vai ba bạn học, đổi người theo tình huống |
| P31 | Shippuden 432–450 | Nếu ngày ấy cậu ở lại [SP 432](https://naruto-official.com/en/anime/naruto2/list/01_876) | Đi lại đêm ở P05 với Lãnh Phong không rời làng |
| P32 | Shippuden 451–458 | Người anh của kẻ phản bội [SP 453](https://naruto-official.com/en/anime/naruto2/list/01_897) | Chơi vai người anh, hiểu vì sao ở P15 |
| P35 | Shippuden 480–483 | Tuổi nhỏ của các bạn [SP 481](https://naruto-official.com/en/anime/naruto2/list/01_925) | Bốn chuyện ngắn trong lớp học |

## Sau chiến tranh

Mở sau P34, chơi thứ tự nào cũng được.

| Mã | Dải tập | Phim | Việc của người chơi | Trùm nhỏ hoặc kết |
|---|---|---|---|---|
| P36 | Shippuden 484–488 | Điều tra vụ nổ lạ [SP 485](https://naruto-official.com/en/anime/naruto2/list/01_929) | Tìm vì sao người thường bỗng nổ tung sức mạnh | Kẻ bán thuốc cấm, cứu nạn nhân trước khi bắt |
| P37 | Shippuden 489–493 | Người mất tích, trạm kiểm soát [SP 490](https://naruto-official.com/en/anime/naruto2/list/01_934) | Vào làng không người, tìm dân bị giữ | Người dụ mộng, gọi tên từng người để họ tỉnh |
| P38 | Shippuden 494–500 | Ngày vui của làng [SP 494](https://naruto-official.com/en/anime/naruto2/list/01_938), người thầy cũ [SP 500](https://naruto-official.com/en/anime/naruto2/list/01_944) | Trực thay bạn dự cưới, rồi về trường đứng lớp | Dạy lớp mới bài hai ngọn đèn ở P01B. Lần này bạn là thầy |

## Đường ngắn nhất và các trường hợp cần thử

Thử theo từng mục tiêu dưới đây trước khi dựng toàn bộ cảnh. Giữ riêng ba kết quả là hoàn thành việc của tổ, thắng trận để lấy đồ và đỗ kỳ thi. Trùm hạ trên bản đồ chung vẫn theo [luật chia đồ](QUYET-DINH.md).

P01 → P02 → P03 → P04 → P05 → P10 → P11 → P12 → P13 → P15 → P17 → P19 → P21 → P22 → P24 → P25 → P27 → P28 → P30 → P33 → P34.

- **Chưa qua kỳ thi:** đi đường tìm thí sinh lạc, tới được P04.
- **Trùm chưa ra:** làm bước khác của chặng trước, không đứng chờ không.
- **P10 chia nhánh:** xong cứu viện hoặc giữ làng đều mở P11. Chơi lại nhánh kia không nhận thưởng truyện lần hai.
- **P27 vắng người:** sức trùm tính theo số người đánh, ít nhất như bốn người. Đây là cách tính máu và sát thương, không tự thay điều kiện 20 người đánh một đuôi trong 10 giây ở [luật quái](luat/quai.js). Thử với 1, 4, 19 và 20 người. Giữ điều kiện qua truyện là ba đợt và cứu đủ người, không tự thêm yêu cầu hạ cả mười đuôi.
- **Mất mạng ở P28:** vào lại đúng bước đang làm, thưởng chỉ nhận một lần.
- **Rời sách ở P31:** về đúng chỗ, đúng hạng, đúng đồ.
- **Trận phải thua ở P02, P11, P15, P30:** báo rõ mục tiêu là sống sót hoặc rút lui, tránh để người chơi tưởng mình chơi dở.

## Nguồn và giới hạn

- Phim: số tập dẫn thẳng tới trang chính thức. Ngày 24/12/2026 đã đọc tóm tắt của 215 tập liên quan, chưa xem tập phim. “SP” là Shippuden. Một số chi tiết trận đấu là hiểu biết chung về phim, chưa có trong tóm tắt.
- NRO: [danh sách nhiệm vụ](https://www.thegioididong.com/game-app/tong-hop-danh-sach-nhiem-vu-ngoc-rong-online-tu-a-z-moi-nhat-1354624), [bảng 26 nhiệm vụ](https://nickdaoquan.com/tin-tuc/tong-hop-26-nhiem-vu-ngoc-rong-online-nro-tu-a-z-02-11-2026) và [dữ liệu quái](https://github.com/duykhongphai/DataNro). Đều không phải nguồn chính thức, hai danh sách nhiệm vụ gần giống nhau. Chưa chơi thử. Đường đi qua trùm của NRO, dùng làm mẫu cho nhịp các chặng: Tàu Pảy Pảy → Bulon, Ukulele, Quỷ mập (đi cùng bang) → Akkuman, Tambourine, Drum → doanh trại Độc Nhãn → Kuku, Mập Đầu Đinh, Rambo, Tiểu đội sát thủ, Fide ba dạng → Android, King Kong → Xên ba dạng, Mabư. Trước trùm lớn luôn có thuộc hạ, và có trùm đổi nhiều dạng.
- Game Naruto khác cũng biến trận trong phim thành trùm nhiều đoạn. Theo [hướng dẫn Storm 3](https://www.trueachievements.com/game/Naruto-Shippuden-Ultimate-Ninja-Storm-3/walkthrough/3), sát thủ sương mù nhanh và mạnh hơn khi gần hết máu. Chỉ đọc qua kết quả tìm kiếm.
- Diễn biến bám sát phim. Tên, hình, lời thoại là của riêng Phong Vân. **Vẫn có rủi ro bản quyền** nếu phát hành. Cần người có chuyên môn xem trước.
