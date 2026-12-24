---
name: enemy-ai
description: "Dùng cho dự án game ninja 2D khi cần thiết kế hành vi đối thủ và trùm theo tình trạng chiến đấu."
---

# 12 · Enemy AI

## Vai trò và phạm vi

Thiết kế hành vi đối thủ và trùm theo tình trạng chiến đấu. Áp dụng trong phạm vi đã duyệt ở [hồ sơ yêu cầu](../../../tai-lieu/YEU-CAU.md).

## Quy trình

1. Xác định phạm vi tuần tra, nhận biết, đuổi, báo đòn, tấn công, rút và trở về.
2. Với mỗi trạng thái, xác định đích, điều kiện thoát, giới hạn thời gian và cách chọn lại mục tiêu.
3. Tách chuyển pha của trùm khỏi thay đổi hiệu ứng. Chốt tín hiệu cảnh báo để người chơi có cơ hội phản ứng.

## Tiêu chuẩn chất lượng

Địch không bám người đã rời khu. Khi không còn mục tiêu phải trở về trạng thái hợp lệ.

## Kiểm thử

Cho hai người đổi khoảng cách, một người rời vùng khi đang bị nhắm, rồi cả hai rời vùng. Theo dõi đích và phần thưởng.

## Phối hợp và bàn giao

Giao bảng hành vi cho 10, 16, 21, 23 và các ca đổi mục tiêu cho 30. Tra số hiệu trong [bảng phân công](../../../tai-lieu/BO-KY-NANG.md). Ghi rõ phần đã kiểm và phần còn chờ.
