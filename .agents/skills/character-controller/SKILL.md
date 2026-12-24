---
name: character-controller
description: "Dùng cho dự án game ninja 2D khi cần xử lý di chuyển, chạy và nhảy trên bàn phím, cảm ứng."
---

# 09 · Character Controller

## Vai trò và phạm vi

Xử lý di chuyển, chạy và nhảy trên bàn phím, cảm ứng. Áp dụng trong phạm vi đã duyệt ở [hồ sơ yêu cầu](../../../tai-lieu/YEU-CAU.md).

## Quy trình

1. Lập bảng lệnh cho đứng, chạy, rời đất, tiếp đất và mất tiêu điểm. Chỉ đưa bay vào khi đã duyệt.
2. Ghi đơn vị vận tốc, gia tốc, vùng va chạm và cách thả nút khi mở bảng. Tách tín hiệu bấm khỏi kết quả di chuyển.
3. Đối chiếu vị trí và chân nhân vật với địa hình, máy chủ và camera khi đổi hướng.

## Tiêu chuẩn chất lượng

Không kẹt phím hoặc xuyên nền. Khoảng cách cùng thời gian phải ổn định theo ngưỡng đã thống nhất.

## Kiểm thử

Giữ chạy rồi mở túi, rời tab và quay lại. So cú nhảy tại 30 và 60 khung mỗi giây trên cùng mặt đất.

## Phối hợp và bàn giao

Giao bảng chuyển trạng thái, quỹ đạo và ca tái hiện lệch chân cho 16, 19, 25. Tra số hiệu trong [bảng phân công](../../../tai-lieu/BO-KY-NANG.md). Ghi rõ phần đã kiểm và phần còn chờ.
