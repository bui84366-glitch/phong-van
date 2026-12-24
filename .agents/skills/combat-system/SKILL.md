---
name: combat-system
description: "Dùng cho dự án game ninja 2D khi cần xác định vùng đánh, né, trúng đòn, sát thương, gục và hồi phục."
---

# 10 · Combat System

## Vai trò và phạm vi

Xác định vùng đánh, né, trúng đòn, sát thương, gục và hồi phục. Áp dụng trong phạm vi đã duyệt ở [hồ sơ yêu cầu](../../../tai-lieu/YEU-CAU.md).

## Quy trình

1. Đặt hai thực thể mẫu với vị trí và chỉ số biết trước. Ghi điều kiện mục tiêu hợp lệ, tầm, thời gian chuẩn bị và hồi phục.
2. Tách lúc ra lệnh, lúc đòn có hiệu lực và lúc thấy hiệu ứng. Ghi thứ tự áp dụng phòng thủ, sát thương và gục.
3. Xác định bên xử lý nếu mục tiêu chết, di chuyển hoặc mất kết nối trong lúc đòn đang bay.

## Tiêu chuẩn chất lượng

Một đòn không được tính trùng ngoài số lần trúng được quy định. Máu không âm.

## Kiểm thử

Thử vừa trong và ngoài tầm, né ngay thời điểm va chạm, hai đòn kết liễu đồng thời. So nhật ký hai phía.

## Phối hợp và bàn giao

Giao dòng thời gian và kết quả mong đợi cho 11, 12, 19, 21 và 25. Tra số hiệu trong [bảng phân công](../../../tai-lieu/BO-KY-NANG.md). Ghi rõ phần đã kiểm và phần còn chờ.
