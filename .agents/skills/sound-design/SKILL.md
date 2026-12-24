---
name: sound-design
description: "Dùng cho dự án game ninja 2D khi cần xây dựng âm thanh môi trường, bước chân, chiến đấu và tín hiệu nhận thưởng."
---

# 23 · Sound Design

## Vai trò và phạm vi

Xây dựng âm thanh môi trường, bước chân, chiến đấu và tín hiệu nhận thưởng. Áp dụng trong phạm vi đã duyệt ở [hồ sơ yêu cầu](../../../tai-lieu/YEU-CAU.md).

## Quy trình

1. Ghi sự kiện, không gian và mục đích cho từng âm. Dùng âm gốc hoặc có quyền sử dụng phù hợp.
2. Tách nhạc, môi trường và âm hành động. Ghi điểm bắt đầu, dừng, mức ưu tiên và giới hạn âm phát chồng.
3. Xử lý khi trình duyệt cần thao tác mở âm, khi rời khu, tắt tiếng hoặc vào lại ứng dụng.

## Tiêu chuẩn chất lượng

Không phát lặp phần thưởng hoặc tích lũy nhạc nền. Khi tắt âm vẫn nhận ra trạng thái qua hình ảnh.

## Kiểm thử

Bật tắt âm liên tục, chuyển làng sang trận rồi quay lại, chạy nhiều thuật cùng lúc. Phân biệt đo tín hiệu với nghe bằng tai.

## Phối hợp và bàn giao

Giao bảng âm, mốc đồng bộ và nguồn cho 19, 21, 24 và 30. Tra số hiệu trong [bảng phân công](../../../tai-lieu/BO-KY-NANG.md). Ghi rõ phần đã kiểm và phần còn chờ.
