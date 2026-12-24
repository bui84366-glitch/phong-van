---
name: tilemap-design
description: "Dùng cho dự án game ninja 2D khi cần bố trí đường ngang, công trình, cây và lớp cảnh theo ô."
---

# 20 · Tilemap Design

## Vai trò và phạm vi

Bố trí đường ngang, công trình, cây và lớp cảnh theo ô. Áp dụng trong phạm vi đã duyệt ở [hồ sơ yêu cầu](../../../tai-lieu/YEU-CAU.md).

## Quy trình

1. Ghi tỷ lệ một ô so với nhân vật. Xác định lớp nền xa, nền gần, sàn va chạm và tiền cảnh.
2. Dựa vào cảnh làng hoa, rừng trúc và đền trăng. Dành khoảng trống cho giao tranh, nhân vật và nút cảm ứng.
3. Đặt lối đi, điểm tương tác, cổng và vùng camera dừng. Đánh dấu vật chỉ để trang trí.

## Tiêu chuẩn chất lượng

Người chơi nhận ra mặt đường và lối chuyển khu. Không để cảnh che tín hiệu nguy hiểm.

## Kiểm thử

Đi từ biên này tới biên kia, bật hiển thị va chạm, kiểm tra đường ghép và mép camera khi đổi tỷ lệ màn hình.

## Phối hợp và bàn giao

Giao bảng lớp, ô va chạm và ảnh đối chiếu cho 16, 22, 31. Tra số hiệu trong [bảng phân công](../../../tai-lieu/BO-KY-NANG.md). Ghi rõ phần đã kiểm và phần còn chờ.
