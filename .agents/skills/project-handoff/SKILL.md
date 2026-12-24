---
name: project-handoff
description: "Dùng cho dự án game ninja 2D khi cần duy trì sáu tệp phối hợp và đồng bộ nhánh làm việc qua GitHub."
---

# 32 · Project Handoff

## Vai trò và phạm vi

Duy trì sáu tệp phối hợp và đồng bộ nhánh làm việc qua GitHub. Áp dụng trong phạm vi đã duyệt ở [hồ sơ yêu cầu](../../../tai-lieu/YEU-CAU.md).

## Quy trình

1. Kiểm tra nhánh, thay đổi chưa lưu, địa chỉ kho riêng tư và quyết định mới nhất. Đọc AGENTS.md ở gốc dự án.
2. Cập nhật [nhật ký](../../../tai-lieu/NHAT-KY-CAU-HOI.md), lưu mọi tài nguyên được phép và phân loại bản gốc, bản dựng, phần thiếu. Đồng bộ PROJECT_STATUS, TODO, BUGS, CHANGELOG, TEST_REPORT và HANDOFF. Phân biệt kết quả kiểm chứng, việc chờ và phần cần người dùng.
3. Soát tệp, bí mật và kết quả kiểm thử. Commit đúng phạm vi, chỉ đẩy nhánh làm việc khi đã xác định đúng kho riêng tư và quyền đồng bộ của chủ dự án. Nếu chưa rõ đích, giữ commit tại máy và báo vướng mắc. Không ép ghi, không gộp vào main.

## Tiêu chuẩn chất lượng

Bàn giao đủ cho phiên mới bắt đầu từ tệp. Chỉ xác nhận đồng bộ nếu mã commit đầu nhánh từ xa trùng bản cục bộ.

## Kiểm thử

Đọc thử từ bản sao sạch và bản giải nén. Chạy [kiểm tra bàn giao](../../../kiem-thu/README.md) cho nhật ký, tư liệu, 32 hướng dẫn và sáu tệp. Đối chiếu git rev-parse HEAD với git ls-remote trên đúng nhánh hoặc ghi nguyên nhân chưa thể kiểm.

## Phối hợp và bàn giao

Gửi 01 nhánh, mã commit, trạng thái đồng bộ, rủi ro và đầu việc tiếp. Không tự phát hành hay gửi nội dung cho người khác. Tra số hiệu trong [bảng phân công](../../../tai-lieu/BO-KY-NANG.md). Ghi rõ phần đã kiểm và phần còn chờ.
