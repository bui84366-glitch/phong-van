# Nhật ký câu hỏi của Phong Vân

**Cập nhật 0.20 · 24/12/2026.** Đọc cùng [yêu cầu hiện hành](../YEU-CAU.md) và [kết quả đối chiếu](DOI-CHIEU.md). Số ở đây là số quyết định sản phẩm, độc lập với 24 bước làm việc và 32 vai trò.

**Mức độ đầy đủ.** Các mục trước 07 được phục dựng từ lịch sử Git, có mã để truy lại nội dung. Chưa có bản trò chuyện nguyên văn của các mốc ấy. Từ 07 có lời chủ dự án trong phiên này. Chỉ phần ghi “nguyên văn” là trích trực tiếp. Bản nháp, ví dụ, lựa chọn gợi ý và câu hỏi chưa trả lời không có giá trị phê duyệt.

## Trước 01 · Dự án, nền tảng và quy trình

- **Thế giới.** Hướng phòng riêng 2–4 người đã được rút. Mục tiêu là nhiều người thật trong thế giới chung. Quy mô tổ không phải quy mô thế giới. Nguồn `badb768`.
- **Nền tảng.** Ưu tiên điện thoại, máy tính hay cả hai? Phương án D áp dụng cho Android, iPhone, Windows và web. Thứ tự thử và phát hành chưa chốt. Không có nguyên văn các lựa chọn A–C trong kho. Xem đính chính `957d70e`.
- **Câu hỏi ban đầu.** Người chơi là ai và chơi cùng bao nhiêu người? Xem 07–08. Khởi đầu thế nào, điều gì tạo khác biệt? Xem 01–04. Những hoạt động chung nào bắt buộc cho bản đầu? Xem 05–06, 09–10, phạm vi đầy đủ còn mở. Ngân sách, thời gian và tư liệu? Đã có [kiểm kê](../HANDOFF.md), chưa chốt kinh phí hay lịch phát hành. Nguồn `badb768`.
- **Định hướng.** Từ `fb1015f` và `8a49e79`, bám logic phim trong cách học, hành động, quan hệ, hình ảnh, âm thanh và giao diện. Dùng NRO để nghiên cứu cách làm game online. Chỉ áp dụng phạm vi phim mới nhất bên dưới.

## 01 · Thiên hướng chakra

**Câu hỏi** — Xác định thuộc tính đầu tiên như thế nào? Bản đầu nêu chọn trực tiếp, nhận gợi ý khi thử giấy hoặc để kết quả thử quyết định. Đã xét việc gắn với gia tộc.

**Trả lời** — Chốt hướng khám phá thiên hướng. Chọn kín một lần khi tạo nhân vật trong năm hệ, thử giấy để biết, thử lại giữ kết quả. Có thể rèn thêm hệ.

**Trạng thái** — Đã duyệt luật game. Ghi nhầm “01D” tại `ff1c98a` đã bị đính chính. Không dùng gia tộc để quyết định hệ. Sau chỉ đạo bám phim, đặt thử giấy trong lúc rèn biến đổi tính chất về sau. Chưa chốt nhiệm vụ cụ thể hay mức lợi thế.

**Căn cứ** — `c21b66d`, `957d70e`, `fb1015f`. Shippuden 55–56 cho thấy tập luyện và phát hiện hệ. Ngẫu nhiên là thiết kế game.

## 02 · Làng và gia tộc

**Câu hỏi** — Người chơi chọn xuất thân ra sao? A chọn làng rồi gia tộc, B chọn gia tộc có làng sẵn, C chọn làng rồi bốc gia tộc.

**Trả lời** — 2A. Chọn làng trước rồi chọn gia tộc trong làng.

**Trạng thái** — Đã duyệt. Chưa chốt danh sách làng hoặc gia tộc có thể chơi.

**Căn cứ** — `ff1c98a` nêu lựa chọn, `fa38fd4` ghi 2A. Shippuden 368–369 cho thấy quan hệ giữa tộc và làng. Thứ tự màn hình là quyết định game.

## 03 · Gia tộc ảnh hưởng đến nhân vật ra sao?

**Câu hỏi** — A khác biệt về thân thế và thể hiện, B mỗi tộc một bí thuật, C mỗi tộc phát triển theo truyền thống riêng.

**Trả lời** — 3C. Phân biệt huyết kế, bí thuật được truyền dạy và kỹ năng rèn luyện.

**Trạng thái** — Duyệt nguyên tắc. Từng năng lực và điều kiện sử dụng còn mở.

**Căn cứ** — `fa38fd4`, `c4ab71f`. Naruto 46–47 và 130. Xem [gia tộc](LANG-VA-GIA-TOC.md).

## 04 · Điểm bắt đầu

**Câu hỏi** — Có bắt đầu ở học viện của làng đã chọn, rèn kỹ năng, thi tốt nghiệp rồi nhận băng trán và trở thành Hạ nhẫn?

**Trả lời** — Đã chọn hành trình học viện. Xem chi tiết các kỹ năng trong [yêu cầu](../YEU-CAU.md).

**Trạng thái** — Đã duyệt hành trình. Nội dung đề thi và cách chấm chưa chốt. Không coi kỳ thi Trung nhẫn là tốt nghiệp học viện.

**Căn cứ** — `c4ab71f`, `28ca08b`. Naruto 1–5 và Shippuden 452–453.

## 05 · Tổ sau tốt nghiệp

**Câu hỏi** — Tổ gồm ba Hạ nhẫn và một thầy. A chỉ dùng người thật cho ba vị trí, B ưu tiên người thật và bù AI khi thiếu trong cốt truyện.

**Trả lời** — 5B. Với một, hai hoặc ba người thật, có thể bù tương ứng hai, một hoặc không Hạ nhẫn AI trong nhiệm vụ cốt truyện. Thầy do game điều khiển, là vị trí riêng.

**Trạng thái** — Đã duyệt. Chưa cho phép tự bù AI trong lớp học, thi đấu hoặc hoạt động khác.

**Căn cứ** — `28ca08b`, `4b9ff83`. Shippuden 453 minh họa cơ cấu tổ. Cách bù người là luật game.

## 06 · Nhiệm vụ khác làng

**Câu hỏi** — A chỉ cùng làng, B tự do sau tốt nghiệp, C theo từng loại nhiệm vụ.

**Trả lời** — Theo phim, hợp tác tùy bối cảnh. Hồ sơ quy về hướng 6C. Nội bộ cùng làng, liên làng xét danh sách tham gia.

**Trạng thái** — Duyệt hướng. Chưa duyệt tên hay nội dung từng nhiệm vụ. Không đổi thế giới chung.

**Căn cứ** — `4b9ff83`, `e195efa`. Naruto 125 và Shippuden 9, 12.

## 07 · Số người chơi đồng thời

**Câu hỏi** — Nguyên văn “Câu 07 trong hồ sơ Phong Vân. Đợt thử online đầu tiên bạn muốn có bao nhiêu người chơi cùng lúc trên toàn thế giới game, tính gộp tất cả các làng?” Lựa chọn 10–50 người, 100–300 người, 500–1.000 người hoặc hơn 1.000 người.

**Trả lời** — Nguyên văn “Hơn 1.000 người”.

**Trạng thái** — Đã chốt mục tiêu. Chưa đo tải. Không tính bạn AI hay người xếp hàng ngoài thế giới. Người tự luyện trong sân vẫn đang chơi. Chưa chốt số người cùng màn hình.

**Căn cứ** — Chủ dự án và `31e3407`. Đây là yêu cầu vận hành.

## 08 · Đối tượng thử mở

**Câu hỏi** — Nguyên văn “Câu 08. Bạn muốn mời ai vào đợt thử online đầu tiên? Nhóm đăng ký trước giúp kiểm soát lượng người vào cùng lúc. Mở tự do giúp nhiều người tham gia hơn nhưng khó dự đoán tải.” Các lựa chọn là người đăng ký trước được mời theo đợt, thành viên cộng đồng hoặc nhóm quen biết và mở tự do cho tất cả mọi người.

**Trả lời** — Nguyên văn “Mở tự do cho tất cả mọi người”.

**Trạng thái** — Đã chốt đối tượng. Chưa cấp phép mở máy chủ, phát hành hay công khai kho.

**Căn cứ** — Chủ dự án và `31e3407`. Mở tự do chưa xác định cách đăng nhập hoặc cách xử lý quá tải.

## 09 · Thời điểm phối hợp

**Câu hỏi** — Bản cũ “Bạn muốn ưu tiên trải nghiệm nào khi xây dựng bản thử?” A gặp nhau, di chuyển và tập ở học viện. B ba người phối hợp chiến đấu, hoàn thành nhiệm vụ và nhận thưởng. C trải qua học viện rồi lập tổ. AI từng đề xuất C, chủ dự án yêu cầu xem lại tính hợp lý của câu hỏi.

**Bản hỏi lại ngày 23/12/2026** — “Câu 09 đã sửa. Trong đợt thử mở, bạn muốn người chơi bắt đầu phối hợp với nhau từ lúc nào? Tổ ba Hạ nhẫn vẫn chỉ lập sau tốt nghiệp.” Lựa chọn A ngay tại học viện, có thể cùng luyện tập hoặc tự tập nếu chưa có bạn. B sau tốt nghiệp, ở học viện mọi người cùng sân nhưng mỗi người tự tập. Lựa chọn còn lại là chưa chốt, cần điều chỉnh thêm.

**Trả lời** — Nguyên văn “Làm giống phim”. Không có câu trả lời chọn chữ A, B hoặc C.

**Trạng thái** — Xác nhận hướng. Có bài cá nhân và có thể phối hợp theo bài tập ở học viện. Tổ Hạ nhẫn chính thức chỉ hình thành sau tốt nghiệp. Không suy ra tự động ghép người, bắt buộc chờ, quyền tự tập lúc chờ hay bài cướp cờ từ riêng câu 09. Quyền tự tập khi chờ được chốt riêng ở câu 10.

**Căn cứ** — `31e3407` và `43fa56a` lưu diễn tiến. Mốc 0.15 thay nguồn cũ bằng Naruto 26, 158 và Shippuden 452–453. [Đối chiếu cụ thể](LUONG-CHOI.md).

## 10 · Khi chưa có bạn cùng tập

**Câu hỏi** — Đã trình “Mình đề xuất học viên có thể tự luyện trong lúc chờ ghép bạn. Khi đủ người, thầy bắt đầu bài tập phối hợp. Bài tập cá nhân và bài tập chung được tính kết quả riêng.” Lý do đưa ra là tránh phải đứng chờ và giữ tinh thần đồng đội. Câu hỏi nguyên văn “Bạn đồng ý phương án này không?”

Đề xuất trên tạm dừng trong đợt rà hồ sơ. Ngày 24/12/2026, sau khi xác minh c2607c8, đã tách quyền tự luyện ra khỏi cách chấm bài. Hỏi nguyên văn “Câu 10. Khi chưa có bạn cùng tập ở học viện, bạn có muốn cho học viên tự luyện trong lúc chờ không? Câu này chỉ quyết định quyền tự luyện, chưa chốt điểm thưởng hay cách ghép bạn.”

- Cho tự luyện trong lúc chờ
- Chờ đủ bạn mới tập tiếp

**Trả lời** — Nguyên văn “Cho tự luyện trong lúc chờ”.

**Trạng thái** — Đã duyệt ngày 24/12/2026. Chỉ duyệt quyền tự luyện khi chờ. Chưa chọn cách ghép, chuyển bài, tính điểm, tính hoàn thành hoặc phần thưởng. Không áp dụng 5B cho học viện. Cập nhật [hồ sơ](../YEU-CAU.md), [luồng chơi](LUONG-CHOI.md) và [đối chiếu](DOI-CHIEU.md).

**Căn cứ** — `43fa56a`. Naruto 158 minh họa một nhóm đã có người. [Shippuden 480](https://naruto-official.com/en/anime/naruto2/list/01_924) có cảnh tự luyện. Chưa có căn cứ phim cho hàng đợi online.

## Chỉ đạo trước khi nhận bốn ảnh · 24/12/2026

Lượt sau 0b726cf, chủ dự án yêu cầu “Đọc lain tất cả yêu cầu trong đoạn chat này xem phần nào thiếu làm tiếp”. Đã lưu ở cuối [trao đổi](nguon-0.16/TRO-CHUYEN.md). Giữ nguyên phạm vi chỉ bổ sung hồ sơ và kiểm tra, không mở câu hỏi sản phẩm.

[Các tin của chủ dự án](nguon-0.16/TRO-CHUYEN.md) yêu cầu rà lại GitHub, giữ nguồn, dọn tài liệu và lưu đến đâu đẩy đến đó. Đính chính mới nhất giới hạn đợt này ở hồ sơ và GitHub. Chưa làm game hoặc phỏng vấn.

## Chỉ đạo áp dụng từ mốc 0.15

**Nguyên văn yêu cầu ngày 23/12/2026**

> Kiểm tra tất cả phần trước đã giống phim chưa và sau này lưu đầy đủ tránh bị thiếu tất cả các câu hỏi và phần sau đều làm giống phim nghiên cứu tất cả phần phim và game nro ghi cái này bàn giao al khác bà bạn đã kết nối 32 công cụ chưa và k nghiên cuuws phim boruto

**Kết quả kiểm tra** — [32/32 tệp kỹ năng](BO-KY-NANG.md) khớp số và tên. [Trạng thái dịch vụ](KET-NOI.md) là mục khác, cần kiểm lại theo phiên.

**Cách áp dụng** — Chủ dự án yêu cầu rà lại mọi phần đã làm, lưu đầy đủ cho AI sau, bám phim cả khi đặt câu hỏi, nghiên cứu NRO và loại Boruto. Áp dụng cho cả phim truyền hình, phim điện ảnh, ngoại truyện, nhân vật, hình ảnh và âm thanh. Không dùng nguồn đã loại để điền chỗ thiếu. Chỉ giữ mốc cũ trong lịch sử để truy nguyên. Xem [quy trình bàn giao](../AGENTS.md).

**Khi thêm câu** — Nối mục số kế tiếp. Lưu ngày, nguyên văn câu hỏi và mọi lựa chọn, phản hồi nguyên văn nếu có, trạng thái, căn cứ kèm URL hoặc mã phiên bản, phần suy luận cho game, giới hạn và tệp bị tác động. Với đính chính, ghi thêm diễn tiến dưới mã cũ và cập nhật kết luận hiện hành. Khi chưa có phản hồi, ghi “Chưa có” và “Chờ”. Không ghi thông tin xác thực hoặc dữ liệu cá nhân không cần cho quyết định.

## Tiếp nhận sau 0.18 · 24/12/2026

“Kiểmtra gihub đọc lại và áp dụng tiếp tục làm”. Xem [lịch sử còn truy cập được](../ban-giao/CHAT-2026-12-23.md) và [đề bài](nguon-0.16/TRO-CHUYEN.md). Tiếp tục phân tích sau khi đã đồng bộ. Chỉ đạo này không trả lời câu 10.

**Sau câu 10** — “Từ cầu 1 đến giờ phần nào chưa làm giống phim naruto thì sửa để làm giống”. Đã [rà lại và điều chỉnh 01–10](DOI-CHIEU.md) ở 0.20. Phân biệt tốt nghiệp với bài kiểm tra phối hợp, phân công cứu viện với quyền vào làng, tự luyện với bài nhóm. Không sửa lời đáp gốc. Xem [hành trình hiện hành](LUONG-CHOI.md).

## 11 · Chuyển từ tự luyện sang bài chung

**Câu hỏi** — “Khi bạn cùng tập đến giữa lượt tự luyện, học viên có được tập xong lượt rồi mới vào bài chung không?”

- Cho tập xong lượt rồi chuyển. Đề xuất này giúp tránh ngắt động tác, nhưng người đến sau có thể cần đợi.
- Chuyển ngay khi thầy gọi. Cả nhóm bắt đầu sớm hơn, nhưng có thể gián đoạn lượt đang tập.

**Trả lời** — Chưa có.

**Trạng thái** — Chờ chủ dự án. Đưa ra cùng báo cáo 0.20 sau khi kiểm tra GitHub. Chỉ xác định thời điểm chuyển bài. Chưa quyết định cách ghép, thời gian chờ tối đa, tự động nhận lời, chấm điểm hoặc thưởng.

**Căn cứ** — [Naruto 158](https://naruto-official.com/anime/naruto1/list/01_382) có bài thực địa được tổ chức theo nhóm. [Shippuden 480](https://naruto-official.com/en/anime/naruto2/list/01_924) có tự luyện. Hai tập không xác định cách chuyển giữa hai hoạt động trực tuyến. Xem [tình huống A đang tập, B vừa đến](LUONG-CHOI.md). Sau khi có phản hồi, cập nhật nhật ký, yêu cầu, luồng chơi và bàn giao.
