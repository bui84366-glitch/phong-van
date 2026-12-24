# Mỹ thuật, hiệu ứng và âm thanh · Đối chiếu hai hồ sơ

**Ngày đọc 24/12/2026 (UTC).** Đề xuất kiểm tra một nhân vật tự thiết kế trên nền làng sáng và rừng tối, với một đòn có tín hiệu báo trước. Cần nhìn ra ai ra đòn, vùng có thể trúng và lúc cần né ngay cả khi tắt tiếng. Nếu mẫu chưa đạt, sửa mẫu trước khi nhân lên thành nhiều chiêu. Chưa chốt số lượng tài nguyên hay công nghệ.

Đã đọc các phần liên quan trong [RY Game Studio](../input/RY_AI_Game_Studio_V1-V11.zip) mục 05–08 và [Naruto NRO](../input/Naruto_NRO_Nghien_cuu_01-20.zip) mục 03–10, 14–15, 18–20 và SOURCES. Hai gói ghi lại đề xuất. Chưa có phép đo hình, âm, thời gian ra đòn hay hiệu năng từ phim và NRO.

## Phần nên dùng và phần cần sửa

| Từ hồ sơ | Áp dụng cho Phong Vân | Phần để sau |
|---|---|---|
| Chibi, khung hình và lớp nền | Giữ dáng tóc, khăn, tỷ lệ cơ thể và điểm đặt chân nhất quán khi đứng, chạy, dừng và quay trái phải. Kiểm tra vũ khí có lệch tay, viền ảnh có quầng trên nền sáng và tối, đường đi có bị tiền cảnh che hay không. | Tỷ lệ 2,5–3 đầu, chiều cao 48–80 điểm ảnh và tốc độ từng lớp nền đều là số thử. Đối chiếu bốn ảnh gốc khi có tệp. Không suy ra kích thước thật của NRO. |
| Hiệu ứng chiến đấu | Gắn dấu hiệu chuẩn bị, hướng đi và vùng va chạm vào cùng một hành động. Khi giảm hiệu ứng, giữ tín hiệu nguy hiểm, hình dáng và nhịp chuyển động. Thử khi nhiều người cùng tung chiêu trong một khu. | Ví dụ dài một giây trong RY có các đoạn chồng thời gian. Không dùng một lịch cố định cho mọi đòn. Số sát thương, thời điểm cập nhật máu và âm trúng phải đối chiếu kết quả do máy chủ xác nhận. |
| Âm thanh | Phân biệt âm báo trước với âm xác nhận trúng. Khi hụt, kiểm tra không có âm xác nhận trúng. Thử tắt tiếng, chồng nhiều âm và di chuyển nguồn âm xa dần. | Chưa chọn nhạc, nhịp, nhạc cụ, số biến thể hoặc số kênh. Chưa nghe bản ghi đối chiếu. Không lấy bản thu từ phim hoặc game tham khảo. |
| Khối lượng | RY mục 05 có danh sách 30 động tác và 40 hiệu ứng hình. Mục ghi “60 SFX” có 53 cụm khi tách theo dấu phẩy và chấm phẩy, trong đó nhiều cụm gộp như bước đất/đá/gỗ. | Naruto NRO mục 18 và 20 nêu 50 hiệu ứng âm thanh, 5 bản nhạc và 100 động tác dùng chung. Các con số có phạm vi khác nhau. Trước khi ước lượng, tách từng hành động, biến thể và tệp dùng lại. Không cộng các danh sách hoặc xem là số tệp đã có. |

## Nguồn đã mở và giới hạn

Kiểm tra bằng HTTP GET các trang văn bản từ Riot tới itch.io trong `08_Sources.md` và từ Riot tới OBS trong `SOURCES.md`, trừ Tiled thuộc nhóm bản đồ. Hai danh sách chứa 15 lượt dẫn, tương ứng 14 URL riêng do Freesound lặp lại. 13 URL trả HTTP 200 sau chuyển hướng, 1 URL trả HTTP 403. Riot có hai địa chỉ về cùng trang tiếng Anh. Đã đọc thêm các tài liệu cụ thể dưới đây. Chưa tải gói hình, âm thanh, xem video bài giảng, cài công cụ hay kiểm thử các phần mềm này.

### Khả năng đọc tình huống và công cụ

| Đầu mối và trang đọc thêm | Dữ kiện liên quan | Cách sử dụng |
|---|---|---|
| [Riot](https://www.riotgames.com/) và [Riot EN](https://www.riotgames.com/en) · [Bài 7](https://www.riotgames.com/en/artedu/visual-effects), [bài 8](https://www.riotgames.com/en/artedu/sound-design), [Clarity in League](https://www.leagueoflegends.com/en-us/news/dev/clarity-in-league/) | Phần chữ của bài 7–8 nêu vai trò truyền đạt trạng thái, hành động và phản hồi. Bài về khả năng nhận biết bàn cụ thể về hình dáng, vùng trúng và độ nổi bật của điều quan trọng. | Ưu tiên cảnh báo nguy hiểm hơn lá rơi hoặc vệt sáng trang trí. Dùng nguyên tắc này để kiểm mẫu riêng. |
| [Real Time VFX](https://realtimevfx.com/) · [Chủ đề hướng dẫn](https://realtimevfx.com/tag/tutorials/13) | Diễn đàn có các bài cộng đồng về hiệu ứng, vật liệu và dựng hình thời gian thực. | Tra theo lỗi cụ thể. Kiểm lại trên thiết bị đích trước khi áp dụng mẹo của tác giả. |
| [Krita](https://krita.org/) · [Hướng dẫn hoạt ảnh](https://docs.krita.org/en/user_manual/animation.html) | Hướng dẫn chu kỳ bước chân, nhiều lớp và xuất hình. | Có thể thử cho mẫu nhân vật. Kiểm hai chân tại khung tiếp đất. |
| [LibreSprite](https://libresprite.github.io/) · [Kho dự án](https://github.com/LibreSprite/LibreSprite) | Có bảng màu, lớp, khung hình, xem trước và xem mờ khung liền kề. | Cân nhắc khi cần chỉnh từng điểm ảnh. Chỉ chọn công cụ thứ hai nếu giải quyết được lỗi mà công cụ đầu chưa đáp ứng. |
| [LDtk](https://ldtk.io/) · [Dữ liệu JSON](https://ldtk.io/docs/), [bộ nhập](https://ldtk.io/api/) | Có mô tả dữ liệu và danh sách bộ nhập từ cộng đồng, gồm Godot 4. | Chưa xác nhận tương thích. Chỉ thử khi chốt cách làm bản đồ, rồi so vị trí xuất hiện, cổng và va chạm trước và sau nhập. |
| [Audacity](https://www.audacityteam.org/) · [Find Clipping](https://manual.audacityteam.org/man/find_clipping.html) | Có thể đánh dấu đoạn quá mức gây méo tiếng. Dấu cũ không tự cập nhật sau sửa âm lượng. | Chạy lại sau chỉnh sửa trên bản thu được phép. Kiểm riêng âm đã trộn trong game. |
| [FFmpeg](https://ffmpeg.org/) · [ffprobe](https://ffmpeg.org/ffprobe.html) | Đọc thông tin luồng hình, âm và định dạng tệp. | Khi có bản ghi kiểm thử hợp lệ, dùng để xác nhận thông số. Thông số tệp không chứng minh độ trễ điều khiển. |
| [OBS](https://obsproject.com/) · [Hướng dẫn](https://obsproject.com/kb/quick-start-guide) | Có thể chọn nguồn thu, điều chỉnh thiết lập và ghi thử. | Nếu cần bằng chứng, chỉ ghi cửa sổ bản thử với dữ liệu giả. So hiệu năng khi bật và tắt ghi. Không phát trực tiếp. |

**Điểm cần thử riêng trên web.** Nếu chọn Godot, [hoạt ảnh 2D](https://docs.godotengine.org/en/stable/tutorials/2d/2d_sprite_animation.html) hỗ trợ khung rời hoặc bảng ảnh. [AudioStreamRandomizer](https://docs.godotengine.org/en/stable/classes/class_audiostreamrandomizer.html) có thể chọn biến thể âm. [AudioStreamPlayer2D](https://docs.godotengine.org/en/stable/classes/class_audiostreamplayer2d.html) hỗ trợ âm suy giảm theo khoảng cách và giới hạn số tiếng đồng thời trên từng nút. Tài liệu [Audio buses, mục Adding effects](https://docs.godotengine.org/en/stable/tutorials/audio/audio_buses.html) cảnh báo hiệu ứng xử lý trên đường âm thanh không hoạt động trên web ở chế độ Sample mặc định. Chuyển sang Stream có thể tăng độ trễ nếu không bật đa luồng. Cần so hai chế độ trước khi quyết định cách trộn âm. Kiểm tra lại tài liệu theo phiên bản engine được chọn.

### Kho tài nguyên và quyền bàn giao

| Nguồn | Bằng chứng và quyết định |
|---|---|
| [Kenney](https://kenney.nl/assets) | Trang danh mục trả 403. [Gói Kenney Game Assets 1 trên itch.io](https://kenney.itch.io/kenney-game-assets-1) ghi CC0 cho tài nguyên trong chính gói này. Chưa xác minh mọi gói Kenney và chưa mua hoặc tải gói. |
| [OpenGameArt](https://opengameart.org/) · [FAQ](https://opengameart.org/content/faq) | Có nhiều giấy phép. Kiểm từng mục, cách ghi công, điều kiện sửa đổi và chia sẻ trước khi nhập. |
| [Freesound](https://freesound.org/) · [FAQ](https://freesound.org/help/faq/) | Có CC0, CC BY và CC BY-NC. Kiểm nghĩa vụ ghi công và giới hạn thương mại cho từng âm. Chưa chọn âm nào. |
| [Sonniss](https://sonniss.com/) · [Điều khoản thư viện mua](https://sonniss.com/license/) | Phân biệt dùng âm đã cấp phép trong dự án với chuyển giao âm riêng lẻ. Điều khoản hạn chế chia sẻ, đặt điều kiện về người biên tập và cấm dùng để phát triển, huấn luyện hoặc cải thiện AI nếu chưa được cho phép cụ thể. Loại tệp âm loại này khỏi kho dùng chung và quy trình AI khi chưa có quyền phù hợp. |
| [itch.io](https://itch.io/game-assets) · [Một ví dụ](https://quaternius.itch.io/universal-animation-library) | Trang của tác giả ghi CC0 cho gói hoạt ảnh này. Ví dụ chỉ minh họa nơi tìm giấy phép. Không suy rộng sang gói khác hoặc coi mẫu 3D là tài nguyên 2D được chọn. |

**Trước khi lưu vào GitHub**, ghi tên tệp, tác giả, nguồn cụ thể, ngày, giấy phép, cách ghi công, thay đổi, quyền cho người khác lấy bản gốc và trạng thái duyệt. Khi quyền chỉ cho phép dùng trong sản phẩm, lưu bằng chứng và chỉ dẫn tiếp cận hợp lệ trong hồ sơ, không đưa tệp nguồn bị hạn chế vào kho. Không lưu khóa truy cập, thông tin thanh toán hoặc dữ liệu cá nhân. Chỉ đưa vào game sau khi kiểm được quyền và sự phù hợp với [yêu cầu](YEU-CAU.md).
