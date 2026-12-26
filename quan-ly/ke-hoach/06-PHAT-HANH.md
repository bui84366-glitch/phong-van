# 06 · Kiểm thiết bị, mở thử và vận hành

[Kế hoạch](README.md) · [Chơi chung](05-CHOI-CHUNG.md) · [Hướng dẫn kiểm](../../kiem-thu/README.md) · [Báo cáo](../TEST_REPORT.md) · [Lỗi](../BUGS.md)

Bắt đầu kiểm thiết bị từ hai bài đầu. Lặp lại với bản có tổ và bản dự kiến phát hành. Thứ tự làm việc đề xuất bám [quyết định sản phẩm](../../game/QUYET-DINH.md) ưu tiên web trên máy tính và điện thoại, sau đó đóng gói ứng dụng. Chạy Godot trên Windows để kiểm nội bộ không thay đổi ưu tiên đó.

## Thiết bị và trải nghiệm

- [ ] Q01 · Chốt danh sách máy, hệ điều hành, trình duyệt, kích thước, tốc độ mạng và ngưỡng chấp nhận cho thời gian vào sân, khung hình, bộ nhớ, độ trễ. Ghi ngưỡng đã duyệt trước khi kết luận đạt.
- [ ] Q02 · Xuất web, vào bằng phiên mới và tải lại giữa buổi. Kiểm tải tệp, lưu, bật tiếng sau thao tác đầu, đổi thẻ, mất mạng và cập nhật bản mới.
- [ ] Q03 · Trên điện thoại mở web nằm ngang. Thử xoay màn, thanh trình duyệt, vùng khuyết, bàn phím ảo và hai ngón. Đi từ tạo người đến cộng điểm mà không dùng chuột.
- [ ] Q04 · Với ứng dụng Windows, thử cài sạch, nâng cấp, đổi kích thước cửa sổ, độ phóng chữ và gỡ. Xác minh hồ sơ được giữ hoặc xóa đúng lựa chọn.
- [ ] Q05 · Với Android, thử thiết bị cấu hình thấp và màn dài. Gọi điện, khóa máy, đổi mạng, quay lại rồi chơi tiếp. Đo pin và bộ nhớ khi lặp cảnh.
- [ ] Q06 · Với iPhone, kiểm vùng an toàn, cử chỉ cạnh, mất tiếng khi chuyển ứng dụng, khôi phục âm, bộ nhớ và tiếp tục sau khi hệ điều hành đóng game.
- [ ] Q07 · Rà toàn bộ chuỗi tiếng Việt có dấu, tên dài, tương phản và cỡ chữ. Tắt âm và bỏ màu để kiểm dấu cảnh báo, hồi chiêu và mục tiêu vẫn phân biệt được.
- [ ] Q08 · Quan sát người chơi mới làm K03–K07 và một nhiệm vụ liên làng. Ghi chỗ kẹt, thời gian, lần hỏi và lý do dừng. Sửa một vấn đề rồi thử lại cùng điều kiện.
- [ ] Q09 · Đo trận Hắc Vân với một người và tổ theo [bộ câu hỏi trải nghiệm](../../game/LO-TRINH.md). Ghi thời gian, số lần né, lượng hồi phục, khả năng qua của người chơi miễn phí và mức chênh giữa làng.

## Chất lượng và sức tải

- [ ] Q10 · Tạo bộ kiểm lặp trên bản sạch gồm mục lục, mã tệp, liên kết, ảnh, luật JavaScript, Godot, buổi học, xem lớp, sân luyện, phân thân và âm thanh. Lưu phiên bản công cụ cùng kết quả từng bộ.
- [ ] Q11 · Giao người kiểm độc lập thử lộ trình chính trên bản đóng gói. Ghi mã lỗi, máy, bước tái hiện, kỳ vọng, thực tế, mức ảnh hưởng, người sửa và bằng chứng kiểm lại.
- [ ] Q12 · Tăng tải từ hai máy lên một tổ, một khu, nhiều khu và năm làng. Đo trễ trung vị và phân vị 95, lỗi lưu, số lần mất kết nối, bộ nhớ, lưu lượng và chi phí theo mức tải.
- [ ] Q13 · Thử dồn người vào học viện, cùng đánh trùm, gọi đủ bóng và đổi khu khi đầy. Đo cả máy người chơi lẫn máy chủ. Đối chiếu số người thấy được với ngưỡng đã duyệt.
- [ ] Q14 · Kiểm mục tiêu hơn 1.000 người thật đồng thời toàn thế giới. Đếm mỗi người đang chơi một lần. Ghi riêng mô phỏng, bạn máy, phiên trùng và người thật. Chỉ công bố con số có phép đo tương ứng.
- [ ] Q15 · Ngắt kết nối, tạm dừng nơi lưu, khởi động lại, phục hồi bản sao và kiểm khoản giao dịch đang dở. Đo thời gian phục hồi, số bản ghi thiếu và đối soát sổ đồ độc bản.
- [ ] Q16 · Rà quyền truy cập, thông tin cá nhân, thời hạn lưu, xóa hoặc khôi phục tài khoản, nhật ký và công cụ quản trị. Xác minh bản tải về không mang khóa dịch vụ hoặc dữ liệu người thử.

## Trước và sau khi mở thử

- [ ] R01 · Lập danh sách mọi hình, chữ, tên, thoại, nhạc, hiệu ứng, phông chữ, thư viện và dữ liệu đi cùng bản phát hành. Ghi nguồn, giấy phép, ghi công và quyền sử dụng. Giữ tài liệu tham khảo ngoài bản phát hành nếu chưa có quyền.
- [ ] R02 · Chốt tên phát hành, lứa tuổi, phạm vi quốc gia, điều khoản, quyền riêng tư, báo cáo người chơi và quy trình hỗ trợ. Rà riêng trẻ vị thành niên, nạp tiền, tỉ lệ quay và chính sách từng nền tảng trước khi bật tính năng liên quan.
- [ ] R03 · Chốt phạm vi từng đợt thử, số người, thời gian, trần chi phí, người trực và điều kiện dừng. Chủ dự án duyệt riêng trước khi mua dịch vụ hoặc công bố.
- [ ] R04 · Tạo bản ứng viên từ mã Git đã kiểm. Ghi phiên bản, mã tệp, hướng dẫn cài và thay đổi. Tách ZIP nguồn với gói thực thi. Kiểm cài mới, nâng cấp và khả năng quay về bản trước.
- [ ] R05 · Diễn tập bản lỗi sau nâng cấp. Đóng nhận phiên mới, lưu trạng thái, phục hồi dữ liệu, quay lại phiên bản tương thích và xác minh hồ sơ, tổ, phần thưởng. Ghi người quyết định dừng mở.
- [ ] R06 · Mở thử kín theo phạm vi đã duyệt. Đo tỉ lệ tới bài 2, tới tốt nghiệp, rời hàng chờ, lỗi mở lại và chi phí. Thu phản hồi có sự đồng ý, không công khai dữ liệu người chơi.
- [ ] R07 · Sửa và kiểm lại tất cả lỗi chặn tiến độ, mất dữ liệu, nhân đôi, sai quyền hoặc không vào được. Ghi các lỗi còn lại, phương án xử lý và người chấp nhận rủi ro.
- [ ] R08 · Đối chiếu từng mục bắt buộc với bằng chứng. Đánh dấu phần hoãn, lý do và mốc xem lại. Chỉ mở rộng khi người phụ trách xác nhận chất lượng và chủ dự án đồng ý.
- [ ] R09 · Sau mở, theo dõi đăng nhập, lưu lỗi, trễ, chi phí, giao dịch bất thường và yêu cầu hỗ trợ. Thử khôi phục định kỳ, công bố lịch bảo trì và ghi thay đổi mỗi phiên bản.
- [ ] R10 · Tổng kết mỗi đợt bằng số liệu và lỗi còn mở, cập nhật lại ưu tiên, giữ lịch sử quyết định và bắt đầu lượt kiểm kế tiếp từ bản sạch.
