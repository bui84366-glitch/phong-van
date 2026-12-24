---
name: game-server
description: "Dùng cho dự án game ninja 2D khi cần định nghĩa trách nhiệm máy chủ, khu vực và vòng đời phiên chơi."
---

# 26 · Game Server

## Vai trò và phạm vi

Định nghĩa trách nhiệm máy chủ, khu vực và vòng đời phiên chơi. Áp dụng trong phạm vi đã duyệt ở [hồ sơ yêu cầu](../../../tai-lieu/YEU-CAU.md).

## Quy trình

1. Phân biệt người cùng máy chủ, cùng khu và cùng tổ. Ghi mục tiêu số người đồng thời nếu đã được xác nhận.
2. Chỉ định nơi quyết định di chuyển, nhiệm vụ và phần thưởng. Mô tả quyền sở hữu phiên trước và sau khi chuyển khu.
3. Lập phương án khi đầy khu, mất kết nối hoặc dịch vụ khởi động lại. So sánh chi phí vận hành theo tải đo.

## Tiêu chuẩn chất lượng

Một nhân vật chỉ có một trạng thái được quyền ghi. Không cam kết sức chứa khi chưa đo.

## Kiểm thử

Trên máy thử cho hai phiên cùng vào làng, ngắt một phiên khi chuyển khu, khôi phục và đối chiếu số nhân vật còn hoạt động.

## Phối hợp và bàn giao

Chuyển vòng đời, điểm lưu và yêu cầu đo tải cho 25, 27, 31. Tra số hiệu trong [bảng phân công](../../../tai-lieu/BO-KY-NANG.md). Ghi rõ phần đã kiểm và phần còn chờ.
