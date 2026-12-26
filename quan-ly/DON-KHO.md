# Đã dọn gì và giữ lại gì?

[Trang chính](../README.md) · [Mục lục tất cả tệp](tra-cuu/README.md) · [Tra tài nguyên](../tai-nguyen/TRA-NHANH.md)

## Mốc đối chiếu ngày 26/12/2026

Trước khi sắp xếp, [d6229dc](https://github.com/bui84366-glitch/phong-van/tree/d6229dc) có 2.567 tệp Git theo dõi. Khi cần lấy lại một ghi chú, mở đúng tệp tại mốc này rồi so với bản hiện tại. Tránh khôi phục đè cả kho.

| Phạm vi | Kết quả | Cách xử lý |
|---|---|---|
| Trang chính và bản đồ lỗi | Nhiều lối lặp vào B18, nhóm ảnh, phối đồ, mẫu cũ. Một số dòng vẫn yêu cầu duyệt mẫu 04. | Gộp đường dẫn theo việc. Tách hướng dẫn chơi, sửa lỗi, tra tài nguyên và lịch sử. Giữ đích cũ. |
| Nhân vật | Danh sách tên riêng dừng ở 50, các nhóm sau nằm rải rác. | [Tra 01–117](../tai-nguyen/nhan-vat/README.md) theo số, tên, hồ sơ và PNG. Giữ riêng bản đục, bản trong và nguồn. |
| Bộ nhớ đệm tại máy làm việc | 12 tệp do Godot tạo cho sáu đường dẫn cũ trong `res://hinh/`. Không còn nguồn ở các đường này. | Đối chiếu mã đường dẫn và tất cả tệp nhập. Chuyển riêng 6.973.117 byte ra khỏi thư mục làm việc để có thể hoàn tác. Không có trong Git. Giữ phông chữ đang dùng ở `res://chu/`. |
| Tệp Git theo dõi | Không có tệp rỗng. Chưa có bằng chứng để bỏ một nguồn, bản thử, giấy phép, tệp nhập hoặc khung động tác. | Không xóa tệp dự án. Không di chuyển đường dẫn mà game, trình duyệt hoặc danh mục đang dùng. |

## Vì sao giữ các tệp giống nhau?

So theo mã nội dung của Git, có 111 nhóm giống nhau. Xóa theo mã trùng sẽ bỏ nhầm 114 đường dẫn.

- 110 cặp có một bản nằm trong Godot. Bản còn lại ở `tai-nguyen` (101), `bo-tai-nguyen` (5), `ban-thu` (3) và `game` (1). Godot đóng gói từ thư mục riêng. Thư viện gốc và các bản thử cần mở độc lập.
- Năm ảnh `00.png` giống nhau ở [năm chuỗi hiệu ứng](../bo-tai-nguyen/hieu-ung/frames/) thuộc nhóm giấy aqua, dust, flame, storm, wind. Mỗi chuỗi cần bắt đầu đủ số khung.
- Tệp ít liên kết vẫn có thể được ghép tên khi chạy, mở từ hệ điều hành, dùng trong kiểm thử hoặc giữ để so phiên bản. Không dùng số liên kết làm lý do duy nhất để xóa.

## Khi dọn lần tới

1. Ghi mốc Git và phạm vi. Kiểm cả tệp ẩn, tệp bị bỏ qua và thay đổi chưa lưu.
2. Tìm đường dẫn trực tiếp, tên ghép từ mã, tệp nhập, nguồn sinh, danh mục, ghi công, giấy phép và tài liệu cũ. Xem riêng gói Godot, web và gói nguồn.
3. Thử bỏ ở bản sao trước. Nếu chưa chứng minh được là thừa, ghi lý do giữ và để nguyên vị trí.
4. [Lập mục lục và kiểm bàn giao](../kiem-thu/README.md), chạy phép thử tương ứng từ bản sạch, đối chiếu liên kết cũ và ảnh gốc. Chỉ lưu đúng phạm vi đã thử. [Cách phục hồi từng mốc](../kiem-thu/LUU-GIT.md).
