# Chuyển thể trải nghiệm phim thành hành động của người chơi

**Rà nguồn ngày 24/12/2026 (UTC).** Theo thứ tự mục 5–10, tám sách và MDA trong `RY_Game_Studio/08_Sources.md`. Đã đối chiếu các gợi ý ở `02_Anime_Adaptation.md` với [dự án](YEU-CAU.md) và gói `Naruto_NRO`. Cả hai gói là hồ sơ phục dựng. Các ví dụ dưới đây dùng để xét thiết kế, chưa phải chức năng được nghiệm thu.

## Ba chỉnh sửa quan trọng

1. **Dùng khung bốn mô hình đúng phiên bản.** Bản năm 2017 của Scott Knight có bốn tên giống gói tài liệu. Bản năm 2014 dùng từ khác ở mục cuối. Ghi mô hình như cách phân tích tác phẩm. Việc ưu tiên mở rộng và tổng hợp cho Phong Vân là đề xuất riêng.
2. **Tách cảm xúc khỏi chất lượng hình ảnh.** Trong khung MDA, từ *aesthetics* chỉ trải nghiệm cảm xúc. Ví dụ, một học viên có thể cảm thấy bạn cùng lớp đang giúp mình ngay cả khi chưa có hiệu ứng đẹp. Kiểm tra cảm giác này bằng quan sát chơi và hỏi người thật.
3. **Giữ nguyên lý, xét riêng từng tính năng.** Nghiên cứu các tập phim giúp tìm quy tắc và ý nghĩa của việc học, thi, lập tổ. Không cần biến mỗi tập thành một nhiệm vụ. Không lấy danh sách 60 ý tưởng, 12 hướng phân tích hoặc mốc 20 phút trong ZIP làm tiêu chí hoàn thành.

## Nguồn 5–10 và giới hạn xác minh

### 5. Bond University và Scott Knight

[Trang chính](https://research.bond.edu.au/), [hồ sơ luận án](https://research.bond.edu.au/en/studentTheses/8f84e080-519e-4565-a320-81b88d1d42b6) và [hồ sơ hội thảo](https://research.bond.edu.au/en/publications/45cdcdc9-b732-4271-873a-9432a19be42a) đều trả HTTP 403 trong lần kiểm tra này. Có thể kiểm chứng qua các nguồn công khai sau.

- [Playing with Movies, 2018 · OpenAlex](https://api.openalex.org/works/W2889197737) có tóm tắt luận án. Đã đọc phần trình bày cách kết hợp phân tích nội dung, bối cảnh và thông tin bao quanh tác phẩm khi chuyển từ phim sang trò chơi tương tác. Chưa đọc toàn văn luận án.
- [Films into Videogames · Chương trình ASPERA 2017 của Bond](https://pure.bond.edu.au/ws/files/292869473/ASPERA_2017_Conference_program.pdf), trang PDF 34, mục 18, và [bản ghi OpenAlex](https://api.openalex.org/works/W7128583599) cùng liệt kê *reflection*, *intersection*, *extension*, *amalgamation*. Tiêu đề ở trang 34 có thêm từ *Remediality*. Tệp này chứa tóm tắt tham luận. Tác giả có kể đến GoldenEye 007 và Blade Runner, nhưng riêng đoạn này chưa đủ để ghép từng trò chơi với từng mô hình.
- [Theorising Film-to-Game Adaptation, 2014 · DiGRA Australia](https://digraa.org/wp-content/uploads/2014/06/36_knight.pdf), trang PDF 2, dùng *extrapolating* ở vị trí thứ tư và nêu cách thêm, lược, đổi trình tự hoặc đổi trọng tâm. Khi ghi bốn tên trong ZIP, trích nguồn 2017.

**Áp dụng đề xuất.** Với mỗi bài học, ghi ý nghĩa trong phim, hành động mà người chơi tự làm, tình huống nguyên bản của Phong Vân và cách quan sát kết quả. Khung nghiên cứu không cấp quyền dùng cảnh phim, nhân vật hay bản thu.

### 6. DiGRA Digital Library

Từ [thư viện DiGRA](https://dl.digra.org/), đã đọc [hồ sơ](https://dl.digra.org/index.php/dl/article/view/823) và [bản tóm tắt mở rộng](https://dl.digra.org/index.php/dl/article/download/823/823) của Brendan Keogh và Darshana Jayemanne (2016). Bài phân tích nguy cơ làm mất chủ đề của *Alien* khi tập trung vào sức mạnh và vũ khí. *Alien: Isolation* được nêu như một trường hợp người chơi bị đặt trong thế yếu. Đây là phân tích của tác giả, chưa phải thử nghiệm trên người chơi Phong Vân.

**Áp dụng đề xuất.** Khi mục tiêu là học phối hợp, thiết kế một việc để người chơi nhận ra đóng góp của bạn. Chỉ tăng sức đánh hoặc cộng điểm hạ quái có thể khiến cả hai bỏ qua nhau.

### 7. GDC Vault

[Trang GDC Vault](https://www.gdcvault.com/) và bốn trang chuyên đề dưới đây mở được. Đã đọc mô tả công khai từng buổi, chưa xem video hay tài liệu chỉ dành cho thành viên.

| Trang chuyên đề | Nội dung xác nhận | Gợi ý cho dự án |
|---|---|---|
| [Comics to Games](https://gdcvault.com/play/1034437/Game-Narrative-Summit-Comics-to) | Tính nhất quán với nguyên tác và quan hệ với đơn vị cấp phép. | Tách chứng cứ về phim khỏi quyền đưa vào game. |
| [Dreamscaper](https://gdcvault.com/play/1027585/-Dreamscaper-Killer-Combat-on) | Nhóm nhỏ kết hợp thiết kế, cảm giác chiến đấu và quy trình sản xuất. | Thử một đòn có báo trước và phản hồi trước khi làm cả kho hiệu ứng. |
| [Prototyping for Innovation](https://gdcvault.com/play/1021659/Prototyping-for-Innovation-How-to) | Dùng bản mẫu và nhiều lần điều chỉnh để quản lý rủi ro. | Chốt câu hỏi cần kiểm tra rồi mới chọn số bản đồ, chiêu và đối thủ cho bản thử. |
| [Building Sustainable Game Economies](https://gdcvault.com/play/1028982/Building-Sustainable-Game-Economies-The) | Lạm phát, tiền tệ, lưu chuyển tài nguyên và định giá. Buổi do Machinations.io giới thiệu. | Nếu được duyệt kinh tế, thử nguồn phát và nơi tiêu vật phẩm bằng dữ liệu giả. Chưa cần mua công cụ. |

### 8. Bandai Namco Europe

Đã mở [trang chính](https://en.bandainamcoent.eu/) và đọc mục tính năng của [Dragon Ball Z: Kakarot](https://en.bandainamcoent.eu/dragon-ball/dragon-ball-z-kakarot). Nhà phát hành mô tả cả chiến đấu, tập luyện, sinh hoạt, khám phá và xây dựng quan hệ. Gợi ý cho dự án là dùng khoảng nghỉ giữa nhiệm vụ để người chơi nhận phản hồi từ thầy. Việc đưa câu cá, nấu ăn hoặc các hoạt động khác vào game cần quyết định riêng.

### 9. PlayStation Blog

Đã đọc [danh mục Kakarot](https://blog.playstation.com/tag/dragon-ball-z-kakarot/) từ [PlayStation Blog](https://blog.playstation.com/) và [phỏng vấn Sam Wilkinson cùng Ryosuke Hara ngày 15/01/2020](https://blog.playstation.com/2020/01/15/how-dragon-ball-z-kakarot-adapts-beloved-sagas-into-one-massive-action-rpg/). Nhóm phát triển nói về hành trình trưởng thành, quan hệ giữa nhân vật và cách dùng truyện phụ, hội thoại để làm phong phú khoảng giữa các mốc chính. Đây là phát biểu của đội làm Kakarot. Không suy ra quy trình cấp phép hoặc quyền của dự án khác.

**Áp dụng đề xuất.** Giữ trình tự học viên, tốt nghiệp và lập tổ. Trước khi thêm đoạn hội thoại, xác định điều người chơi hiểu hoặc làm được sau cuộc gặp. Lược lời kể trùng với điều người chơi đã tự thực hiện.

### 10. Xbox Wire

Đã mở [Xbox Wire](https://news.xbox.com/). Loại nhánh *Shinobi Striker* ở cả mục 8 và 10 do phạm vi dự án. Không dùng phỏng vấn về trò đó làm căn cứ cho đội hình, vai trò hoặc thầy hướng dẫn. Nguồn bổ sung đọc được là [hướng dẫn Kakarot ngày 21/01/2020](https://news.xbox.com/en-us/2020/01/21/5-tips-dragon-ball-z-kakarot-xbox/). Bài viết đề cập người chơi mới làm quen nhân vật qua nhiệm vụ và người hâm mộ khám phá truyện phụ. Có thể thử riêng hai nhóm này khi đánh giá học viện. Đây là bài hướng dẫn chơi.

## Tám đầu sách

Đã đọc thông tin và phần giới thiệu công khai của các trang dưới đây. Chưa đọc toàn văn tám cuốn. Cột áp dụng là đề xuất cho Phong Vân, không gán chỉ số kỹ thuật trong ZIP cho tác giả.

| Nguồn đã mở | Chủ đề xác minh được | Cách dùng |
|---|---|---|
| [Linda Hutcheon · A Theory of Adaptation, ấn bản 2](https://www.routledge.com/A-Theory-of-Adaptation/Hutcheon-O-Flynn/p/book/9780415539388) | Chuyển thể sáng tạo giữa nhiều hình thức, gồm trò chơi điện tử. | Giữ mục đích của trải nghiệm, đổi cách người chơi tham gia. |
| [Henry Jenkins · Convergence Culture](https://nyupress.org/9780814742952/convergence-culture/) | Quan hệ giữa các kênh truyền thông, nhà sản xuất và công chúng. | Phân biệt kỳ vọng người hâm mộ với nhu cầu người chơi mới. |
| [Mark J. P. Wolf · Building Imaginary Worlds](https://www.routledge.com/Building-Imaginary-Worlds-The-Theory-and-History-of-Subcreation/Wolf/p/book/9780415631204) | Thế giới hư cấu có thể tồn tại xuyên nhiều tuyến truyện. | Rà sự nhất quán giữa làng, gia tộc và điều kiện nhiệm vụ. |
| [Jesse Schell · The Art of Game Design, ấn bản 3](https://www.routledge.com/The-Art-of-Game-Design-A-Book-of-Lenses/Schell/p/book/9781138632059) | Xét thiết kế từ nhiều góc nhìn. | Thử cùng bài học với người mới, người đã quen và bạn cùng nhóm. |
| [Katie Salen và Eric Zimmerman · Rules of Play](https://mitpress.mit.edu/9780262240451/rules-of-play/) | Khung phân tích trò chơi và luật chơi. | Viết rõ ai được cùng bài, ai hoàn thành và ai được nhận kết quả. |
| [Steve Swink · Game Feel](https://www.routledge.com/Game-Feel-A-Game-Designers-Guide-to-Virtual-Sensation/Swink/p/book/9780123743282) | Cảm giác tương tác khi chơi. | So độ nhạy và độ rõ phản hồi giữa bàn phím và cảm ứng. |
| [Richard Williams · The Animator’s Survival Kit](https://books.google.com/books?vid=ISBN9780571238347) và [mục lục Open Library](https://openlibrary.org/books/OL24424817M.json) | Nhịp, khoảng cách, chạy, nhảy, trọng lượng và động tác chuẩn bị. Trang Faber trả 403, đã đối chiếu bằng mục lục. | Kiểm tra trượt chân, lực tiếp đất và thời gian báo đòn. |
| [Jason Gregory · Game Engine Architecture](https://www.gameenginebook.com/) | Công cụ phát triển, đo hiệu năng, va chạm, hoạt ảnh và quản lý tài nguyên. | Đo nút thắt trên thiết bị thật trước khi tăng độ phức tạp. Trang này chưa chứng minh lựa chọn máy chủ cho dự án. |

## Thử áp dụng MDA vào bài học đầu tiên

Đã đọc [bài MDA của Robin Hunicke, Marc LeBlanc và Robert Zubek](https://users.cs.northwestern.edu/~hunicke/MDA.pdf), nhất là định nghĩa và hai góc nhìn thiết kế ở trang PDF 2. Có thể bắt đầu từ trải nghiệm muốn tạo, dự đoán hành vi, rồi đề xuất luật. Khi thử chơi, kiểm tra theo chiều ngược lại.

| Góc nhìn | Ví dụ cho bài phối hợp ở học viện |
|---|---|
| Cảm xúc mong muốn (*Aesthetics*) | Người học thấy mình góp phần giúp bạn và hiểu vì sao cần phối hợp. |
| Hành vi mong đợi (*Dynamics*) | Một bạn quan sát và báo thời điểm, bạn khác hành động. Hai người đổi việc nếu chưa thành công. |
| Luật thử (*Mechanics*) | Đề xuất cho hai học viên cùng nhận một bài truyền tín hiệu. Chỉ tính kết quả chung khi cả hai đã tham gia. Hai người là tình huống thử, chưa chốt số người cho lớp. |

**Cách đánh giá sau khi được duyệt.** Quan sát người chơi có tự tìm bạn và nhận ra lượt hành động của mình không. Sau bài, hỏi từng người bạn kia đã giúp điều gì. Nếu một người làm hết mà cả hai vẫn hoàn thành, rà lại luật. Nếu hai người phối hợp đúng nhưng không nhận ra đóng góp của nhau, rà tín hiệu trên giao diện. Thử riêng trường hợp khác khu, mất mạng và thiếu bạn theo [ca phân khu](NGOC-RONG-ONLINE.md) và [luồng chơi](LUONG-CHOI.md). Chưa chạy thử với người chơi và chưa chốt cách ghép bạn.
