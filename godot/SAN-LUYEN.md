# Sân luyện B18 · 50 vai

Mở San-luyen.cmd hoặc chạy `godot --path godot res://canh/san_luyen.tscn` sau khi nhập tài nguyên. Choi.cmd và F5 giữ nguyên sân phân thân. Chọn người ở hàng dưới. Dùng ← →, Space nhảy, J đánh, K né, R làm lại. Tập đánh đủ mười lần ở gần mộc nhân.

Kiểm bằng `godot --headless --path godot -s res://thu/san_luyen.gd`. Bảng ảnh sao từ tai-nguyen/nhan-vat/san-50, riêng nền là game/anh-mau/san-nam-nguoi-b18.png.

Chọn từ 01 đến 50. Có 14 vai hỗ trợ chỉ diễn động tác. 36 vai còn lại tập đánh. Các kỹ năng đặc biệt của nhóm 31–40 hiện thử trong sân HTML.

## Kiểm lại

- `godot --headless --path godot -s res://thu/chay.gd` chạy bộ kiểm tra trò chơi hiện có.
- `python kiem-thu/kiem-khung.py` kiểm bảng ảnh bằng Pillow.
- `python kiem-thu/test-san.py` cần Playwright và Chromium. Chạy từ gốc kho. Bài này mô phỏng cảm ứng, chưa đo tốc độ trên máy thật.
