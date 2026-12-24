---
name: performance-optimization
description: "Dùng cho dự án game ninja 2D khi cần đo và tối ưu tốc độ khung hình, bộ nhớ và mạng."
---

# 31 · Performance Optimization

## Vai trò và phạm vi

Đo và tối ưu tốc độ khung hình, bộ nhớ và mạng. Áp dụng trong phạm vi đã duyệt ở [hồ sơ yêu cầu](../../../tai-lieu/YEU-CAU.md).

## Quy trình

1. Chốt thiết bị, kích thước, phiên bản, số người, thời lượng và kịch bản. Tách chi phí máy người chơi với máy chủ.
2. Đo thời gian khung hình, bộ nhớ, độ trễ và dữ liệu truyền ở trung vị và phân vị 95. Ghi cả lúc tải khu và lúc đánh đông.
3. Tìm phần tốn nhất, thay từng yếu tố khi được phép rồi đo lại cùng điều kiện. Đối chiếu độ đúng và chất lượng hình ảnh.

## Tiêu chuẩn chất lượng

Mọi kết luận có số đo trước sau. Không ngoại suy thiết bị thật từ cửa sổ giả lập.

## Kiểm thử

Lặp vào và rời khu, chạy lại trên máy cấu hình thấp và xem bộ nhớ có trở về mức ổn định sau khi dừng hiệu ứng.

## Phối hợp và bàn giao

Gửi bảng đo, giới hạn, thay đổi và cách quay lại cho 01, 20, 21, 25, 26. Tra số hiệu trong [bảng phân công](../../../tai-lieu/BO-KY-NANG.md). Ghi rõ phần đã kiểm và phần còn chờ.
