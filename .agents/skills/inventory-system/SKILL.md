---
name: inventory-system
description: "Dùng cho dự án game ninja 2D khi cần quản lý vật phẩm trong túi, trang bị và sử dụng."
---

# 14 · Inventory System

## Vai trò và phạm vi

Quản lý vật phẩm trong túi, trang bị và sử dụng. Áp dụng trong phạm vi đã duyệt ở [hồ sơ yêu cầu](../../../tai-lieu/YEU-CAU.md).

## Quy trình

1. Phân biệt loại vật phẩm, từng món riêng, số lượng, ô và chủ sở hữu. Liệt kê giới hạn đã duyệt.
2. Mô tả nhận, dùng, đổi đồ, tháo và hoàn tác nếu thất bại. Tính chỉ số từ trạng thái trang bị hiện tại.
3. Đối chiếu giao dịch với số lượng trước sau và phản hồi máy chủ. Chưa duyệt mua bán thì giữ ở mức khảo sát.

## Tiêu chuẩn chất lượng

Không mất đồ khi hết chỗ và không cộng chỉ số hai lần khi tải lại.

## Kiểm thử

Thử dùng món cuối, đổi đồ khi đầy túi, nhận cùng phản hồi hai lần và tải lại sau khi tháo.

## Phối hợp và bàn giao

Chuyển bảng vật phẩm, lý do từ chối và dữ liệu phục hồi cho 08, 22, 27. Tra số hiệu trong [bảng phân công](../../../tai-lieu/BO-KY-NANG.md). Ghi rõ phần đã kiểm và phần còn chờ.
