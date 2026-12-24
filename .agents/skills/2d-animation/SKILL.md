---
name: 2d-animation
description: "Dùng cho dự án game ninja 2D khi cần lập nhịp đứng, chạy, nhảy, đánh, trúng đòn và kết ấn."
---

# 19 · 2D Animation

## Vai trò và phạm vi

Lập nhịp đứng, chạy, nhảy, đánh, trúng đòn và kết ấn. Áp dụng trong phạm vi đã duyệt ở [hồ sơ yêu cầu](../../../tai-lieu/YEU-CAU.md).

## Quy trình

1. Nhận bảng khung và thời gian từ điều khiển, chiến đấu. Đánh dấu chân chạm đất, vung tay, trúng đòn và hồi thế.
2. Đặt thời lượng từng khung, quy tắc lặp và điều kiện chuyển động tác. Gắn sự kiện âm thanh, hiệu ứng theo thời gian.
3. So hướng nhìn và tiếp xúc chân với quỹ đạo thực, kể cả khi động tác bị ngắt.

## Tiêu chuẩn chất lượng

Chuyển động rõ ở kích thước chơi. Việc lặp khung hình không làm phát sinh đòn đánh mới.

## Kiểm thử

Xem chậm và tốc độ thực ở 30, 60 khung mỗi giây. Đổi hướng giữa cú nhảy và chịu đòn khi đang kết ấn.

## Phối hợp và bàn giao

Giao dòng thời gian, điểm đặt hiệu ứng và đoạn cần sửa cho 09, 10, 21, 23. Tra số hiệu trong [bảng phân công](../../../tai-lieu/BO-KY-NANG.md). Ghi rõ phần đã kiểm và phần còn chờ.
