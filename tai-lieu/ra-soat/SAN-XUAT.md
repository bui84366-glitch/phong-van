# Những bộ cần hoàn thiện trước khi mở rộng

[Sổ nguồn phim](README.md) · [286 mã hình và đường dẫn](hinh.csv) · [Bảng cắt và điểm neo](../../tai-nguyen/mau-2/tra-cuu.json) · [M08 trong kế hoạch](../../quan-ly/ke-hoach/07-GHEP-BAN.md)

**Đợt gần nhất cần bàn giao một sân có thể chơi.** Người mới tìm đúng thầy, làm quen, đánh trúng mộc nhân, nhận điểm một lần, thoát ở đòn chín rồi tiếp tục. Giữ B18, Hạ Phong B, thầy Bạch Mộc và tỷ lệ hiện có. Codex quản lý hồ sơ, hình, âm và đối chiếu. Claude ghép cảnh. Người kiểm độc lập ghi mã bản, máy, ảnh và lỗi. Các bước dưới đây chia nhỏ A, H, S, M và Q, không cộng lại vào tổng số mã kế hoạch.

## Kiểm kê theo mức sẵn sàng

| Bộ | Đã tìm thấy | Phần cần làm hoặc kiểm tiếp |
|---|---|---|
| Nhân vật | [117 mẫu](../../tai-nguyen/nhan-vat/KIEM-01-117.md), 107 khung đứng nền trong riêng | 51–60 còn nền đục. Kiểm băng tay 08, râu 46, khớp chân khi đổi động tác. So riêng tuổi, dạng biến đổi, tay cầm, lớp áo và hướng quay. Chỉ vẽ thêm vai sau khi duyệt mở rộng. |
| Dân và hội thoại | 82 mã × 4 ô nháp | Ghép mã với vai, làng, tên và nhiệm vụ. Bạch Mộc có bộ riêng. So người trùng nghề trước khi thêm hình, không cộng 82 với 117 thành số người. |
| Quái | 132 mã, 527 ô nháp và 1 ô thử | Từng loại cần tín hiệu trước đòn, thời điểm chạm, hụt, phản ứng trúng và bị hạ. Kiểm vật rơi và khôi phục sau khi rời khu. |
| Trùm | 43 mã, 344 ô nháp | Kiểm chuyển pha, thân phụ, vùng nguy hiểm, né đúng thời điểm, hết giờ và phân thưởng. Thử một người lẫn tổ. |
| Cảnh và đạo cụ | 8 cảnh nháp, 5 cảnh thử, 16 đạo cụ thử trong sổ hình | Tách nền xa, lớp giữa, nền đi được, tiền cảnh, cổng, điểm hồi, vùng tương tác và âm môi trường. Kiểm che khuất trên màn nhỏ và khi đi hai chiều. |
| Thuật | [128 mã](thuat-game.csv), 139 hình chính tính cả biến thể | Kiểm dấu chọn, chuẩn bị, hủy, ra chiêu, trúng, hụt, hồi, âm và tiêu hao. Với bảy cấp, lưu kết quả theo cấp thay vì nhân bảy số hình. |
| Đồng hành | 8 loài × 5 ô gồm đứng, đi, đánh, đỡ và trúng | Kiểm [32 đòn](don-thu.csv) riêng. Bổ sung nơi xuất hiện, trở về, gục, gọi lại, hợp sức và giao diện lệnh nếu thiếu. |
| Vĩ thú và sinh vật khác | [Bảng tra](thu.csv) và luật V1–V9 | Tìm trong bộ trùm trước. Phân biệt hình toàn thân, vật chủ, mượn sức, mất kiểm soát, phong ấn và kết thúc. V10 kiểm riêng. Tách thú nền, thú nhiệm vụ và vật gọi. |
| Trang bị và giao diện | [Huy hiệu, tóc, nút và ô thuật](../../tai-nguyen/TRA-NHANH.md) | Thử áo và vũ khí khi ngồi, chạy, nhảy và đánh. Kiểm ô trống, đang chọn, chưa mở, hết lượt, túi đầy, thiếu tiền, mất mạng. |
| Âm và hiệu ứng | [Phòng nghe](../../tai-nguyen/am-thanh/README.md), 60 tiếng, 4 nhạc và bảng 38 chặng | Phân biệt tín hiệu đòn, tiếng giao diện, âm môi trường và nhạc. Kiểm lặp, chuyển cảnh, nhiều người ra đòn, tắt tiếng và quyền từng tệp trước phát hành. |

## Thứ tự sản xuất và điểm dừng

1. **A03–A06, K03** · Duyệt dải 08 và 46. Thử tách một mẫu 51–60 trước cả nhóm. Gắn đúng người dạy theo làng, không dùng cùng một thầy cho mọi làng. So nền sáng và tối.
2. **K04–K07, M08** · Tra `quai/moc-nhan` trong sổ hình. Có bốn trạng thái đứng, rung phải, rung trái, vỡ. Đánh từ hai phía, đánh hụt, đổi mục tiêu và mở lại ở đòn chín. Kiểm nhịp âm, số sát thương và tiến độ cùng một lần chạm. Nếu lệch, sửa điểm chạm trước khi đổi ảnh.
3. **H03–H07** · Chuẩn bị lá, hướng lực, bia, đường ném, dấu ấn, cảnh báo sai và phản hồi đúng. Thử sáu mã mở ở HV gồm phan-than, bien-than, the-than, don-chakra, phi-tieu và kunai. Phân biệt phan-than với phan-than-bong mở ở P05 theo bảng luật.
4. **S13–S20, S34** · Dùng một tuyến cổng → đường → địch → đồ → về. Chọn một quái và một trùm P01 trong [bộ đối thủ](../../tai-nguyen/toan-game/README.md). Kiểm người chơi có thể đọc cảnh báo ngay khi tắt âm, đồ nhặt được xuất hiện trong túi và không rơi lặp khi tải lại.
5. **S21–S22** · Thử cóc trước, thêm một loài hỗ trợ và một loài bay để lộ lỗi điểm neo. Hoàn thành tám loài rồi đối chiếu V1–V9 từng trường hợp. Ghi riêng đòn dùng chung và đòn cần hình mới.
6. **H17, M06–M10** · Với mỗi [mốc P](../../quan-ly/ke-hoach/04-HANH-TRINH.md), chốt vai, bản đồ, vật phẩm, quái, chiêu, âm và kết quả thất bại. Đi trọn một lượt, thoát giữa chừng, trở lại, trả bài, ghi bằng chứng. Chỉ đặt vẽ phần không dùng lại được. Mỗi nhân vật mới phải qua kiểm trùng biệt danh, tuổi và biến thể trước khi cấp mã.
7. **N06–N14, Q01–Q15, R01** · Lặp trên hai máy, nhiều người, nhiều thú. Đo giật khi nạp, bộ nhớ và độ rõ của người chơi chính. Hồ sơ phát hành cần tác giả, nguồn, quyền, mã tệp và cảnh sử dụng. Để tài liệu đối chiếu ngoài gói chơi.

## Nguồn bổ sung và cách áp dụng

- [TeaMobi trên Google Play](https://play.google.com/store/apps/details?id=com.bluedragonss.boysss&hl=vi) và [nghiên cứu NRO trong kho](../NRO.md) gợi ý vòng nhiệm vụ, phần thưởng, rèn luyện và tương tác. Với Phong Vân, kiểm riêng mục tiêu, ô đang chọn và đòn thực sự trúng. Dùng giao diện và luật riêng.
- [Godot · Hoạt ảnh 2D](https://docs.godotengine.org/en/stable/tutorials/2d/2d_sprite_animation.html) hướng dẫn dùng chuỗi ảnh hoặc bảng khung. Thử AnimatedSprite2D cho dáng đơn và AnimationPlayer khi cần phối hợp nhiều thuộc tính. Đối chiếu với cách vẽ hiện tại trước khi thay.
- [Godot · Nạp nền](https://docs.godotengine.org/en/stable/tutorials/io/background_loading.html) hướng dẫn yêu cầu nạp và kiểm trạng thái. Thử nạp khu kế cận trước cổng, đo thời gian đứng hình và bộ nhớ trên web đích. Chỉ giữ cách này nếu cho kết quả tốt hơn và tương thích cấu hình xuất.

## Kiểm lại trước khi ghép

Tại gốc kho, chạy lần lượt các lệnh dưới. Bộ kiểm toàn game dùng đường dẫn tương đối từ chính thư mục của nó.

```sh
python3 kiem-thu/kiem-nguon.py
python3 kiem-thu/kiem-nhan-vat.py
node tai-nguyen/am-thanh/danh-muc.cjs
node tai-nguyen/hieu-ung/kiem.cjs
(cd tai-nguyen/toan-game && node kiem.cjs)
```

Khi thêm bằng chứng, ghi rõ mã cảnh, mã tệp, trạng thái cần thử, kết quả, người kiểm và đường dẫn. Bảng hinh.csv chỉ bao gồm năm nhóm trong tra-cuu.json. Nhãn nháp và thử giữ nguyên từ nguồn, không đồng nghĩa đã đạt trong Godot.
