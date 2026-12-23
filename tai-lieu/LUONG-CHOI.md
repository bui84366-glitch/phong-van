# Từ nhập học tới nhiệm vụ chung

**Bản thiết kế để thảo luận · 01**
Các số 01–06 dưới đây trỏ đến quyết định trong [hồ sơ yêu cầu](../YEU-CAU.md). Chưa có chương trình online để chạy các ca này. Mã A, B là tên tạm cho dữ liệu mẫu.

## Người chơi trải nghiệm gì?

Người chơi chọn làng, sau đó chọn một gia tộc thuộc làng ấy. Khi nhân vật được tạo, hệ thống xác định thiên hướng một lần và giữ kín. Người chơi rèn các kỹ năng ở học viện, thi tốt nghiệp rồi cùng hai Hạ nhẫn khác nhận nhiệm vụ dưới sự dẫn dắt của một thầy. Tùy nhiệm vụ, tổ có thể nhận trợ giúp từ làng khác.

```mermaid
flowchart TD
    village["Chọn làng"] --> clan["Chọn gia tộc thuộc làng"]
    clan --> create["Tạo nhân vật một lần"]
    create --> academy["Học viện của làng"]
    create -.-> secret["Lưu kín một thiên hướng"]
    secret -.-> paper["Thầy giao thử giấy • thời điểm chờ duyệt"]
    paper --> discover["Khám phá thiên hướng, có thể học thêm hệ"]
    academy --> exam{"Thi tốt nghiệp"}
    exam -->|"Chưa đỗ"| study["Tiếp tục rèn luyện"]
    study --> exam
    exam -->|"Đỗ"| graduate["Nhận băng trán và trở thành Hạ nhẫn"]
    graduate --> group["Lập tổ với thầy hướng dẫn"]
    group --> rule{"Loại nhiệm vụ"}
    rule -->|"Nội bộ"| local["Kiểm tra cùng làng"]
    rule -->|"Liên làng"| joint["Kiểm tra làng được tham gia"]
    local --> team["Xét số người và điều kiện bổ sung AI"]
    joint --> team
```

Nhánh nét đứt chỉ quan hệ dữ liệu. Thời điểm dùng giấy và cách thi lại chưa được chốt. Phim gợi ý việc thử giấy và nhà trường. Việc gán ngẫu nhiên một lần, kiểm tra nhóm và khôi phục khi mất mạng là cách chuyển thành trải nghiệm online. Nguồn và giới hạn tra cứu nằm trong [hồ sơ](../YEU-CAU.md) và [bảng đối chiếu](DOI-CHIEU.md).

## Bảng tình huống của một tổ

Ví dụ A1 và A2 đến từ làng A, B1 từ làng B. Giả định cả ba đã tốt nghiệp, nhiệm vụ liên làng cho phép A và B. Thầy luôn do game điều khiển, ở ngoài ba chỗ Hạ nhẫn.

| Loại nhiệm vụ | Người xin tham gia | Kết quả về làng | Bổ sung Hạ nhẫn AI |
|---|---|---|---|
| Truyện nội bộ A | A1 | Đúng làng | Có thể thêm 2 |
| Truyện nội bộ A | A1, A2 | Đúng làng | Có thể thêm 1 |
| Truyện nội bộ A | A1, B1 | B1 không đủ điều kiện | Cần điều chỉnh đội trước |
| Truyện liên làng | A1, B1 | Đủ điều kiện | Có thể thêm 1 |
| Truyện liên làng | A1, A2, B1 | Đủ điều kiện | 0 |
| Ngoài truyện liên làng | A1, B1 | Đủ điều kiện về làng | Không tự bù AI. Điều kiện xuất phát còn mở. |

Việc một người không đủ điều kiện nhận nhiệm vụ không làm họ biến mất khỏi khu chung. Ví dụ kiểm tra quan trọng là A1 và B1 vẫn nhìn thấy nhau ở cổng làng sau lần xin tham gia bị từ chối.

## Điều kiện nghiệm thu dự kiến

| Mã | Thử trên dữ liệu mẫu | Điều cần quan sát | Khác biệt trong bản thử cũ |
|---|---|---|---|
| Q01 | Lần lượt cho ra cả năm kết quả, thử giấy lại sau đăng nhập | Hỏa cháy, Phong tách, Lôi nhăn, Thổ vụn, Thủy ướt. Không đổi sau khi học hệ khác | [ui.js](../ban-thu/ui.js) cho tự chọn và đổi hệ. |
| Q02 | Đổi làng A sang B khi đã chọn gia tộc chỉ thuộc A | Xóa lựa chọn sai, nhập học đúng làng B | [game.js](../ban-thu/game.js) tạo nhân vật có sẵn. |
| Q03 | Hai gia tộc khác nhau, cùng thiên hướng | Kiểm tra riêng di truyền, học bí thuật và luyện tập. Cần duyệt từng điều kiện | [data.js](../ban-thu/data.js) dùng chung danh sách thuật. |
| Q04 | Luyện chakra, thể thuật, phân thân, biến thân, thế thân, kunai và shuriken. Thử trượt rồi đỗ | Chỉ đỗ mới nhận băng trán, hạng và nhiệm vụ Hạ nhẫn | [game.js](../ban-thu/game.js) tính hạng theo bước truyện. |
| Q05 | Chạy các hàng hợp lệ trong bảng trên | Số người thật cộng AI khi bù đủ là ba, có một thầy riêng. Ngoài truyện chưa cho bù | [tick.js](../ban-thu/tick.js) chỉ mô phỏng đồng hành cục bộ. |
| Q06 | Chuyển tổ A1, B1 từ nội bộ sang liên làng | Đổi quyền nhận nhiệm vụ, giữ khả năng gặp nhau. Thử cả trường hợp một làng không thuộc danh sách | [data.js](../ban-thu/data.js) chưa có quyền theo làng. |

## Đề xuất kiến trúc để duyệt ở bước 06

- **Máy người chơi** dùng Godot 4.x, GDScript và sprite 2D. So thao tác cảm ứng và bàn phím. Kiểm tra xuất bản thử cho web, Android, iOS và Windows trước khi cam kết. Cần máy Mac với Xcode để kiểm chứng bản iOS.
- **Máy chủ** nhận ý định qua WebSocket bảo mật. Máy chủ xác nhận vị trí, quyền tham gia, tài nguyên đã tiêu và kết quả. Máy người chơi chỉ nhận dữ liệu được phép hiển thị. Trước lần thử giấy, máy chủ không gửi thiên hướng cho giao diện.
- **Lưu trữ** dự kiến dùng PostgreSQL. Tạo một nhân vật và thiên hướng trong cùng lần lưu. Khi người chơi gửi lại yêu cầu sau mất mạng, kiểm tra mã thao tác trước khi tạo mới hoặc cấp thưởng.
- **Chọn Go hay Node.js** sau khi chốt số người cùng lúc, số người thường gặp trong một khu và ngân sách. Đề xuất thử Node.js trước vì có sẵn môi trường kiểm thử JavaScript. Đo độ trễ của nhóm đông và chi phí trước khi cân nhắc Go. Không vận hành cả hai chỉ để so tên công nghệ.
- **Tình huống ưu tiên đề xuất** là hai máy vào cùng khu, cùng tham gia một nhiệm vụ hợp lệ. Một máy mất kết nối rồi trở lại. Đối chiếu tiến độ và phần thưởng chỉ được ghi một lần. Cách này kiểm tra rủi ro online sớm, đổi lại ít thời gian làm thêm bản đồ trong mốc đầu.

## Điều cần hỏi tiếp

Đợt thử đầu tiên cần bao nhiêu người cùng online trong toàn thế giới? Tách con số này khỏi số người nhìn thấy ở một khu và ba chỗ Hạ nhẫn trong tổ. Chưa có căn cứ để báo chi phí hay ngày mở máy chủ.
