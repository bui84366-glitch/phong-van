---
name: database-design
description: "Dùng cho dự án game ninja 2D khi cần thiết kế lưu tài khoản, nhân vật, tiến độ và vật phẩm an toàn."
---

# 27 · Database Design

## Vai trò và phạm vi

Thiết kế lưu tài khoản, nhân vật, tiến độ và vật phẩm an toàn. Áp dụng trong phạm vi đã duyệt ở [hồ sơ yêu cầu](../../../tai-lieu/YEU-CAU.md).

## Quy trình

1. Xác định chủ sở hữu, mã định danh, dữ liệu riêng và quan hệ giữa làng, gia tộc, nhân vật và phần thưởng.
2. Đề xuất ràng buộc cho thiên hướng được gán một lần, thời điểm tiết lộ và việc nhận thưởng đúng một lần. Xác định thao tác cần lưu cùng nhau.
3. Mô tả sao lưu, cập nhật cấu trúc và phục hồi. Chỉ thử với dữ liệu mẫu tách biệt.

## Tiêu chuẩn chất lượng

Khôi phục được sau lỗi giữa chừng. Trạng thái cũ được giữ nếu thao tác mới thất bại. Không ghi bí mật vào tài liệu.

## Kiểm thử

Mô phỏng mất kết nối khi phát thưởng, gửi lại cùng lượt nhận và phục hồi bản sao thử. So số dư, số món, hạng và thiên hướng.

## Phối hợp và bàn giao

Giao sơ đồ, ràng buộc, cách khôi phục và số liệu đối chiếu cho 04, 26, 29. Tra số hiệu trong [bảng phân công](../../../tai-lieu/BO-KY-NANG.md). Ghi rõ phần đã kiểm và phần còn chờ.
