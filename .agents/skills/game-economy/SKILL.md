---
name: game-economy
description: "Dùng cho dự án game ninja 2D khi cần đánh giá nguồn thu, nơi tiêu, vật phẩm và rủi ro nhân đôi."
---

# 08 · Game Economy

## Vai trò và phạm vi

Đánh giá nguồn thu, nơi tiêu, vật phẩm và rủi ro nhân đôi. Áp dụng trong phạm vi đã duyệt ở [hồ sơ yêu cầu](../../../tai-lieu/YEU-CAU.md).

## Quy trình

1. Liệt kê phần thưởng, giá và khoản tiêu theo nhiệm vụ đã duyệt. Tách tiền game và tiền thật.
2. Theo dõi số dư đầu, lượng nhận, lượng tiêu và số dư cuối cho từng người. Định danh lần cấp thưởng.
3. Mô tả xử lý khi đầy túi, mất kết nối, nhận lại hoặc mua thiếu tiền. Chỉ xem xét giao dịch giữa người chơi nếu đã duyệt.

## Tiêu chuẩn chất lượng

Không có số dư âm hay cấp thưởng trùng cho cùng một lần hoàn thành. Không thực hiện thanh toán thật.

## Kiểm thử

Dùng dữ liệu mẫu thử số dư bằng giá, thấp hơn một đơn vị và nhận cùng phần thưởng hai lần. Đối chiếu cả số dư lẫn túi.

## Phối hợp và bàn giao

Giao bảng biến động và trường hợp cần phục hồi cho 13, 14, 27 và 29. Tra số hiệu trong [bảng phân công](../../../tai-lieu/BO-KY-NANG.md). Ghi rõ phần đã kiểm và phần còn chờ.
