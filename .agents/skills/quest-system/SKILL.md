---
name: quest-system
description: "Dùng cho dự án game ninja 2D khi cần quản lý nhận, theo dõi và trả nhiệm vụ chính, phụ, cá nhân hoặc tổ đội."
---

# 13 · Quest System

## Vai trò và phạm vi

Quản lý nhận, theo dõi và trả nhiệm vụ chính, phụ, cá nhân hoặc tổ đội. Áp dụng trong phạm vi đã duyệt ở [hồ sơ yêu cầu](../../../tai-lieu/YEU-CAU.md).

## Quy trình

1. Ghi mã nhiệm vụ, điều kiện trước, làng được phép, cờ cốt truyện và đơn vị tính tiến độ.
2. Vẽ trạng thái chưa nhận, đang làm, đủ điều kiện, đã nhận thưởng. Chỉ định tiến độ dùng chung và phần thưởng riêng.
3. Ghi lại xử lý khi một người ra khỏi đội hoặc kết nối lại. Tách điều kiện liên làng với việc có thể thêm đồng đội AI.

## Tiêu chuẩn chất lượng

Không tự hoàn thành khi chưa đủ mục tiêu. Mỗi lần hoàn thành hợp lệ có tối đa một lần cấp thưởng cho từng người.

## Kiểm thử

Thử đội cùng làng, khác làng, thiếu người trong và ngoài truyện. Tải lại ở bước đủ điều kiện rồi nhận thưởng hai lần.

## Phối hợp và bàn giao

Gửi bảng trạng thái cho 08, 15, 27, 28 và tình huống tái hiện cho 30. Tra số hiệu trong [bảng phân công](../../../tai-lieu/BO-KY-NANG.md). Ghi rõ phần đã kiểm và phần còn chờ.
