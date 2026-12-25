# Nghe thử Phong Vân trong Godot 4.7.2

Mở project.godot, chờ nhập tài nguyên, mở [sân kiểm âm](canh/san_am.tscn) rồi bấm F6. F5 chạy [sân chơi phân thân](PHAN-THAN.md). Các phím dưới đây chỉ áp dụng cho sân kiểm âm. Cấp, kỹ năng và đối thủ là thiết lập thử, không ghi vào tiến độ người chơi.

- M bật tắt toàn bộ âm. N bật tắt riêng nhạc. Khi mất tiêu điểm, sân tạm dừng, nền dừng và nhạc tạm ngưng. Tab chuyển học viện, đường đèo, trùm. R thử lại. Sân trùm dùng Sau mưa một lần khi thắng để kiểm nhạc kết. Trong cốt truyện chỉ dùng bản này ở kết P34.
- Trái phải di chuyển, lên để nhảy, Shift né, Space đánh, H ăn, Z nạp, T chuyển mục tiêu. Các phím 1 đến 5 dùng thuật. C thử cấp 1 hoặc 7. Bấm 2 lần nữa sau ít nhất 0,6 giây khi có địch trong tầm để thử hợp kích. Thử né trong 0,4 giây trước cú đánh của mộc nhân khi còn bóng ở vị trí an toàn.
- Dùng [ và ] để chọn một trong 128 thuật cho ô 4. Bấm F nghe mẫu xuất chiêu, 4 dùng thuật chủ động theo luật đang có. Hai thuật chạy cây và chạy nước cần địa hình phù hợp. Sân phẳng không có cây và nước. Thế thân phát khói khi đỡ được đòn.
- P nghe lần lượt các tín hiệu P01 đến P38. Mỗi lần chỉ phát một tín hiệu. Chưa có 38 cảnh truyện trong Godot.

## Ghép vào cảnh tiếp theo

Tạo một Node từ am/tran_am.gd cho cả cảnh. Gọi nhan(tran, su_kien) một lần mỗi bước sau tran.buoc. Gọi dat_nen(true) riêng ở học viện. Đổi nhạc bằng doi_nhac với san-nang, vuot-deo hoặc tran-bao khi đổi hoạt động. Gọi moc_truyen với mã P01 đến P38 khi mốc tương ứng xảy ra. Dùng giao_dien với ui-mo, ui-dong, nhan, len, chon hoặc thieu khi thao tác được xác nhận. Không phát thêm tiếng chạm cho đòn hụt.

Nguồn trong kho ngày 25/12/2026 gồm 60 WAV chung, 7 WAV phân thân, nền Ogg sân tập và 4 WAV nhạc. Giữ bản dùng trong am/ để Godot nhập được khi chỉ tải dự án. thuat.json lấy ba tiếng kết ấn, ra chiêu và trúng từ tai-nguyen/am-thanh/nghe.js. chang.json theo tai-nguyen/am-thanh/38-CHANG.md. Tám kênh hiệu ứng, dành ba kênh cho tiếng ưu tiên, gộp tiếng trùng trong 80 ms.

## Kiểm lại từ thư mục godot

```sh
godot --headless --import
godot --headless -s thu/chay.gd
godot --headless -s thu/am_song.gd
```

Bài am_song đo tín hiệu đầu ra bằng AudioEffectCapture và kiểm mã phát. Chưa đánh giá bằng tai trên loa điện thoại. Sân chưa thay thế bản chơi đầy đủ. Phân thân hỗ trợ các tình huống thử âm, chưa nghiệm thu toàn bộ luật trên địa hình phức tạp, né đòn trùm hoặc nhiều người.
