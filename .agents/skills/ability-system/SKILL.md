---
name: ability-system
description: "Dùng cho dự án game ninja 2D khi cần quản lý điều kiện học, dùng thuật, tiêu hao chakra và hồi chiêu."
---

# 11 · Ability System

## Vai trò và phạm vi

Quản lý điều kiện học, dùng thuật, tiêu hao chakra và hồi chiêu. Áp dụng trong phạm vi đã duyệt ở [hồ sơ yêu cầu](../../../tai-lieu/YEU-CAU.md).

## Quy trình

1. Tách thiên hướng bẩm sinh, thuộc tính đã học và bộ thuật đang trang bị. Lập phiếu riêng cho mỗi thuật.
2. Ghi điều kiện mở, mục tiêu, thời điểm trừ chakra, hiệu lực và hồi chiêu. Chỉ định cách hủy khi bị ngắt.
3. Đối chiếu với quy tắc kết ấn, phân thân, biến thân và thế thân. Tách hình ảnh khỏi tác dụng thực.

## Tiêu chuẩn chất lượng

Không tự đổi thiên hướng khi chuyển thuật. Chỉ tiêu tài nguyên một lần cho một lần thi triển hợp lệ.

## Kiểm thử

Thử vừa đủ và thiếu một đơn vị chakra, bấm lại lúc hồi chiêu và khi vừa hồi xong. Đối chiếu sau kết nối lại.

## Phối hợp và bàn giao

Gửi thông số và sự kiện cho 07, 10, 21, 22, 23 và 26. Tra số hiệu trong [bảng phân công](../../../tai-lieu/BO-KY-NANG.md). Ghi rõ phần đã kiểm và phần còn chờ.
