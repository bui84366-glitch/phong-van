---
name: game-qa
description: "Dùng cho dự án game ninja 2D khi cần kiểm chứng từng yêu cầu bằng kết quả có thể làm lại."
---

# 30 · Game QA

## Vai trò và phạm vi

Kiểm chứng từng yêu cầu bằng kết quả có thể làm lại. Áp dụng trong phạm vi đã duyệt ở [hồ sơ yêu cầu](../../../tai-lieu/YEU-CAU.md).

## Quy trình

1. Đọc quyết định và mã phiên bản. Ghi môi trường, dữ liệu đầu vào, thao tác, kết quả kỳ vọng và giới hạn đo.
2. Chọn mức đối chiếu tài liệu, mô phỏng, trình duyệt, thiết bị hoặc nhiều phiên thật. Tách từng mức trong TEST_REPORT.
3. Ghi thực tế, bước tái hiện và bằng chứng. Ghi lỗi ở BUGS. Sau sửa, chạy lại ca lỗi và các luồng liên quan.

## Tiêu chuẩn chất lượng

Không đánh dấu đạt khi chưa chạy. Hai nhân vật trong cùng một mô phỏng chưa chứng minh đồng bộ online.

## Kiểm thử

Chạy cùng ca từ hồ sơ sạch và hồ sơ đã lưu. Đổi thứ tự thử để kiểm tra phụ thuộc. Nhờ đối chiếu độc lập khi có thể.

## Phối hợp và bàn giao

Trả kết quả, giới hạn, mã lỗi và mức ảnh hưởng cho vai trò phụ trách, 01 và 32. Tra số hiệu trong [bảng phân công](../../../tai-lieu/BO-KY-NANG.md). Ghi rõ phần đã kiểm và phần còn chờ.
