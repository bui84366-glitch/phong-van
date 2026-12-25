# Phong Vân · Kiểm tra những gì đã chốt và những gì thực sự chạy

**Rà lại 0.20 · 24/12/2026.** [Kết quả kiểm tra nguồn](../input/README.md). Hồ sơ đúng hướng học viện, trưởng thành và hợp tác. Bản web cũ cho chọn hệ, nhận băng trán ngay và tăng hạng theo tiến độ truyện. Ba hành vi này chưa thể dùng để nghiệm thu bản online.

## Phạm vi nguồn

- **Cốt lõi** là [Naruto và Naruto Shippuden](NGHIEN-CUU-TV.md). Tra [38 phần truyện](arcs.json) hoặc [720 tập](tap-phim.json). Số tập bên dưới tính từ 1 cho từng loạt. Trang chính thức cộng thêm 220 cho Shippuden.
- **Bổ trợ** có [10 phim điện ảnh, phim ngắn và ngoại truyện](PHIM-VA-NGOAI-TRUYEN.md). Tách rõ thế giới giả định, ngoại truyện hoạt hình, nội dung quảng bá và mạch chính. Loại Boruto theo chỉ đạo mới, kể cả bản điện ảnh và các dẫn chứng cũ.
- **Chuyển thành game** dùng [nghiên cứu Ngọc Rồng Online](NRO.md). NRO có ích khi xét người chơi nhận nhiệm vụ, luyện kỹ năng, đọc bản đồ và tham gia hoạt động chung. Luật thế giới ninja lấy theo hai loạt đã chọn.
- **Cách kiểm** là đối chiếu tóm tắt, giới thiệu phát hành, hình mẫu và mã bản cũ. Chưa xem trọn mọi tập, chưa đo độ giống từng khung hình hay xác minh quyền chuyển thể. Đọc [nhật ký](NHAT-KY-CAU-HOI.md) để phân biệt lời chủ dự án với đề xuất.

## Kết luận theo từng quyết định

**Trình tự đã sửa** · Nhập học → rèn cá nhân và phối hợp trong lớp → dự thi → được công nhận tốt nghiệp, nhận băng trán và trở thành Hạ nhẫn → xếp tổ → thầy kiểm tra phối hợp → nhận việc phù hợp. Học biến đổi tính chất và thử giấy ở giai đoạn rèn luyện về sau. Thi Trung nhẫn là một mốc riêng.

[Hồ sơ yêu cầu](YEU-CAU.md) và [11 tình huống kiểm tra](LUONG-CHOI.md) đã áp dụng các điều chỉnh sau. Giữ [nguyên văn và nguồn gốc các quyết định](NHAT-KY-CAU-HOI.md). Mỗi dòng ghi rõ giới hạn của dẫn chứng.

| Câu | Chi tiết có thể kiểm lại | Cách xử lý trong thiết kế |
|---|---|---|
| 01 · Chakra | [Shippuden 55](https://naruto-official.com/en/anime/naruto2/list/01_499) và [56](https://naruto-official.com/en/anime/naruto2/list/01_500) cho thấy việc phát hiện hệ Phong khi luyện với thầy. [Nguồn bổ trợ](NGHIEN-CUU-TV.md) mô tả đủ năm phản ứng. | Đưa việc thử giấy vào lúc học biến đổi tính chất về sau. Giấy bộc lộ điều đã có. Cơ chế rút kín một lần, lưu kết quả và độ dễ học là luật game. Không đổi hệ khi đổi chiêu. |
| 02 · Xuất thân | [Shippuden 368](https://naruto-official.com/en/anime/naruto2/list/01_812) và [369](https://naruto-official.com/en/anime/naruto2/list/01_813) có hai tộc liên minh và lập làng. | Giữ giao diện chọn làng rồi gia tộc để khai báo xuất thân. Nhân vật đã thuộc một dòng họ khi nhập học. Làng không quyết định hệ. |
| 03 · Năng lực | [Naruto 46](https://naruto-official.com/en/anime/naruto1/list/01_270), [47](https://naruto-official.com/en/anime/naruto1/list/01_271), [48](https://naruto-official.com/en/anime/naruto1/list/01_272), [130](https://naruto-official.com/en/anime/naruto1/list/01_354) và [Shippuden 278](https://naruto-official.com/en/anime/naruto2/list/01_722) phân biệt dòng họ, rèn luyện và giới hạn khi dùng quá sức. | Tách huyết kế, bí thuật truyền dạy và chuyên môn rèn thành. Thuật do người thân dạy chưa chứng minh tính độc quyền. Học hai hệ không tự mở huyết kế kết hợp. [Ví dụ đối chiếu](LANG-VA-GIA-TOC.md). |
| 04 · Tốt nghiệp | [Naruto 1](https://naruto-official.com/anime/naruto1/list/01_225) có lần thi trượt. [Chuyên đề Iruka theo chương 1](https://naruto-official.com/en/news/01_1788) xác nhận việc công nhận tốt nghiệp và trao băng. [Tập 2](https://naruto-official.com/anime/naruto1/list/01_226) đã tốt nghiệp. [Tập 24](https://naruto-official.com/en/anime/naruto1/list/01_248) là thi Trung nhẫn. | Chỉ trao băng khi được công nhận tốt nghiệp. Không coi ngoại lệ là cách đỗ chung. Tách phân thân cơ bản và ảnh phân thân. Không tự thăng cấp theo số nhiệm vụ. |
| 05 · Tổ đầu tiên | [Naruto 3](https://naruto-official.com/anime/naruto1/list/01_227), [4](https://naruto-official.com/anime/naruto1/list/01_228), [5](https://naruto-official.com/en/anime/naruto1/list/01_229), [6](https://naruto-official.com/en/anime/naruto1/list/01_230) và [Shippuden 453](https://naruto-official.com/en/anime/naruto2/list/01_897). [Naruto 110](https://naruto-official.com/en/anime/naruto1/list/01_334) có đội được triệu tập riêng do Trung nhẫn dẫn. | Tổ tiêu chuẩn có ba Hạ nhẫn và một thầy. Tách việc thầy đánh giá phối hợp khỏi tốt nghiệp, trước khi tổ nhận việc nhỏ. Tránh áp một tỷ lệ đỗ hoặc đội hình cho mọi trường hợp. Giữ 5B bù chỗ bằng AI riêng cho nhiệm vụ truyện. |
| 06 · Liên làng | [Naruto 125](https://naruto-official.com/en/anime/naruto1/list/01_349), [216](https://naruto-official.com/en/anime/naruto1/list/01_440), [Shippuden 9](https://naruto-official.com/en/anime/naruto2/list/01_453) và [12](https://naruto-official.com/en/anime/naruto2/list/01_456). Có yêu cầu cứu viện, người được cử đi và người phải ở lại giữ làng. | Bổ sung phân công nhiệm vụ khi xét người tham gia. Có mặt tại cùng địa điểm, thuộc làng đồng minh hoặc còn chỗ đều chưa đủ. Hợp tác không tự thay đổi quê quán. |
| 07 · Quy mô | [Chủ dự án](NHAT-KY-CAU-HOI.md), `31e3407`. Phim không quy định sức chứa máy chủ. | Giữ hơn 1.000 người thật trong toàn thế giới. Học viên đang tự luyện vẫn đang chơi. Người ngoài cổng đăng nhập, AI và phiên cũ không được cộng. Chưa thử tải. |
| 08 · Thử mở | [Chủ dự án](NHAT-KY-CAU-HOI.md), `31e3407`. Đây là cách tổ chức thử. | Giữ mở tự do. Không tự cấp bậc, quyền tham gia nhiệm vụ hoặc quyền phát hành. |
| 08-khu và 09-nhiệm-vụ | [Phản hồi bổ sung](NHAT-KY-CAU-HOI.md) và [kiểm phim](KIEM-CHUNG-PHIM.md) | Khi đông, mục tiêu 30–50 người mỗi khu, chuyển cùng bạn. Không dùng đề xuất người đưa thư. |
| 09 · Học nhóm | [Naruto 26](https://naruto-official.com/en/anime/naruto1/list/01_250) có nhóm làm báo. [158 bản Nhật](https://naruto-official.com/anime/naruto1/list/01_382) ghi người tốt nghiệp dẫn nhóm học viên qua bài tập do giáo viên chuẩn bị. | Cho phối hợp trước khi tốt nghiệp. Tách người giao bài và người dẫn nhóm. Hoàn thành bài chung vẫn là học viên. Không suy ra đây là tổ Hạ nhẫn cố định. |
| 10 · Chờ bạn | [Shippuden 480](https://naruto-official.com/en/anime/naruto2/list/01_924) mô tả tự luyện một mình trong rừng. [Lời đáp của chủ dự án](../input/CHAT-2026-12-23.md) xác nhận cách vận dụng. | Cho phép tự luyện trong khi chờ bạn. Phim không mô tả hàng đợi trực tuyến. Chưa chốt cách ghi điểm hoặc phần thưởng. Không dùng 5B cho lớp. |
| 11 · Chuyển bài | [Nguồn phim và game](NGUON-WEB.md) cho thấy tự luyện và làm việc nhóm. [Lựa chọn của chủ dự án](NHAT-KY-CAU-HOI.md) quyết định lúc chuyển. | Vào bài chung ngay khi thầy gọi. Không chờ hết lượt, cũng không ngắt chỉ vì bạn tới sân. |

**Những điều vẫn cần duyệt.** Chưa ấn định đề thi, cách thầy kiểm tra tổ, nhiệm vụ đầu tiên hoặc cách xử lý khi bạn đến giữa bài. Các ví dụ trong phim dùng để kiểm trình tự và vai trò. Không chuyển nguyên cảnh, nhân vật hay tài sản của phim hoặc NRO vào game.

## Đối chiếu mã và nội dung cũ

Kiểm theo [dữ liệu](../ban-thu/data.js), [luật](../ban-thu/game.js), [giao diện](../ban-thu/ui.js) và [vòng cập nhật](../ban-thu/tick.js) tại `45ad900`. Giữ bản chơi đơn làm đối chứng. Không chuyển các khác biệt thành yêu cầu sản phẩm.

| Phần cũ | Đã thấy trong bản chơi đơn | Điều phải kiểm trước khi dùng lại |
|---|---|---|
| Tạo nhân vật và kỹ năng | `newSave` tạo Kaito có sẵn. Màn `choose` cho chọn hệ. Màn `affinity` cho đổi. `strength` và `cdTime` tăng sức đánh và giảm hồi chiêu theo hệ. | Chọn làng và tộc, lưu thiên hướng kín. Lợi thế học thuật chưa đồng nghĩa tăng sát thương 20% hay giảm hồi chiêu 20%. Giữ các con số cũ ngoài yêu cầu mới. |
| Nhiệm vụ 1–2 | Nhận băng trán trước khi đánh mộc nhân. | Tách bài luyện, đề thi, kết quả đỗ và trao băng trán. Không dùng dải vải đỏ trang trí làm bằng chứng đã tốt nghiệp. |
| Nhiệm vụ 3–4 | Tuần tra và tìm mảnh chuông. Kết thúc nhiệm vụ 4 thì `p.stage = 4`, hàm `rank()` vẫn trả Hạ nhẫn. | Naruto [6](https://naruto-official.com/en/anime/naruto1/list/01_230) cho thấy có nhiệm vụ nhỏ trước hộ tống. Giữ nguyên tắc tăng trách nhiệm, tách việc làm nhiệm vụ khỏi xét thăng hạng. |
| Nhiệm vụ 5–6 | Thi bằng ba lượt đánh rồi bảo vệ khán đài. Sau nhiệm vụ 5, `p.stage = 5` mới chuyển thành Trung nhẫn. | Naruto [23](https://naruto-official.com/en/anime/naruto1/list/01_247) và [37](https://naruto-official.com/en/anime/naruto1/list/01_261) có nhiều vòng và phối hợp. Tập [107](https://naruto-official.com/en/anime/naruto1/list/01_331) xác nhận việc thăng hạng, [110](https://naruto-official.com/en/anime/naruto1/list/01_334) cho thấy trách nhiệm dẫn đội. Không quy ba trận thắng thành điều kiện thăng hạng. |
| Nhiệm vụ 7–10 | Tìm dấu vết, giao ước, năm trấn, phá ấn. Bạn đồng hành và thú chạy cục bộ. | Đây là truyện riêng. Không coi thú hồi máu là quy tắc về linh thú, hoặc nhiều nhân vật cùng hình là nhiều người thật. Thử online phải kiểm cả phân công và kết quả sau khi nối lại. |
| Nhiệm vụ 11–12 và ngoại truyện 11 | Các mục này vẫn tồn tại trong bản lưu cũ. | Không dùng Boruto làm nguồn. Giữ nguyên ba nhiệm vụ cũ, chờ duyệt riêng việc dùng lại ý tưởng. [Xem nội dung và lý do](YEU-CAU.md#6-ba-nhiệm-vụ-cũ-còn-ở-đâu). Mười ngoại truyện còn lại có [bảng đối chiếu riêng](PHIM-VA-NGOAI-TRUYEN.md). |
| Năm khu và hình ảnh | Làng, rừng, đấu trường, thác và thành có trong bản cũ. [Bốn hình dựng lại](anh-dung-lai/README.md) là tài liệu tham chiếu. | Chưa có căn cứ định danh năm khu này là năm làng chính. Kiểm trang phục theo cấp bậc, dấu hiệu từng làng, động tác và điểm đặt chân. Hình chibi do chủ dự án chọn là hướng thể hiện. |
| Âm thanh, lời thoại, chuyển động | [Âm thanh](../ban-thu/audio.js) tạo bằng mã, nhân vật có tư thế và hiệu ứng trong [world.js](../ban-thu/world.js). | Có tín hiệu âm thanh chưa chứng minh đúng bối cảnh phim. Cần căn cứ từng vai, cách xưng hô, nhịp kết ấn và phản ứng khi trúng đòn trước khi duyệt. Chưa thẩm định trực tiếp các cảnh hay bản thu. |
| Giao diện, vật phẩm, thế giới chung | Bản cũ có vàng, ngọc, cửa hàng, túi, nhiệm vụ, nút tự đánh và lưu trong trình duyệt. | Nghiên cứu NRO giúp bố trí thông tin. Chưa chốt tiền tệ, kinh tế, tự đánh, PvP, đăng nhập, máy chủ, công nghệ hoặc thứ tự bốn nền tảng. |

## Mỗi câu hỏi tiếp theo

1. Kiểm nhật ký rồi xác định việc thật sự chưa quyết. Tra ít nhất một nguồn phù hợp cho chi tiết lấy từ phim, ghi số tập và cảnh hoặc nội dung tóm tắt đã đọc. Nếu các nguồn không thống nhất, ghi rõ giới hạn.
2. Trình bày ngắn tình huống trong phim, trải nghiệm đề xuất trong game, lợi ích và đánh đổi. Chỉ dẫn NRO khi có cơ chế liên quan, không mượn luật NRO để quyết định thay chủ dự án.
3. Nếu có thể giải đáp bằng tư liệu thì tự kiểm tra trước. Chỉ hỏi một lựa chọn còn mở. Ghi nguyên văn phản hồi và giới hạn duyệt. Chưa có câu trả lời thì giữ chờ.
