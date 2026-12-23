# Kiểm tra bản thử cũ tại máy

Chạy từ gốc dự án. Các lệnh mô phỏng đã được thử với Node.js 24.22.3. Không cần tải thư viện npm.

```sh
node kiem-thu/test-battle.js
node kiem-thu/test-battle-edges.js
git diff --exit-code 45ad900 -- ban-thu
```

Bài thứ nhất in 25 lượt đạt bảng thưởng và dừng bằng lỗi nếu một lượt không đạt. Bài thứ hai kiểm tra các tình huống biên và in PASS khi vượt qua. Bản sao hai bài thử có sẵn chỉ đổi đường dẫn đọc tệp sang `ban-thu/`. Chúng nạp trực tiếp ba tệp cục bộ data, game và tick để mô phỏng. Chỉ chạy trên mã đã tin cậy. Đặt lại trạng thái bằng cách chạy tiến trình mới.

## Kiểm tra trình duyệt

Dùng hồ sơ trình duyệt thử riêng, tránh thay đổi tiến độ đang chơi. Từ thư mục gốc, mở máy chủ nội bộ với `python3 -m http.server 4173 --bind 127.0.0.1 --directory ban-thu`, vào `http://127.0.0.1:4173/`. Dừng máy chủ bằng Ctrl+C sau khi thử. Có thể dùng cổng trống khác.

1. Đặt khung 1366×768. Mở sổ nhiệm vụ, tới gặp thầy, chọn Thủy, nhận băng trán, hoàn thành Buổi tập đầu tiên.
2. Khi hiển thị kết quả 5/5, tải lại trang. Kiểm tra bảng thưởng còn mở, nhận thưởng, đóng bảng kế tiếp và tải lại. Đối chiếu hệ, bước truyện, vàng, ngọc và kinh nghiệm.
3. Bật giả lập cảm ứng. Ở 390×844 rồi 844×390, mở và đóng túi, hồ sơ. Kiểm tra khả năng cuộn, tránh tràn ngang và theo dõi lỗi trang.
4. Ghi nhận đây là luồng cũ. Trước khi nghiệm thu sản phẩm mới, dùng riêng [các ca Q01–Q06](../tai-lieu/LUONG-CHOI.md).

## Ghi nhận kết quả

Mỗi mục của [bản ghi](ket-qua-0.12.json) đối chiếu với [khuôn dữ liệu](game-test-record.schema.json). Sáu trường gồm mã ca, phiên bản, phạm vi, kết quả, bằng chứng và giới hạn. Dùng pass cho đạt, fail cho không đạt, blocked cho bị chặn, not_run cho chưa chạy. Báo cáo đọc bằng tiếng Việt ở [TEST_REPORT](../TEST_REPORT.md). Khuôn chỉ kiểm tra cấu trúc, không chứng minh ca đã chạy.
