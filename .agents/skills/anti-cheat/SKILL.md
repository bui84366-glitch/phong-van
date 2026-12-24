---
name: anti-cheat
description: "Dùng cho dự án game ninja 2D khi cần bảo vệ tính nhất quán của trạng thái bằng kiểm tra phía máy chủ."
---

# 29 · Anti-Cheat

## Vai trò và phạm vi

Bảo vệ tính nhất quán của trạng thái bằng kiểm tra phía máy chủ. Áp dụng trong phạm vi đã duyệt ở [hồ sơ yêu cầu](../../../tai-lieu/YEU-CAU.md).

## Quy trình

1. Liệt kê dữ liệu do máy gửi, dữ liệu do máy chủ tính và quyền cần có với từng hành động.
2. Định nghĩa kiểm tra quyền nhân vật, giới hạn di chuyển, hồi chiêu, số dư, nhiệm vụ và yêu cầu trùng. Chỉ nhận ý định thao tác từ máy người chơi.
3. Đề xuất nhật ký tối thiểu tránh thông tin nhạy cảm. Phân biệt lỗi mạng với gian lận trước khi áp dụng xử lý.

## Tiêu chuẩn chất lượng

Lệnh bị từ chối không thay đổi số dư hay chỉ số. Không tự xử phạt từ một mẫu bất thường.

## Kiểm thử

Dùng dữ liệu giả trong bộ kiểm thử nội bộ cho lệnh hợp lệ, thiếu quyền, hết hạn và gửi lại. Đối chiếu trạng thái trước sau.

## Phối hợp và bàn giao

Chuyển bảng kiểm soát, lý do từ chối và ca dương tính giả cho 25, 26, 27, 30. Tra số hiệu trong [bảng phân công](../../../tai-lieu/BO-KY-NANG.md). Ghi rõ phần đã kiểm và phần còn chờ.
