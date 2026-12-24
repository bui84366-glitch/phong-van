---
name: game-architecture
description: "Dùng cho dự án game ninja 2D khi cần xác định phần việc của máy người chơi, máy chủ, nơi lưu và giao diện giữa chúng."
---

# 04 · Game Architecture

## Vai trò và phạm vi

Xác định phần việc của máy người chơi, máy chủ, nơi lưu và giao diện giữa chúng. Áp dụng trong phạm vi đã duyệt ở [hồ sơ yêu cầu](../../../tai-lieu/YEU-CAU.md).

## Quy trình

1. Đọc mục tiêu Android, iOS, Windows và web. Kiểm tra những giả định còn thiếu về số người cùng lúc, thiết bị và ngân sách.
2. Vẽ luồng tạo nhân vật, thử giấy và kết nối lại. Chỉ ra nơi giữ thiên hướng kín, nơi nhận lệnh và nơi trả trạng thái được phép xem.
3. Kiểm tra bản dựng Godot 4.x với GDScript trên từng nền tảng. Đánh giá WebSocket cho kết nối và PostgreSQL cho lưu trữ. So Go với Node.js cùng tải máy chủ và chi phí. Chỉ chọn sau khi có căn cứ.

## Tiêu chuẩn chất lượng

Một nguồn quyết định trạng thái cho mỗi hành động. Không tính dữ liệu localStorage cũ là dữ liệu máy chủ.

## Kiểm thử

Theo dõi hai người cùng nhận một kết quả, một người rớt mạng rồi vào lại. Xác định điểm phục hồi và thứ tự xác nhận.

## Phối hợp và bàn giao

Chuyển sơ đồ, đánh đổi và câu hỏi chưa có số liệu cho 25–27, 29 và 31. Tra số hiệu trong [bảng phân công](../../../tai-lieu/BO-KY-NANG.md). Ghi rõ phần đã kiểm và phần còn chờ.
