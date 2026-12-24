# Từ nhập học tới nhiệm vụ chung

**Bản thiết kế để thảo luận · 01**
Các mã Q01–Q11 dưới đây kiểm tra 11 quyết định đầu trong [hồ sơ yêu cầu](YEU-CAU.md). Chưa có chương trình online để chạy các ca này. Mã A, B là tên tạm cho dữ liệu mẫu.

## Người chơi trải nghiệm gì?

Người chơi chọn làng, sau đó chọn một gia tộc thuộc làng ấy. Khi nhân vật được tạo, hệ thống xác định thiên hướng một lần và giữ kín. Người chơi tự luyện và phối hợp trong bài chung ở học viện, dự thi và chỉ nhận băng trán khi được công nhận tốt nghiệp. Ba Hạ nhẫn được xếp tổ, gặp thầy và thể hiện cách phối hợp trước khi nhận việc. Tùy nhiệm vụ, tổ có thể nhận trợ giúp từ làng khác.

```mermaid
flowchart TD
    village["Chọn làng"] --> clan["Chọn gia tộc thuộc làng"]
    clan --> create["Tạo nhân vật một lần"]
    create --> academy["Học viện · Tự luyện và làm bài chung"]
    create -.-> secret["Lưu kín một thiên hướng"]
    secret -.-> paper["Thử giấy khi học biến đổi tính chất về sau"]
    paper --> discover["Khám phá thiên hướng, có thể học thêm hệ"]
    academy --> exam{"Được công nhận tốt nghiệp?"}
    exam -->|"Chưa đỗ"| study["Tiếp tục rèn luyện"]
    study --> exam
    exam -->|"Đỗ"| graduate["Nhận băng trán và trở thành Hạ nhẫn"]
    graduate --> group["Lập tổ với thầy hướng dẫn"]
    group --> cooperation["Thầy đánh giá cách tổ phối hợp"]
    cooperation --> assignment["Tổ được phân công làm nhiệm vụ"]
    assignment --> rule{"Loại nhiệm vụ"}
    assignment -.-> paper
    rule -->|"Nội bộ"| local["Kiểm tra cùng làng"]
    rule -->|"Liên làng"| joint["Kiểm tra làng và phân công từng người"]
    local --> team["Xét số người và điều kiện bổ sung AI"]
    joint --> team
```

Nhánh nét đứt chỉ quan hệ dữ liệu. Thử giấy diễn ra trong quá trình huấn luyện về sau. Chưa chốt nhiệm vụ, cách thi lại hay xử lý khi tổ phối hợp chưa đạt. Phim gợi ý việc thử giấy và nhà trường. Việc gán ngẫu nhiên một lần, kiểm tra nhóm và khôi phục khi mất mạng là cách chuyển thành trải nghiệm online. Nguồn và giới hạn tra cứu nằm trong [hồ sơ](YEU-CAU.md) và [bảng đối chiếu](DOI-CHIEU.md).

## Bảng tình huống của một tổ

Ví dụ A1 và A2 đến từ làng A, B1 từ làng B. Giả định cả ba đã tốt nghiệp, nhiệm vụ liên làng cho phép A và B, người xin tham gia đã được cử đi trừ trường hợp nêu rõ. Thầy luôn do game điều khiển, ở ngoài ba chỗ Hạ nhẫn.

| Loại nhiệm vụ | Người xin tham gia | Kết quả về làng | Bổ sung Hạ nhẫn AI |
|---|---|---|---|
| Truyện nội bộ A | A1 | Đúng làng | Có thể thêm 2 |
| Truyện nội bộ A | A1, A2 | Đúng làng | Có thể thêm 1 |
| Truyện nội bộ A | A1, B1 | B1 không đủ điều kiện | Cần điều chỉnh đội trước |
| Truyện liên làng | A1, B1 nhưng B1 được giao ở lại bảo vệ làng | B1 không được cử đi | Chưa xét bù chỗ |
| Truyện liên làng | A1, B1 đều được cử đi | Đủ điều kiện | Có thể thêm 1 |
| Truyện liên làng | A1, A2, B1 | Đủ điều kiện | 0 |
| Ngoài truyện liên làng | A1, B1 | Đủ điều kiện về làng | Không tự bù AI. Điều kiện xuất phát còn mở. |

Việc một người không đủ điều kiện nhận nhiệm vụ không làm họ biến mất khỏi khu chung. Ví dụ kiểm tra quan trọng là A1 và B1 vẫn nhìn thấy nhau ở cổng làng sau lần xin tham gia bị từ chối.

## Điều kiện nghiệm thu dự kiến

| Mã | Thử trên dữ liệu mẫu | Điều cần quan sát | Khác biệt trong bản thử cũ |
|---|---|---|---|
| Q01 | Lần lượt cho ra cả năm kết quả, thử giấy lại sau đăng nhập | Hỏa cháy, Phong tách, Lôi nhăn, Thổ vụn, Thủy ướt. Không đổi sau khi học hệ khác | [ui.js](../ban-thu/ui.js) cho tự chọn và đổi hệ. |
| Q02 | Đổi làng A sang B khi đã chọn gia tộc chỉ thuộc A | Xóa lựa chọn sai, nhập học đúng làng B | [game.js](../ban-thu/game.js) tạo nhân vật có sẵn. |
| Q03 | Hai gia tộc khác nhau, cùng thiên hướng | Kiểm tra riêng di truyền, học bí thuật và luyện tập. Biết hai hệ không tự mở huyết kế | [data.js](../ban-thu/data.js) dùng chung danh sách thuật. |
| Q04 | Luyện chakra, thể thuật, phân thân, biến thân, thế thân, kunai và shuriken. Thử trượt rồi đỗ | Khi được công nhận tốt nghiệp mới nhận băng và hạng. Xét tổ và phân công trước khi nhận việc | [game.js](../ban-thu/game.js) tính hạng theo bước truyện. |
| Q05 | Xếp tổ, thầy đánh giá phối hợp rồi xét từng hàng hợp lệ | Số người thật cộng AI khi bù đủ là ba, có một thầy riêng. Ngoài truyện chưa cho bù | [tick.js](../ban-thu/tick.js) chỉ mô phỏng đồng hành cục bộ. |
| Q06 | Chuyển tổ A1, B1 từ nội bộ sang liên làng | Giữ khả năng gặp nhau. Xét cả trường hợp sai làng và đúng làng nhưng được phân công ở lại | [data.js](../ban-thu/data.js) chưa có quyền theo làng. |
| Q07 | 1.000 người đang chơi và 1 người đợi ngoài cổng đăng nhập, sau đó người ấy vào tự luyện ở sân | Chỉ khi người ấy vào chơi mới đạt 1.001. Mỗi người tính một lần | Chưa có máy chủ để đo. |
| Q08 | Người mới không nằm trong danh sách mời | Mở thử không yêu cầu thư mời. Điều kiện của từng nhiệm vụ vẫn có hiệu lực | Bản cục bộ chưa có thử mở. |
| Q09 | Hai học viên hoàn thành bài chung | Cả hai vẫn là học viên. Chưa trao băng hay tự lập tổ Hạ nhẫn | Chưa có hai người thật. |
| Q10 | Một học viên tới sớm, người khác tới muộn | Người đầu được tự luyện trong lúc chờ. Không dùng 5B để bù bạn học | Chưa thử ghép người. |
| Q11 | A đang tập, B đến sân, sau đó thầy gọi | B đến chưa làm ngắt lượt. Vào bài chung ngay khi thầy gọi, không chờ hết lượt. | Đã rà trên giấy, chưa thử online. |

## Đề xuất kiến trúc để duyệt ở bước 06

- **Máy người chơi** dùng Godot 4.x, GDScript và sprite 2D. So thao tác cảm ứng và bàn phím. Kiểm tra xuất bản thử cho web, Android, iOS và Windows trước khi cam kết. Cần máy Mac với Xcode để kiểm chứng bản iOS.
- **Máy chủ** nhận ý định qua WebSocket bảo mật. Máy chủ xác nhận vị trí, quyền tham gia, tài nguyên đã tiêu và kết quả. Máy người chơi chỉ nhận dữ liệu được phép hiển thị. Trước lần thử giấy, máy chủ không gửi thiên hướng cho giao diện.
- **Lưu trữ** dự kiến dùng PostgreSQL. Tạo một nhân vật và thiên hướng trong cùng lần lưu. Khi người chơi gửi lại yêu cầu sau mất mạng, kiểm tra mã thao tác trước khi tạo mới hoặc cấp thưởng.
- **Chọn Go hay Node.js** sau khi chốt số người cùng lúc, số người thường gặp trong một khu và ngân sách. Đề xuất thử Node.js trước vì có sẵn môi trường kiểm thử JavaScript. Đo độ trễ của nhóm đông và chi phí trước khi cân nhắc Go. Không vận hành cả hai chỉ để so tên công nghệ.
- **Tình huống ưu tiên đề xuất** là hai máy vào cùng khu, cùng tham gia một nhiệm vụ hợp lệ. Một máy mất kết nối rồi trở lại. Đối chiếu tiến độ và phần thưởng chỉ được ghi một lần. Cách này kiểm tra rủi ro online sớm, đổi lại ít thời gian làm thêm bản đồ trong mốc đầu.

## Đợt thử mở · Quyết định 07 và 08

Mọi người đều có thể tham gia đợt thử đầu tiên. Mục tiêu hơn 1.000 người chơi đồng thời tính trên toàn thế giới. Một tổ vẫn có ba Hạ nhẫn và một thầy. Theo 08-khu, khi làng đông có nhiều khu khoảng 30–50 người. Bạn bè được chuyển sang cùng khu. Số nhân vật cần vẽ đồng thời trên màn hình và giới hạn cứng của khu còn mở.

**Tình huống kiểm tra dự kiến, chưa có máy chủ để chạy**

| Tình huống | Kết quả cần quan sát |
|---|---|
| Hai bạn ở hai khu cùng làng, khu đích còn chỗ | Sau chuyển khu hai người thấy nhau. Một nhân vật chỉ có một phiên có quyền thao tác. Giữ cấp, vật phẩm và tiến độ. |
| Khu đích chỉ còn một chỗ, hai yêu cầu đến cùng lúc | Không vượt mức tối đa sau khi đã chốt giới hạn. Nếu từ chối thì giữ nhân vật ở khu cũ. Tìm khu khác đủ chỗ cho cả nhóm là đề xuất. |
| Ngắt mạng trong lúc chuyển, kết nối rồi thử lại | Máy chủ xác định khu duy nhất. Không tạo bản sao nhân vật hoặc trả thưởng hai lần. |
| Hai bạn khác làng cùng khu | Gặp nhau và quyền nhận nhiệm vụ xét riêng theo 06. Không tự ghép thành tổ sau tốt nghiệp. |

Nếu giả định 1.200 người cùng dồn về một làng, mỗi khu trung bình 40 người thì cần 30 khu. Đây là phép tính quy hoạch. Máy chủ có thể phục vụ nhiều khu, cần đo độc lập.

**Đề xuất kiểm chứng sau khi duyệt kế hoạch.** Chưa có máy chủ để đo. Trước tiên dùng hai thiết bị thật để kiểm tra việc gặp nhau và khôi phục tiến độ. Sau đó mới tăng dần tải trên môi trường thử riêng. Ghi tách biệt người thật và phiên mô phỏng.

| Tình huống | Kiểm tra | Bằng chứng cần thu |
|---|---|---|
| Nhiều người vào cùng lúc | Theo dõi từ lúc xin vào tới lúc điều khiển được nhân vật tại học viện | Số lượt xin vào mỗi giây, số thành công, thời gian chờ của 95% lượt nhanh nhất, tỷ lệ lỗi |
| Cùng tổng số người, phân bố khác nhau | So sánh người chơi rải ở nhiều làng với cùng tập trung ở sân trường. Thử cả mốc 1.000 và trên 1.000 | Số người thực sự đang chơi, số người nhìn thấy, độ trễ di chuyển, khung hình trên điện thoại, băng thông và chi phí |
| Mất mạng khi hoàn thành nhiệm vụ | Một thành viên trở lại khi tổ đã xong nhiệm vụ. Gửi lại yêu cầu nhận thưởng | Chỉ một nhân vật hiện diện, cùng kết quả, mỗi phần thưởng hợp lệ ghi đúng một lần |
| Vượt sức chứa đã đo | Thử thêm người vào trong khi các tổ đang làm nhiệm vụ | Theo dõi số người chờ riêng, lỗi và tiến độ của người đang chơi. Trình phương án xử lý quá tải trước khi áp dụng |

Ví dụ, 1.000 người đang chơi và 50 người xếp hàng ngoài thế giới vẫn chưa đạt mục tiêu. 1.001 phiên mô phỏng chỉ chứng minh kết quả kỹ thuật trong điều kiện đã đo. Cần duyệt thời gian duy trì, ngưỡng trễ, tỷ lệ lỗi và ngân sách trước khi đánh giá khả năng mở thử.

## Câu 09 · Khi nào bắt đầu phối hợp?

**Kết luận ngày 23/12/2026** — Chủ dự án chọn hướng “Làm giống phim”. Học viên có bài tập cá nhân và có thể cùng thực hiện bài chung của lớp. Tổ Hạ nhẫn chính thức chỉ hình thành sau khi tốt nghiệp.

**Vì sao sửa câu hỏi?** A và B trước đây nói về ưu tiên thử nghiệm. C trong cuộc trò chuyện mô tả cả hành trình đã duyệt ở 04–05. Một người có thể chọn thử trước một trong hai phần và vẫn muốn trải qua cả hai. Câu hỏi mới chỉ xét thời điểm bắt đầu phối hợp. Thứ tự xây bản thử nội bộ sẽ bàn khi lập kế hoạch.

### Đối chiếu lại theo hai loạt được chọn ở mốc 0.15

| Nguồn | Chi tiết trong phim | Cách vận dụng |
|---|---|---|
| [Naruto 26](https://naruto-official.com/en/anime/naruto1/list/01_250) và [158](https://naruto-official.com/en/anime/naruto1/list/01_382) | Ba bạn làm báo trường. Cũng nhóm đó tham gia bài sinh tồn dưới sự hướng dẫn của một Hạ nhẫn. | Cho phép bài tập nhóm trước tốt nghiệp. Chưa chốt nội dung, số bạn hay người hướng dẫn trong game. |
| [Shippuden 452](https://naruto-official.com/en/anime/naruto2/list/01_896) và [453](https://naruto-official.com/en/anime/naruto2/list/01_897) | Từ học viện đến tốt nghiệp, người học trở thành Hạ nhẫn và gia nhập tổ có ba thành viên cùng thầy Thượng nhẫn. | Tách việc hợp tác trên lớp khỏi việc lập tổ chính thức. |
| [Naruto, tập 3](https://naruto-official.com/en/anime/naruto1/list/01_227) và [tập 5](https://naruto-official.com/en/anime/naruto1/list/01_229) | Các bạn cùng lớp được xếp tổ và học giá trị của phối hợp qua bài thử của thầy. | Giữ quyết định 5B. Thầy hướng dẫn đứng ngoài ba vị trí Hạ nhẫn. |

Đây là căn cứ cho trình tự và vai trò. Cơ chế ghép người online, kết nối lại và lưu kết quả là thiết kế riêng của game.

### Tình huống kiểm tra trên giấy

1. Hai học viên ở cùng sân tự luyện. Cùng nhìn thấy nhau chưa đồng nghĩa cùng hoàn thành bài.
2. Thầy giao bài chung. Hai bạn có thể phối hợp mà chưa cần tổ Hạ nhẫn. Kết thúc bài không tự cấp băng trán hay giữ nhóm thành tổ chính thức.
3. Một bạn rớt mạng trong bài. Khi trở lại, kiểm tra nhân vật không bị nhân đôi và một kết quả không được ghi hai lần. Việc người còn lại chờ, ghép bạn khác hay tập riêng còn mở.
4. Chỉ sau khi được công nhận tốt nghiệp mới xếp tổ ba Hạ nhẫn và một thầy. Tổ thể hiện khả năng phối hợp trước nhiệm vụ. Quy tắc bổ sung AI chỉ áp dụng trong phạm vi đã duyệt ở 05.

**Câu 10 · Đã duyệt ngày 24/12/2026.** [Naruto 158](https://naruto-official.com/en/anime/naruto1/list/01_382) có bài tập nhóm và [Shippuden 480](https://naruto-official.com/en/anime/naruto2/list/01_924) có tự luyện. Chủ dự án chọn cho học viên tự luyện trong khi chờ bạn. Phim không đặt quy tắc chờ trực tuyến.

| Tình huống | Điều kiểm được trên giấy | Còn phải làm rõ |
|---|---|---|
| A tới trước, chưa có ai cùng tập | A có thể tự luyện. Thiếu bạn không khóa quyền này. | Bài cụ thể và cách ghi nhận kết quả. |
| B tới khi A đang luyện, thầy chưa gọi | A được tiếp tục tập. Chỉ gặp B không tự ngắt lượt. | Điều kiện để thầy gọi. |
| Thầy gọi khi A đang đánh mộc nhân | A dừng lượt riêng và vào bài chung ngay. Không đợi đủ số lần đánh. | Tiến độ và điểm của lượt bị ngắt. |
| Thầy gọi khi A đang đứng chờ | A vào bài chung ngay. Không cần bắt đầu một lượt riêng. | Cách hiển thị lời thầy. |
| B mất mạng sau khi bài chung đã bắt đầu | Trường hợp này nằm ngoài câu 10. | Cách tiếp tục buổi tập và giữ tiến độ khi B trở lại. |
