# Vẽ lại hình · mẫu chờ duyệt

Trạng thái ngày 25/12/2026: **chờ chủ dự án duyệt, chưa đưa vào game**. Vẽ hàng loạt chỉ bắt đầu sau khi duyệt mẫu.

- [Theo dõi vẽ lại ảnh](THEO-DOI.md)
- [Chủ dự án chọn ảnh, vòng 1](chon-anh-vong-1.md) và [vòng 2](chon-anh-vong-2.md)
- [Báo mốc sân chơi ec2ac52](bao-moc-ec2ac52.md)
- [Xem nhanh mười hiệu ứng](hieu-ung/xem.png). Mỗi hàng là 12 khung của một hiệu ứng, từ trên xuống: gọi bóng, tan bóng, đổi chỗ, lao chung, va chạm cuối, cầu lửa, va đập, dòng sét, lưỡi gió, hồi thiên.

Mỗi bảng 1024 × 768, 4 × 3 khung, ô 256. Tất cả vẽ mới bằng [ve.py](hieu-ung/ve.py), không lấy hình từ phim hay game. Chạy lại: `python ve.py goi_bong tan_bong`. Mẫu sóng (`song_du`) trong mã chưa đạt nên không kèm hình.

[Trang chọn ảnh](trang-chon-anh/index.html) là công cụ đã dùng để chủ dự án bấm chọn. Tệp `lua-chon-lan-1.json` và `tra-loi-lan-2.json` là lựa chọn gốc. Ảnh thu nhỏ không lưu, chạy `dung.py` và `khac.py` để tạo lại.
