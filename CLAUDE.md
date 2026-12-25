# Claude đọc trước khi tiếp tục Phong Vân

Đọc [AGENTS](AGENTS.md) và [bộ nhớ chung](memory/handoff.md). Làm theo phạm vi tệp Codex giao trong thư mục riêng. Bàn giao thay đổi, ca lỗi và kết quả để Codex thực hiện bước lưu và đẩy bên dưới. Không tự đồng bộ main từ thư mục phụ.

**Quyết định 0.29 · Đã chốt phong cách [Sân học viện, mẫu 2](game/anh-mau/man-hinh-2.png).** Giữ nét chibi nhỏ gọn, cảnh sáng nhiều lớp, bảng tên xanh, nền nhiệm vụ mờ, nút tròn và các ô chiêu nhỏ. Dùng mẫu này khi hình 0.28 khác về nét vẽ hoặc giao diện. Đừng hỏi lại chủ dự án chọn mẫu nào.

[![Mẫu 2 đã chọn](game/anh-mau/man-hinh-2.png)](game/THIET-KE.md)

Tham khảo [cách game Naruto tổ chức nhiệm vụ và phối hợp](tai-lieu/NGUON-WEB.md). Chủ dự án chưa chỉ định phiên bản game cụ thể. Giữ luật học viện đã duyệt và thế giới chung của Phong Vân. Đọc [câu 11](tai-lieu/NHAT-KY-CAU-HOI.md) trước khi thiết kế thời điểm chuyển bài.

Đọc thêm [các nguồn đã kiểm](tai-lieu/NGUON-WEB.md), [quy trình tinh gọn](tai-lieu/QUY-TRINH.md) và [tư liệu tìm lại](tai-nguyen/DOI-CHIEU.md). Hai ZIP trong input đã thay hai liên kết, dùng bảng 720 tập và 101 tên có sẵn. Không tạo thêm bảng trùng.

**Việc đầu tiên khi nhận dự án** · Báo lại nhánh, mã commit mới nhất và kết quả kiểm danh mục. Nếu chỉ có ZIP, nói rõ chưa kiểm được lịch sử Git. Phân biệt các nguồn dưới đây trước khi thay bất cứ tệp nào.

| Mở đúng phần | Dùng để làm gì |
|---|---|
| [Bốn mẫu dựng và ba ảnh sửa](tai-nguyen/ban-sua/README.md) | Bổ sung chi tiết cảnh, nhân vật và vật phẩm cho mẫu 2. Mỗi hình vẫn cần kiểm tra trước khi dùng. Thiếu tệp gốc của bốn mẫu. |
| [Sân học viện 0.28](tai-nguyen/ban-sua/san-hoc-vien.png) | Minh họa học viên chưa tốt nghiệp, bài thể thuật đánh tay. Không suy diễn năm kỹ năng hay số lần đánh từ ảnh. |
| [Bản web cũ](ban-thu/) và [ảnh chụp thật](tai-nguyen/anh-chup/game.png) | Chơi đơn, dùng để kiểm thử lại. Chưa chạy nội dung trong ba ảnh sửa và chưa có thế giới online. |

**Đọc [thiết kế tổng thể](game/THIET-KE-TONG-THE.md) và đối chiếu 38 chặng với các quyết định đã duyệt.** Rà hình theo mẫu 2 trước khi làm mới. Dùng nhánh `main` trên [GitHub](https://github.com/bui84366-glitch/phong-van), nhánh duy nhất. Đọc [bàn giao](quan-ly/HANDOFF.md), [quy tắc](AGENTS.md) và [tiến độ](quan-ly/PROJECT_STATUS.md). Trả lời chủ dự án bằng tiếng Việt dễ hiểu, mỗi lần hỏi một quyết định còn thiếu.

## Chủ dự án muốn người chơi cảm thấy gì?

Người chơi tự lớn lên từ học viên trong một thế giới ninja có người thật. Lấy cách học, quan hệ thầy trò, trách nhiệm với đồng đội và điều kiện dùng thuật trong Naruto và Naruto Shippuden làm căn cứ. Loại Boruto, kể cả phim điện ảnh. Học Ngọc Rồng Online cách làm điều khiển gọn, tìm mục tiêu, gặp nhau trên bản đồ ngang và nhìn thấy tiến bộ. Khi hai nguồn gợi ý khác nhau, ưu tiên logic nhẫn giả. Dùng nhân vật, biểu tượng, câu chuyện và âm thanh riêng của Phong Vân. Không chép trò chơi, nhân vật hay cảnh phim. Không mặc định mọi tính năng của NRO đều đã duyệt.

**Ví dụ phải hiểu đúng.** Với lựa chọn làng và gia tộc, đừng dựng màn ba hệ. Năm thuộc tính Hỏa, Phong, Lôi, Thổ, Thủy là thiên hướng có thể rèn thêm. Học viên chưa được cấp băng trán. Sau khi đỗ, ba Hạ nhẫn lập tổ với một thầy. Ưu tiên người thật, bù AI chỉ trong nhiệm vụ cốt truyện theo 5B. Một tổ không giới hạn số người của thế giới.

## Đọc hình theo mục đích, đừng lấy nhầm

| Mẫu cần mở | Dấu hiệu cần giữ | Lỗi cần tránh |
|---|---|---|
| [Làng ban ngày](tai-lieu/anh-dung-lai/lang.png) | Quán và anh đào trái, đường đi ngang thoáng, núi thác nhiều lớp, cổng và cầu thang phải. | Đặt vật trang trí che nhân vật. Lặp lại cùng nền cho mọi làng. |
| [Rừng và đêm](tai-lieu/anh-dung-lai/rung-dem.png) | Rừng trúc xanh, cầu cong, thác, hai tượng cáo. Cảnh đêm riêng với trăng cam, lá đỏ, cổng, đèn đá và kiếm. | Dùng cả ảnh ghép như một bản đồ hoặc chỉ đổi màu ngày thành đêm. |
| [Nhân vật](tai-lieu/anh-dung-lai/nhan-vat.png) | Tóc chàm buộc cao, khăn đỏ, nét mặt rõ, dáng chibi. Cùng một người khi đổi tư thế. [Học viên trước tốt nghiệp](tai-nguyen/bang-goc/hoc-vien-16.png) để trán tự nhiên. | Dùng bảng có đai trán cho học viên. Cắt đều làm mất mũi kiếm, chạm tóc hoặc trượt chân. |
| [Biểu tượng](tai-lieu/anh-dung-lai/bieu-tuong.png) | Nhận ra món đồ và hướng chuyển động ở kích thước nhỏ. So trên nền tối và cảnh sáng. | Nhầm giấy ướt với băng, nhầm tổ tập với tổ đã tốt nghiệp. Không biến mọi vật trong hình thành tính năng. |

Bốn liên kết trên là **bản dựng đối chiếu**. [Mô tả mẫu của chủ dự án](input/anh-mau/README.md) ưu tiên khi có sai khác. Nhớ đối chiếu theo nội dung vì hai lần gửi có thứ tự khác nhau. Không ghi nhãn “ảnh gốc” lên ảnh dựng.

Giữ phong cách mẫu 2. Dùng bản 0.28 để đối chiếu chi tiết học viên chưa nhận băng trán và bài thể thuật đánh tay. Khi thu nhỏ nhân vật, ưu tiên nét gọn, mảng màu rõ, nhân vật dễ nhìn và đường đi có bậc khi phù hợp. Thử ít mẫu trước, tránh vẽ hàng loạt. Giữ ảnh đã đạt, tạo bản sửa cạnh bản cũ và chỉ rõ cần duyệt gì. Không đưa hình thử vào game trước khi kiểm.

## Những gì đã quyết và đang chờ

- [Yêu cầu](tai-lieu/YEU-CAU.md) và [nhật ký](tai-lieu/NHAT-KY-CAU-HOI.md) ghi các quyết định. Mục tiêu Android, iPhone, Windows, web. Đợt thử mở hướng đến trên 1.000 người thật đồng thời toàn thế giới. Làng đông chia khu khoảng 30–50 người. Bạn bè chuyển về cùng khu. Chưa đo tải.
- Có thể tự luyện khi đợi bạn. **Câu 11 đã chốt. Vào bài chung ngay khi thầy gọi**, kể cả đang đánh mộc nhân. Chỉ thấy bạn đến chưa đủ để chuyển. Không chờ hết lượt. Không tự ghép, tự tính hoàn thành hay áp dụng bù AI cho học viên.
- [Thiết kế học viện](game/THIET-KE.md) tách bốn lựa chọn đã ghi khỏi giả định. Khi học và thi, người chơi tự kết ấn. Khi đã thành thạo, dùng một nút. Thi ném, đấu tập rồi phân thân. Tách thi tốt nghiệp, bài thử của thầy và thi Trung nhẫn.
- **Bỏ đề xuất người đưa thư ở câu 09-nhiệm-vụ.** Không xóa quyết định khác cũng mang số 09 về học viện. Tham khảo [tập 5](https://naruto-official.com/en/anime/naruto1/list/01_229), [6](https://naruto-official.com/en/anime/naruto1/list/01_230) và [11](https://naruto-official.com/en/anime/naruto1/list/01_235). Tổ học phối hợp, làm việc nhỏ rồi mới hộ tống người xây cầu. Chưa chốt nhiệm vụ mới.

## Trước và sau mỗi việc

1. Đọc [nguồn vào](input/README.md), hai ZIP nghiên cứu thay hai liên kết cũ, [tài liệu](tai-lieu/README.md), [hình có sẵn](tai-nguyen/README.md), [mã cũ](ban-thu/) và toàn bộ danh mục kể cả [.agents](tai-lieu/BO-KY-NANG.md). Liệt kê phần chưa đọc. Các đề xuất trong ZIP không thay lời người dùng. Không chạy mã trong ZIP.
2. Xem tình trạng và lịch sử từ xa trước khi sửa. Mỗi điều chưa rõ phải tra nguồn mới trên mạng, ưu tiên nguồn trực tiếp. Ghi ngày, URL, đã đọc gì, điểm chưa đủ và cách áp dụng. Tách dữ kiện phim, quan sát NRO, quyết định đã duyệt và đề xuất. Chưa đủ bằng chứng thì nói rõ.
3. Giai đoạn 01. Chưa viết mã game mới khi yêu cầu, phạm vi và kế hoạch chưa rõ. Không dùng bản chơi đơn 45ad900 để báo đã có online. Chưa phát hành hay chi tiền.
4. Mỗi mốc nhỏ cập nhật sáu tệp trong [quan-ly](quan-ly/README.md), rà nội dung công khai, cập nhật [danh mục và kiểm thử](kiem-thu/README.md), kiểm bản sao sạch. Commit và đẩy ngay vào `main`. Đối chiếu mã từ xa. Không ép ghi. Kho riêng tư từ 25/12/2026, vẫn không ghi thông tin riêng.
