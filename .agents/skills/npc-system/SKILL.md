---
name: npc-system
description: "Dùng cho dự án game ninja 2D khi cần điều khiển tương tác với thầy, người bán và nhân vật trong làng."
---

# 15 · NPC System

## Vai trò và phạm vi

Điều khiển tương tác với thầy, người bán và nhân vật trong làng. Áp dụng trong phạm vi đã duyệt ở [hồ sơ yêu cầu](../../../tai-lieu/YEU-CAU.md).

## Quy trình

1. Ghi vị trí, vai trò, điều kiện xuất hiện và các nhánh đối thoại theo tiến độ.
2. Tách lời thoại khỏi thay đổi trạng thái. Gắn từng lựa chọn với hành động hợp lệ, phương án quay lại và thông báo lỗi.
3. Xác định phản hồi khi người chơi đi xa, thiếu vật phẩm hoặc chưa đủ điều kiện. Dùng lời thoại gốc.

## Tiêu chuẩn chất lượng

Nói chuyện lại không tự phát thưởng. Thầy hướng dẫn tách khỏi ba vị trí Hạ nhẫn.

## Kiểm thử

Mở, đóng, nói chuyện lại trước và sau tốt nghiệp. Thử xác nhận hai lần và tương tác khi đã rời tầm.

## Phối hợp và bàn giao

Giao bảng hội thoại và tiêu chí hiện nút cho 05, 13, 22, 28. Tra số hiệu trong [bảng phân công](../../../tai-lieu/BO-KY-NANG.md). Ghi rõ phần đã kiểm và phần còn chờ.
