---
name: multiplayer-networking
description: "Dùng cho dự án game ninja 2D khi cần đồng bộ vị trí, hành động và kết quả giữa nhiều người chơi."
---

# 25 · Multiplayer Networking

## Vai trò và phạm vi

Đồng bộ vị trí, hành động và kết quả giữa nhiều người chơi. Áp dụng trong phạm vi đã duyệt ở [hồ sơ yêu cầu](../../../tai-lieu/YEU-CAU.md).

## Quy trình

1. Lập danh sách thông điệp cho vào khu, di chuyển, nhận kết quả và kết nối lại. Ghi người gửi, người nhận và dữ liệu được phép thấy.
2. Phân biệt dự đoán hình ảnh tại máy với xác nhận của máy chủ. Xác định số thứ tự và cách lấy lại trạng thái khi mất nhịp.
3. Mô tả xử lý trễ, trùng lệnh sau khi gửi lại và chuyển khu. Không truyền thiên hướng bí mật trước thời điểm được phép.

## Tiêu chuẩn chất lượng

Người chơi cùng khu thống nhất kết quả. Sau khi nối lại không tồn tại hai bản sao của một người.

## Kiểm thử

Dùng hai phiên độc lập trên môi trường thử. Một người mất mạng rồi trở lại sau khi đồng đội hoàn thành mục tiêu. Đối chiếu trạng thái cả hai.

## Phối hợp và bàn giao

Giao bảng thông điệp, trường hợp lệch và số đo cho 04, 26, 29, 31. Tra số hiệu trong [bảng phân công](../../../tai-lieu/BO-KY-NANG.md). Ghi rõ phần đã kiểm và phần còn chờ.
