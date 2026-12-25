# Âm thanh sân tập

Mở [nghe.html](nghe.html) sau khi tải cả thư mục. Đối chiếu [hoạt ảnh](../../san-tap/README.md) và [luật trận](../../../godot/PHAN-THAN.md).

| Tiếng | Sự kiện |
|---|---|
| [Ảo ảnh hiện](hien-ao.wav) | Gọi ảo ảnh thành công |
| [Ảo ảnh tan](tan-ao.wav) | Thu hồi hoặc hết hạn. Đòn xuyên qua giữ im lặng |
| [Bóng hiện](hien-bong.wav) | Bóng thật xuất hiện |
| [Bóng tan](tan-bong.wav) | Bóng thật biến mất |
| [Đổi chỗ](doi-cho.wav) | Một tiếng cho cả hai vị trí sau khi đổi thành công |
| [Lao](lao.wav) | Bắt đầu lao. Ngắt khi bị hủy hoặc chạm |
| [Chạm cuối](cham-cuoi.wav) | Chỉ một lần khi trận xác nhận trúng |
| [Sân tập](san-tap.ogg) | Lặp 13 giây khi ở sân, giảm dần rồi dừng khi rời sân |

Khi thử trong Godot, gộp các tiếng cùng loại trong 80 ms của cùng một lần gọi. Ưu tiên chạm cuối và đổi chỗ hơn vệt lao. Không phát thêm tiếng chung cho cùng sự kiện. Giữ hình khi tắt tiếng. Tách nền khỏi nhạc, chỉ giữ một nguồn nền, tạm dừng khi mất tiêu điểm và kiểm tra trạng thái tắt âm trước khi trở lại.

Tạo mới bằng Sound ngày 25/12/2026 cho bản thử Phong Vân. Lọc trầm dưới 75 Hz, cân mức và làm mềm hai đầu hiệu ứng. WAV PCM16 mono 48 kHz. Nền Ogg Vorbis 48 kHz trộn chéo một giây. Giữ bản nguồn riêng. Kiểm quyền trước phát hành thương mại.
