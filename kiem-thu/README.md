# Kiểm tra bản thử cũ tại máy

Chạy từ gốc dự án. Các lệnh mô phỏng đã được thử với Node.js 24.22.3. Không cần tải thư viện npm.

```sh
node kiem-thu/test-battle.js
node kiem-thu/test-battle-edges.js
git diff --exit-code 45ad900 -- ban-thu
```

Bài thứ nhất in 25 lượt đạt bảng thưởng và dừng bằng lỗi nếu một lượt không đạt. Bài thứ hai kiểm tra các tình huống biên và in PASS khi vượt qua. Bản sao hai bài thử có sẵn chỉ đổi đường dẫn đọc tệp sang `ban-thu/`. Chúng nạp trực tiếp ba tệp cục bộ data, game và tick để mô phỏng. Chỉ chạy trên mã đã tin cậy. Đặt lại trạng thái bằng cách chạy tiến trình mới.

## Ba bài kiểm tra tài nguyên

[test-assets.py](test-assets.py) viết lại ba phép kiểm từng nằm ngoài kho. Cần Python 3, Playwright và Chromium. Nếu chưa có, có thể cài trong môi trường Python riêng. Bỏ qua lệnh cài Chromium nếu đã có lệnh `chromium` trên máy.

```sh
python3 -m pip install playwright
python3 -m playwright install chromium
python3 kiem-thu/test-assets.py
```

Bài thử tự mở máy chủ tạm chỉ trên `127.0.0.1`, dùng hồ sơ Chromium mới ở 1366×768 rồi đóng. Khi đạt, cả ba dòng đều có PASS và lệnh trả mã 0. Lỗi trang, tài nguyên tải thất bại hoặc HTTP từ 400 trở lên cũng khiến bài thử thất bại.

| Mã | Phép kiểm | Giới hạn |
|---|---|---|
| ICON | Giải mã 32 PNG do pixelIcon tạo, kiểm kích thước 32×32, có điểm ảnh hiển thị và không trùng nhau. | Danh sách tên cố định theo bản chơi đơn. Chưa đánh giá mức dễ nhận biết. |
| ENEMY | Vẽ 7 loại × 5 trạng thái × 8 thời điểm ở chiều cao 55 trên canvas 200×200. Mỗi lượt cần ít nhất 500 điểm ảnh có alpha khác 0, đặt thấp hơn mức tối thiểu 565 đã đo ở mốc 0.13. | Trạng thái gục dùng một tư thế cố định. 280 lượt vẽ có thể có khung lặp. |
| AUDIO | Đo tín hiệu Web Audio ở nhánh song song với đầu ra. Thử bật, giả lập ẩn rồi hiện trang, tải lại khi bật và sau khi tắt. | Chỉ kiểm tra tín hiệu và trạng thái trình duyệt. Chưa đánh giá chất lượng âm thanh, loa hay chế độ chạy nền trên điện thoại. |

## Kiểm tra trình duyệt bằng tay

Dùng hồ sơ trình duyệt thử riêng, tránh thay đổi tiến độ đang chơi. Từ thư mục gốc, mở máy chủ nội bộ với `python3 -m http.server 4173 --bind 127.0.0.1 --directory ban-thu`, vào `http://127.0.0.1:4173/`. Dừng máy chủ bằng Ctrl+C sau khi thử. Có thể dùng cổng trống khác.

1. Đặt khung 1366×768. Mở sổ nhiệm vụ, tới gặp thầy, chọn Thủy, nhận băng trán, hoàn thành Buổi tập đầu tiên.
2. Khi hiển thị kết quả 5/5, tải lại trang. Kiểm tra bảng thưởng còn mở, nhận thưởng, đóng bảng kế tiếp và tải lại. Đối chiếu hệ, bước truyện, vàng, ngọc và kinh nghiệm.
3. Bật giả lập cảm ứng. Ở 390×844 rồi 844×390, mở và đóng túi, hồ sơ. Kiểm tra khả năng cuộn, tránh tràn ngang và theo dõi lỗi trang.
4. Ghi nhận đây là luồng cũ. Trước khi nghiệm thu sản phẩm mới, dùng riêng [các ca Q01–Q06](../tai-lieu/LUONG-CHOI.md).

## Ghi nhận kết quả

Mỗi mục của [bản ghi](ket-qua-0.12.json) đối chiếu với [khuôn dữ liệu](game-test-record.schema.json). Sáu trường gồm mã ca, phiên bản, phạm vi, kết quả, bằng chứng và giới hạn. Dùng pass cho đạt, fail cho không đạt, blocked cho bị chặn, not_run cho chưa chạy. Báo cáo đọc bằng tiếng Việt ở [TEST_REPORT](../TEST_REPORT.md). Khuôn chỉ kiểm tra cấu trúc, không chứng minh ca đã chạy.
