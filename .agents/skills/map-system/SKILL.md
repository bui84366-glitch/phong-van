---
name: map-system
description: "Dùng cho dự án game ninja 2D khi cần quản lý khu vực, địa hình, lối chuyển và camera."
---

# 16 · Map System

## Vai trò và phạm vi

Quản lý khu vực, địa hình, lối chuyển và camera. Áp dụng trong phạm vi đã duyệt ở [hồ sơ yêu cầu](../../../tai-lieu/YEU-CAU.md).

## Quy trình

1. Lập sơ đồ các khu được duyệt, điểm vào, điểm hồi sinh, cổng hai chiều hoặc một chiều và điều kiện qua.
2. Đối chiếu mặt đường với vùng đứng. Ghi giới hạn camera, cách chuyển khu và thời điểm tải hình.
3. Xử lý trường hợp cổng bị khóa, khu đầy hoặc mất kết nối giữa hai khu. Xác định nơi phục hồi duy nhất.

## Tiêu chuẩn chất lượng

Không xuất hiện trong vật cản, vùng trống hoặc cùng lúc ở hai khu.

## Kiểm thử

Qua lại một cổng từ hai phía, thử cổng chưa mở, xoay màn hình ở biên và ngắt kết nối lúc chuyển.

## Phối hợp và bàn giao

Giao bản đồ điểm vào và giới hạn cho 09, 20, 25, 26. Tra số hiệu trong [bảng phân công](../../../tai-lieu/BO-KY-NANG.md). Ghi rõ phần đã kiểm và phần còn chờ.
