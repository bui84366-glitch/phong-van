# TH-01 · Nguồn gốc thuật, trang bị và giao dịch

[HV-01 · Quyền mượn tại học viện và kỳ thi học tối đa 10 thuật cơ bản](THI-HOC-THUAT.md)

26/12/2026 · [Nhật ký quyết định](../../tai-lieu/NHAT-KY-CAU-HOI.md) · [Luật đã chọn](../QUYET-DINH.md) · [Làng và gia tộc](../../tai-lieu/LANG-VA-GIA-TOC.md)

## Quyết định C · Đã chốt

Phân loại theo nguồn gốc trong Naruto và Naruto Shippuden. Xét riêng từng thuật.

1. Thuật có thể truyền dạy thì nhiều người được học.
2. Bí thuật gia tộc chỉ người đúng tộc được học.
3. Huyết kế phải có nguồn gốc phù hợp. Mua quyển trục không tự sinh huyết kế.
4. Tuyệt kỹ cá nhân có thể có bản độc nhất theo thiết kế từng thuật.
5. Thuật gắn với vũ khí độc bản chỉ người giữ vũ khí mới kích hoạt được. Các điều kiện khác của thuật vẫn áp dụng.
6. Vũ khí và quần áo **nguyên bản** chỉ có một bản mỗi món trên một máy chủ. Trang bị phổ thông có thể có nhiều bản.

Ví dụ Cầu Xoáy và Ngàn Chim đặt ra câu hỏi về khả năng truyền dạy. Phải xét nguồn gốc trước khi giới hạn người dùng. Không mặc định mọi tuyệt kỹ đều độc nhất.

### Hai phương án đã cân nhắc

- A · Độc nhất tuyệt đối. Mỗi tuyệt kỹ chỉ một người dùng trên máy chủ. Truyền đi thì mất thuật.
- B · Độc nhất bản nguyên. Nhiều người học bản thường, một người giữ bản mạnh nhất có hiệu ứng và cách dùng riêng.

Chủ dự án chọn C thay vì áp dụng đồng loạt A hoặc B.

## Nội dung thảo luận trước khi chọn C

Các phần sau lưu ý tưởng, ví dụ và phương án từng được nêu. Chỉ sáu nguyên tắc ở trên là nội dung chốt mới. Các con số, phép cộng sức mạnh, cách giao dịch và ngoại lệ dưới đây chưa được phê duyệt riêng. Tài liệu này chưa triển khai chức năng trong game.

### 1. Từ phân hệ của NRO đến Phong Vân

Theo ví dụ của chủ dự án, Namec mua chiêu Namec, Xayda mua chiêu Xayda. Trong Phong Vân, người chơi chọn làng và tộc. Đề xuất dùng tộc để xét quyền mua bí thuật, mở quyền mặc đồ và cầm vũ khí cho mọi làng, tộc và hệ chakra. [Tư liệu NRO](../../tai-lieu/NRO.md) ghi phạm vi đã kiểm chứng. Quy tắc chợ dưới đây là thiết kế cho Phong Vân.

Giữ các lựa chọn trước đây về học thầy, năm ô thuật đổi ngoài trận, bảy cấp mỗi thuật, tăng bằng tiềm năng khi đủ sức mạnh. Người chơi phối hợp thuật có sẵn, không tự chế thuật mới. Hệ đầu tự chọn khi làm bài giấy chakra, hệ thứ hai rất khó đạt, hệ sau theo điều kiện đặc biệt trong sổ quyết định.

### 2. Ai học được gì?

| Nhóm | Người học | Cách tiếp cận đề xuất |
|---|---|---|
| Cơ bản | Mọi người | Học viện dạy phân thân, biến thân, thế thân, ném nhẫn cụ. Thầy và nhiệm vụ dạy thể thuật, điều khiển chakra, leo cây, đi trên nước, cảm nhận nguy hiểm và giải ảo cơ bản. |
| Nguyên tố | Người có hệ tương ứng | Học và luyện theo điều kiện chakra. Cùng hệ chưa chắc cùng huyết kế. |
| Gia tộc | Đúng tộc | Gặp trưởng tộc hoặc thầy. Ví dụ Ảnh Sơn học điều khiển, kéo và trói bóng, không mua bí thuật điểm huyệt hay điều khiển côn trùng của tộc khác. |
| Bí thuật hiếm | Người đủ điều kiện về nguồn gốc và rèn luyện | Có thể có nhiều quyển trục, gồm những thuật được nghiên cứu và truyền dạy ngoài tộc. |
| Tuyệt kỹ đã định là độc bản | Một người giữ quyền dùng tại một thời điểm trên máy chủ | Có thể thử cơ chế phong ấn chuyển quyền nếu loại thuật cho phép. |

Hỏa thiên về thiêu đốt, Thủy kiểm soát và phòng thủ, Phong tầm xa, đẩy lùi và xuyên phá, Lôi tốc độ, xuyên giáp và tê liệt, Thổ chống chịu và địa hình. Đây là hướng thiết kế, năm hệ vẫn cần mạnh ngang nhau.

### 3. Đối chiếu 18 tộc

Dùng [tên hiển thị và dữ liệu hiện tại](../../godot/du-lieu/lang.json). [Bảng NV-05](../../tai-nguyen/nhan-vat/nv05/README.md) ghi tập và đường dẫn tham khảo cho từng hàng. Một số tên chỉ trường phái, nhân vật hoặc chức vụ trong tư liệu phim. Cách gom thành 18 nhóm là lựa chọn của game.

| Làng | Tộc | Tham khảo | Sở trường đề xuất |
|---|---|---|---|
| Lá | Minh Nguyệt | Hyūga | Nhãn thuật, điểm huyệt |
| Lá | Ảnh Sơn | Nara | Điều khiển bóng |
| Lá | Đại Lực | Akimichi | Biến đổi kích thước cơ thể |
| Lá | Lang Nha | Inuzuka | Phối hợp thú |
| Lá | Tâm Hoa | Yamanaka | Điều khiển tinh thần |
| Lá | Trùng Vân | Aburame | Điều khiển côn trùng |
| Cát | Sa Thuẫn | Gaara | Điều khiển cát |
| Cát | Mộc Ngẫu | Kankurō, Sasori | Điều khiển rối |
| Cát | Quạt Gió | Temari | Phong thuật bằng quạt |
| Sương Mù | Thủy Thân | Hōzuki | Hóa lỏng cơ thể |
| Sương Mù | Băng Hoa | Yuki | Băng thuật |
| Sương Mù | Bạch Cốt | Kaguya | Điều khiển xương |
| Mây | Lôi Quyền | Raikage | Lôi giáp, cận chiến |
| Mây | Xích Tuyền | Chinoike | Nhãn thuật, ảo thuật |
| Mây | Kiếm Mây | Killer Bee | Kiếm thuật |
| Đá | Kim Phong | Kamizuru | Điều khiển ong |
| Đá | Hỏa Thạch | Deidara | Đất sét nổ |
| Đá | Trọng Nham | Ōnoki | Điều khiển trọng lượng |

Nếu cả năm hệ đầu đều mở cho 18 tộc thì có 90 kết hợp xuất phát. Hai người Ảnh Sơn có thể đi hai hướng. Người hệ Hỏa mang quạt, ưu tiên chakra và trói bóng để đánh diện rộng. Người hệ Lôi mang kiếm, ưu tiên tốc độ và trói bóng để áp sát.

Ví dụ Dạ Phong thuộc Ảnh Sơn, Làng Lá, hệ Lôi. Mang kiếm Làng Mây, áo choàng Làng Cát, giày tăng tốc và tạ chân. Năm ô gồm Phân thân, Thế thân, Trói bóng, Lôi thuật và Kiếm thuật phổ thông. Muốn phối hợp Lôi với kiếm phải học kỹ năng tương ứng. Thú triệu hồi theo khế ước tự đạt được. Mặc đồ Minh Nguyệt không cho nhãn thuật.

### 4. Quyển trục và các quyền giao dịch

Nguồn có thể gồm boss, di tích, nhiệm vụ ẩn, thầy truyền lại, chợ và đấu giá. Phân biệt quyền nhặt, bán, mua, học và kích hoạt.

| Tình huống | Đề xuất |
|---|---|
| Nhặt bí thuật khác tộc từ boss | Được giữ để đăng bán, không được mua thêm, học hay dùng |
| Mua bí thuật đúng tộc | Vẫn phải đủ điều kiện, gặp thầy học và tự luyện |
| Quyển trục thường chưa học | Có thể bán nếu thuộc loại giao dịch được |
| Thuật thường đã học | Quyển trục tiêu hao, kiến thức thuộc về nhân vật |
| Thuật độc bản cho phép chuyển giao | Gặp NPC phong ấn. Quyền dùng rời người bán khi tạo trục. Không đồng thời có trục và người dùng. Người mua đủ điều kiện mới học được. |
| Thuật phụ thuộc bảo vật | Mất quyền kích hoạt khi không còn giữ món gốc. Sở hữu món đồ chưa đủ để có năng lực bẩm sinh. |

Ví dụ A đã luyện cấp 7 và phong ấn để bán. B mua rồi bắt đầu từ cấp 1. Có đề xuất lưu trình độ riêng để A có thể khôi phục khi mua lại. Điều kiện khôi phục chưa chốt. Giới hạn từng nêu là sở hữu tối đa hai thuật độc bản, trang bị một trong năm ô. Chưa quyết định tính theo nhân vật hay tài khoản.

### 5. Vũ khí, chuyên môn và đúng chủ nhân

Đề xuất ai cũng được mua, bán, đeo và dùng công dụng cơ bản. Công dụng chuyên sâu phụ thuộc kỹ thuật và quá trình luyện. Có thể thử năm bậc gồm mới sử dụng, quen tay, thành thạo, chuyên gia và bậc thầy. Kinh nghiệm thuộc người luyện và giữ lại khi đổi hoặc bán vũ khí cùng loại.

| Vũ khí | Công dụng phổ thông | Khi đủ chuyên môn hoặc tương thích |
|---|---|---|
| Đại quạt | Đánh, tạo gió nhẹ | Tăng tầm phong thuật, mở chiêu riêng |
| Kiếm | Chém cơ bản | Kiếm thuật nâng cao, chuỗi kiếm riêng |
| Rối | Học điều khiển đơn giản | Chiến đấu bằng rối, mở cơ quan bí mật |
| Tạ chân | Rèn thể lực, có thể chậm nếu chưa đủ sức | Tăng hiệu quả luyện, mở động tác tháo tạ |
| Trượng | Đánh và đỡ | Hỗ trợ thi triển thuật, hiệu ứng riêng |
| Bình cát | Đựng và dùng cát thủ công | Hỗ trợ thuật cát, phòng thủ đặc biệt nếu đủ năng lực |

Hai ví dụ số từng được nêu cho hai đối tượng khác nhau, không cộng dồn và chưa dùng để cân bằng.

- Thuật có điều kiện tương thích · Không tương thích thì không học hoặc bị giới hạn. Đủ cơ bản 60%, đúng thiên hướng 80%, đúng gia tộc và thiên hướng 100%, tương thích hoàn toàn 110% kèm hiệu ứng. Điều kiện bắt buộc về tộc và huyết kế luôn được xét trước.
- Vật phẩm · Người dùng thường 80%, đủ thành thạo 90%, đúng sở trường hoặc tộc 100%, chủ nhân gốc hoặc người kế thừa 110% kèm hiệu ứng. Ưu tiên mở cách thi triển riêng, tránh cộng dồn sát thương.

Ví dụ người mua mộc trượng tìm hiểu lịch sử, vượt thử thách của thầy Bạch Mộc và đạt trình độ sử dụng để được công nhận kế thừa. Đây là đề xuất về tương thích vật phẩm, chưa xác lập quyền sở hữu nhân vật.

### 6. Vật phẩm đặc trưng từng được đề xuất

Không ép người tay không hoặc người làm việc dân sự phải có vũ khí. Các mẫu dưới đây cần đối chiếu hồ sơ và hình gốc trước khi duyệt.

| Nhân vật | Món gợi ý | Công dụng minh họa |
|---|---|---|
| Hạ Phong | Khăn đỏ truyền thừa | Phối hợp phân thân |
| Tiểu Mai | Bộ phi tiêu | Ném liên hoàn |
| Thầy Bạch Mộc | Mộc trượng | Phòng thủ và điều khiển |
| Chú Tín | Túi thư phong ấn | Vận chuyển |
| Thanh Trúc | Băng tay luyện thuật | Rút ngắn kết ấn |
| Ngọc Liên | Găng tay cường lực | Phá giáp |
| Tiểu Hổ | Tạ luyện chân | Tháo tạ tăng tốc |
| Bạch Dực | Hộ thủ điểm huyệt | Khóa chakra |
| Ảnh Lộc | Bộ bẫy nhẫn cụ | Phối hợp bóng |
| Mộc Khôi | Con rối gỗ | Điều khiển từ xa |

Ví dụ hồ sơ PV-DB-003 là mộc trượng, một bản mỗi máy chủ, mọi tộc có thể dùng, được giao dịch, không rơi khi gục, có thể thức tỉnh. Tách chủ nguyên bản với người đang giữ. Ghi mã, nguồn tìm thấy, ngày và lịch sử chuyển giao để kiểm tra quyền sở hữu. Mã này chỉ dùng minh họa.

### 7. Trang phục, ngoại hình và cộng hưởng

Trang phục học viện, làng, gia tộc và đồ nhiệm vụ có thể sản xuất nhiều bản. Đồ quý hiếm theo nguồn rơi. Món nguyên bản của nhân vật có một bản mỗi máy chủ. Dự kiến nhiều người mặc được cả đồ khác làng. Mặc áo không đổi xuất thân, phe, quyền vào khu vực bí mật hay bí thuật. Khi chiến đấu vẫn nhận biết phe thật. Có thể khai thác cải trang và xâm nhập trong nhiệm vụ.

Các vị trí đã bàn gồm băng trán, mặt nạ, áo, quần, găng tay, giày, áo choàng, thắt lưng, vũ khí chính, vũ khí phụ, phụ kiện lưng và trang sức. Đồ đang mặc hiện trên người, tháo hoặc bán thì bỏ lớp đó, luôn có trang phục nền. Khuôn mặt, mắt, dấu tộc, dáng cơ thể và huyết thống gắn với nhân vật. Tóc và biểu cảm là lớp tùy chỉnh.

Giữ quyết định hiện hành về tay không và vũ khí hiện khi ra chiêu. Phương án đeo bao kiếm sau lưng hoặc bên hông khi nghỉ, rút ra khi đánh và cho ẩn lúc nghỉ còn chờ duyệt.

- Đúng vũ khí có thể mở động tác, đúng trang phục mở hiệu ứng phòng thủ, đúng bí thuật mở cách thi triển.
- Vũ khí đi với bí thuật phù hợp có thể mở đòn kết hợp. Đủ bộ có thể mở thức tỉnh nếu thiết kế cho phép.
- Tài nguyên cần tách thân nền, đầu, tóc, trang phục, vũ khí, đạo cụ, hiệu ứng chakra và bí thuật. Cần tư thế tay không, cầm kiếm, quạt, trượng, điều khiển rối và kết ấn. [54 bộ NV-05](../../tai-nguyen/nhan-vat/nv05/README.md) đang tách đầu khỏi thân. Tay chân và đạo cụ vẫn liền thân, giữ ảnh mẫu để đối chiếu.

### 8. Độ hiếm và thị trường

Các cấp từng đề xuất gồm phổ thông (kiếm sắt, phi tiêu, áo học viện), tốt (kiếm thép, giáp làng), hiếm (nhẫn cụ đặc chế), sử thi (boss hoặc chế tạo khó), huyền thoại (cực hiếm) và độc bản (món gốc có lịch sử). Có thể tồn tại nhiều thanh kiếm cùng loại và chỉ một thanh nguyên bản. Giá trị độc bản có thể nằm ở ngoại hình, lịch sử và cơ chế riêng.

Ví dụ đã thảo luận với 10.000 người, nếu mỗi người giữ một món thì 50, 100, 500 và 1.000 món lần lượt đến được tối đa 0,5%, 1%, 5% và 10% số người. Người mới vẫn cần đường phát triển bằng đồ chế tạo và thuật thông dụng.

| Nơi | Nội dung đề xuất |
|---|---|
| Học viện | Vật phẩm và kiến thức cơ bản |
| Trưởng tộc | Bí thuật đúng tộc |
| Cửa hàng nhẫn cụ | Vũ khí, quần áo, nguyên liệu |
| Chợ ký gửi | Giao dịch giữa người chơi |
| Nhà đấu giá | Trang bị huyền thoại, trục độc bản |

Chợ đen cho người phản làng là ý tưởng mở. Giữ quy tắc đã chốt về việc nhà phát hành không bán thuật, thú triệu hồi, Sharingan và vĩ thú. Có đề xuất mở rộng sang bảo vật nguyên bản. Phân biệt giao dịch giữa người chơi bằng tiền trong game với cửa hàng nạp tiền.

### 9. Rủi ro và phương án chưa chốt

| Rủi ro | Hướng xử lý được nêu |
|---|---|
| Gom hết vật phẩm, đầu cơ bằng tài khoản phụ | Giới hạn sở hữu thuật và số món kích hoạt, xét cấp độ, thời gian chơi, theo dõi giao dịch |
| Chủ sở hữu nghỉ quá lâu | Cân nhắc kế thừa hoặc thu hồi sau thời hạn và thông báo trước. Chưa có luật tự thu hồi. |
| Lừa đảo, nhân đôi, mất món khi mất kết nối | Hiển thị bản gốc, hiệu suất, giá và lịch sử. Máy chủ kiểm soát mã duy nhất, chủ hợp lệ và giao dịch. |
| Chênh lệch người mới và người mua nhiều | Giữ thuật tộc và đồ chế tạo có giá trị, yêu cầu luyện tập, giới hạn cộng hưởng |
| Gộp máy chủ | Cần quyết định cách xử lý các bản gốc trùng loại trước khi gộp |
| Sao chép tuyệt kỹ | Cân nhắc chỉ mô phỏng tạm thời phần được phép, không sinh quyền sở hữu thứ hai |
| Nâng cấp vỡ bảo vật | Có đề xuất cho hư hỏng rồi làm nhiệm vụ phục hồi. Luật hiện hành vẫn có thể vỡ từ cấp 5 đến khi duyệt ngoại lệ. |
