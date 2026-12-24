---
name: sprite-generation
description: "Dùng cho dự án game ninja 2D khi cần chuẩn bị ảnh nhân vật 2D và từng bộ phận cho hoạt ảnh."
---

# 18 · Sprite Generation

## Vai trò và phạm vi

Chuẩn bị ảnh nhân vật 2D và từng bộ phận cho hoạt ảnh. Áp dụng trong phạm vi đã duyệt ở [hồ sơ yêu cầu](../../../tai-lieu/YEU-CAU.md).

## Quy trình

1. Nhận thiết kế đã duyệt. Chốt kích thước ô, điểm neo bàn chân, hướng nhìn, thứ tự lớp và vùng trong suốt.
2. Ghi tên động tác, số khung, ô đầu cuối và phần có thể thay trang bị. Giữ bản nguồn tách khỏi bản dùng khi chạy.
3. Đối chiếu các khung cạnh nhau ở tỷ lệ gốc và khi lật hướng. Ghi phiên bản và cách xuất.

## Tiêu chuẩn chất lượng

Không lẹm hình, viền sáng ngoài ý muốn, lệch tay cầm hay trượt điểm neo khi đứng.

## Kiểm thử

Phát lần lượt mọi ô trên nền sáng, tối và caro. So khung đầu cuối, kiểm tra kích thước chia ô và thứ tự lớp.

## Phối hợp và bàn giao

Giao ảnh, bảng tọa độ và thông tin bản quyền cho 19, 21, 24. Tra số hiệu trong [bảng phân công](../../../tai-lieu/BO-KY-NANG.md). Ghi rõ phần đã kiểm và phần còn chờ.
