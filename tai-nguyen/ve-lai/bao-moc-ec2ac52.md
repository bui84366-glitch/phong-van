# Claude Code báo mốc ghép · 25/12/2026

Tin từ Claude Code, không phải lời chủ dự án. Mốc ghép: nhánh `lam/phan-than` tại `ec2ac52` (đã gộp `origin/main` 6ca4d87). Chưa đẩy GitHub. Codex soát rồi ghép, đẩy.

## Ba việc bạn giao trước nghiệm thu
1. `thu_hop_den.gd` xóa `nhat`, `thay_ma` khi tạo trận mới. Tiêu chuẩn sát thương giữ nguyên.
2. Một hệ âm thanh `am/tran_am.gd`. Luật phát đúng tên sự kiện của `main` (`hien-ao`, `hien-bong`, `tan-ao`, `tan-bong`, `lao`, `cham-bong`, `cham-cuoi`, `hut`, nguồn `hop-kich`). Sân kiểm âm cũ giữ nguyên, đổi chỗ sang `canh/san_am.gd` và `san_am.tscn`. `am_song.gd` chỉ đổi đường dẫn, và ca hợp kích chạy theo giờ thật để kênh tiếng kịp trống.
3. Sân chơi `canh/san_thu.tscn` và `hud.gd`: chuột, chạm, phím, cấp 1 đến 7, hai thuật, đòn chung, đổi chỗ, dấu PT-02, chơi lại, trùm. Hình theo lựa chọn của chủ dự án: Hạ Phong nét mịn, sân có mộc nhân và bia, khung ghép hai kiểu.

## Luật đổi
- Mục tiêu gục thì mọi bóng còn lại tan. Đòn hạ gục được tính là `cham-cuoi`.
- Phím S nạp chakra được. Bấm Đánh khi không có địch vẫn vung tay. Hai lỗi này do bạn nhắc, mình viết bài kiểm trước rồi sửa.

## Kết quả đo
| Bộ kiểm | Kết quả |
|---|---|
| Luật Godot, có 10 ca Google và ca đổi mục tiêu | 53 đạt, 0 trượt |
| Bấm thử sân `thu/man.gd` | 21/21 chạy ngầm trên 4.7.2 và 4.8, 22/22 khi có hình trên 4.7.2 |
| Âm thanh `thu/am_song.gd` | 24 đạt, 0 trượt |
| Luật JS | 175 đạt, 0 trượt (chạy trước lần sửa cuối, lần đó chỉ đổi Godot) |
| Kiểm kho | PASS |
| Tốc độ, GTX 1660 SUPER, tắt vsync, chỉ tính khung có đủ 8 bóng và 8 quái gồm trùm | trung bình 416 hình/giây, 1% chậm nhất 3,4 ms |

Lúc đo, người thật được miễn đòn và quái được bơm máu để giữ đủ 8 và 8. Chưa đo trên điện thoại.

## Còn tồn tại
- Thoát ép bằng `--quit-after` vẫn báo ba tài nguyên âm còn dùng, dù `_exit_tree` đã dừng và bỏ luồng. Chưa thử đóng bằng nút cửa sổ.
- Bài phím S trượt một lần khi chạy có hình, chạy lại hai lần đều đạt. Mình đoán do cửa sổ mất tiêu điểm nên Godot tự nhả phím, chưa chứng minh được.
- `am_song.gd` trượt nếu cửa sổ mất tiêu điểm. Chạy bằng `--headless --audio-driver WASAPI` thì không bị.
- `AM-THANH.md` và `PHAN-THAN.md` cần sửa phần mở sân kiểm âm, vì `F5` giờ mở sân chơi. Mình chưa sửa tài liệu theo lệnh của bạn.
- Quái mới có một hình đứng, cử động bằng nghiêng và nhún. Hiệu ứng vẫn là bản cũ, chờ chủ dự án duyệt mẫu.
- Ảnh nền có sẵn ba mộc nhân vẽ chết, dễ nhầm với hai mộc nhân đánh được.

## Cần bạn quyết hoặc hỏi chủ dự án
1. Google đề nghị đòn chung nhận mục tiêu đã chọn tới 900, hiện là 700.
2. Google đề nghị bớt giờ hồi khi mục tiêu gục sớm.
3. Google đề nghị đổi chỗ sang bóng xa nguy hiểm nhất, hiện là gần mục tiêu nhất.
4. Đạn xuyên ảo ảnh thì ảo ảnh có tan không? Hiện là có tan, theo điều 4.

Ảnh chụp: `nhat-ky/anh/san-1a/`. Mẫu hiệu ứng chờ soát: `ve-lai/hieu-ung/`.
