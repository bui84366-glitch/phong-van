# 07 · Từ các cảnh thử đến một bản chơi được

[Thứ tự làm](README.md) · [Buổi học](01-BUOI-HOC.md) · [Hệ thống](03-HE-THONG.md) · [Chơi chung](05-CHOI-CHUNG.md) · [Phát hành](06-PHAT-HANH.md)

Rà ngày 26/12/2026 trên 80df5c3. Đây là các việc bổ sung để nối các phần cũ. Mã M dùng theo mốc trong bảng tổng. Không phải đợi xong phần 06 mới làm phần này.

## Bằng chứng và khoảng trống

| Đã kiểm trong kho | Điều còn phải chứng minh |
|---|---|
| [Cấu hình](../../godot/project.godot) chọn san_thu.tscn. [Thư mục cảnh](../../godot/canh/) có năm tệp tscn, gồm cả sân âm. Có bốn lối thử Windows. | Người mới mở đúng buổi học từ bản phân phối, thoát rồi tiếp tục mà không phải chọn tệp lệnh. |
| [Buổi học](../../godot/canh/buoi_hoc.gd) kết bằng lời hẹn giữ lá. [36 hồ sơ](../TEST_REPORT.md#04394--26122026) đã qua thử dữ liệu Linux. | Chưa chứng minh thao tác thật trên Windows, chuyển từ bài 2 sang 3, lưu trình duyệt hoặc nâng cấp hồ sơ. |
| [Luật](../../godot/luat/) có phân thân và thi học thuật. [Bài thử](../../godot/thu/) có kiểm hồ sơ và khôi phục. | Chưa có bằng chứng vòng S34 xuyên cảnh hoặc kết quả thi từ nhiều máy thật. |
| Trong tệp Git của Godot chưa thấy export_presets.cfg hoặc mã GDScript dùng MultiplayerPeer, WebSocketPeer hay @rpc. | Cần quy trình xuất lặp lại và phép thử kết nối thực. Tìm tên trong kho không xác định tình trạng dịch vụ bên ngoài. |
| [117 mẫu](../../tai-nguyen/nhan-vat/KIEM-01-117.md) và [âm thanh 38 chặng](../../tai-nguyen/am-thanh/38-CHANG.md) có danh mục. | Phải chỉ được cảnh nào nạp tệp nào, còn thiếu động tác nào và quyền phân phối từng tệp. |

## Mở đúng trò chơi và giữ tiến độ

Claude phụ trách mã và cấu hình. Codex giữ bảng phiên bản và bộ dữ liệu thử. Người kiểm độc lập chạy trên bản xuất sạch.

- [ ] M01 · Sau K01, lập bảng cảnh khởi động cho bản thử nội bộ và bản người chơi. Giữ bốn lối thử. Xuất bản người chơi mở vào tạo mới hoặc tiếp tục. Người mới vào được lớp mà không biết tên tệp.
- [ ] M02 · Sau M01, lưu cấu hình xuất web không chứa khóa, ghi bản Godot, mẫu xuất và lệnh dựng. Dựng hai lần từ thư mục sạch, phục vụ qua HTTP cục bộ, kiểm toàn bộ tệp tải thành công và vào cùng cảnh. Rà danh sách tệp trước khi chia sẻ.
- [ ] M03 · Sau M02 và K04, thử cho phép rồi chặn bộ nhớ trang, đóng mọi thẻ và quay lại cùng địa chỉ. Khi không lưu bền được, cảnh báo trước lúc chơi và không báo lưu thành công. Kiểm riêng trường hợp đổi địa chỉ hoặc xóa dữ liệu trang.
- [ ] M04 · Trước H01 hoặc đổi cấu trúc lưu, giữ hồ sơ mẫu bản cũ ở hai bạn, chín đòn và sau cộng điểm. Ghi phiên bản dữ liệu, nâng từng mẫu hai lần, so làng, tộc, điểm và cờ thưởng. Bản cũ gặp dữ liệu mới phải dừng ghi an toàn.
- [ ] M05 · Sau K07 và M04, nối trả bài 2 → nhận bài 3 → thử lại → qua bài → mở bài 4. Đóng ở mỗi ranh giới rồi vào lại. Chỉ một mục tiêu đang hoạt động, không được nhận lại điểm. Phần giữ lá theo H03.

## Ghép nhiệm vụ, tài nguyên và tiến độ

Claude làm luồng chơi. Codex lập bảng liên kết và kiểm tệp. Người kiểm chạy lại từ đầu và từ hồ sơ giữa chừng.

- [ ] M06 · Trước S15, ghi cho một nhiệm vụ mã người giao, điều kiện mở, bản đồ, đích, điều kiện thất bại, điểm hồi, cờ trả và phần thưởng. Kiểm đích tồn tại, không tự khóa vòng và có lối về. Áp dụng lại cho từng P khi mở rộng.
- [ ] M07 · Sau S14 và S19, cho nhân vật gục trong lúc qua cổng hoặc nhặt đồ. Thử hồi sinh, bỏ dở và vào lại. Ghi quy tắc giữ hoặc mất đồ đã được duyệt trước khi so túi, vị trí, mục tiêu và quyền nhận thưởng.
- [ ] M08 · Trước ghép từng cảnh, lập bảng mã cảnh → vai và động tác → nền và va chạm → biểu tượng → hiệu ứng → âm → đường dẫn và quyền. Tách dùng chung, thiếu, tạm, đã duyệt. Thử tắt âm, che tên và xem trên màn nhỏ. Mỗi tệp thiếu có người xử lý, không vẽ lại tệp dùng chung.
- [ ] M09 · Sau H17 và S34, dùng hồ sơ không nạp đi từ P01 tới P02. Ghi cấp, thuật, tiền, vật phẩm bắt buộc, thời gian và nơi kiếm từng thứ. Thử tiêu hết tiền trước cổng. Phải còn cách đi tiếp hợp lệ. Lặp ở từng cổng chính và năm làng.
- [ ] M10 · Sau P34, kiểm ghi nhận kết thúc, quay lại thế giới, mở đúng phần hậu chiến và truy cập lại nhánh phụ theo điều kiện. Sau P38, tải lại từ kết thúc, so sổ nhiệm vụ và thưởng. Không dùng đề xuất D hoặc nhánh G làm điều kiện ngầm.

## Chứng minh chơi chung trước khi mở rộng

Claude phụ trách kết nối và dữ liệu. Người kiểm giữ bản ghi hai phía đã ẩn danh. Codex so với luật, chủ dự án duyệt mọi chi phí.

- [ ] M11 · Sau M02 và N01, thử một máy chủ cục bộ không giao diện và hai trình duyệt độc lập. So WebSocket với phương án phù hợp khác theo khả năng trình duyệt, độ trễ và công triển khai. Ghi lựa chọn trước N06. Mỗi máy thấy đúng một người còn lại.
- [ ] M12 · Sau N07, gửi lại yêu cầu trả bài khi mất phản hồi, đổi thứ tự hai yêu cầu và mở cùng hồ sơ ở hai thẻ. Ghi mã thao tác, phiên, lần ghi và số dư. Máy chủ chỉ cấp một thưởng, hai phía đồng ý sau kết nối lại.
- [ ] M13 · Sau M12, chạy bản web cũ trong một thẻ khi máy chủ đổi phiên bản. Kiểm thông báo tải lại, ngăn ghi sai định dạng và tiếp tục đúng nhiệm vụ. Lặp khi quay về bản tương thích trước R05.
- [ ] M14 · Sau N10 và S16, cho tổ thiếu một người ở cổng liên làng. Thử thiếu giấy cử đi, có bạn máy khi luật cho phép, người thật vào thay và rớt mạng lúc trả. Ghi ai đủ điều kiện, ai giữ chỗ và ai nhận thưởng. Không dùng bạn máy để lấp kỳ thi T03.

## Quyền người chơi và vận hành

Chủ dự án chỉ định người phụ trách hỗ trợ trước thử kín. Người kiểm dùng tài khoản giả.

- [ ] M15 · Trước mở trò chuyện hoặc đăng ký công khai, thử từ báo cáo đến tiếp nhận, chặn, phản hồi và khiếu nại. Thử yêu cầu xóa tài khoản trong ứng dụng nếu có tạo tài khoản. So dữ liệu còn lại với chính sách lưu, kiểm không lộ thông tin người báo.
- [ ] M16 · Trước R06, gắn số liệu cho vào sân, lưu, chuyển khu và trả bài. Ghi độ trễ, lưu lượng, lỗi và mức sử dụng tài nguyên so với công suất. Với mỗi cảnh báo, ghi ngưỡng đã duyệt, người trực, cách ngừng nhận phiên và điều kiện mở lại. Diễn tập một lần ghi chậm trên dữ liệu giả.

## Căn cứ tra trên mạng ngày 26/12/2026

| Nguồn trực tiếp | Điều áp dụng và giới hạn |
|---|---|
| [Godot · Xuất web](https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_web.html) | WebAssembly, WebGL 2, lưu user:// phụ thuộc IndexedDB và hạn chế mạng trình duyệt. M02, M03, M11 phải kiểm trên máy đích. |
| [Godot · Máy chủ riêng](https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_dedicated_servers.html) | Có thể chạy với `--headless` cho M11. Giảm tài nguyên hình khi xuất máy chủ cần kiểm lại các phụ thuộc. Chưa cần thuê máy cho phép thử này. |
| [Android · Chất lượng ứng dụng](https://developer.android.com/docs/quality-guidelines/core-app-quality) | Q05 kiểm thêm treo giao diện và lỗi thoát ứng dụng. Áp dụng cho gói Android, không dùng kết quả web thay thế. |
| [Apple · App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) | Xem mục 1.2 và 5.1.1(v) cho nội dung do người dùng tạo và xóa tài khoản khi chuẩn bị bản iOS. Rà lại trước khi nộp. |
| [Google SRE · Monitoring Distributed Systems](https://sre.google/sre-book/monitoring-distributed-systems/) | Bốn nhóm số đo cho M16. Ngưỡng phải dựa trên tải thử của Phong Vân. |

Nguồn xác nhận nguyên tắc kỹ thuật. Thứ tự M01–M16 và cách thử là đề xuất cho dự án. Chưa có số đo để hứa ngày ra mắt, số người đồng thời hoặc giá vận hành.
