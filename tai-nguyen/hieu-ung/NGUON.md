# Nguồn tra cho hiệu ứng hình

Ngày 24/12/2026 theo UTC, đã đọc văn bản trên 10 trang tập chính thức và hai trang giới thiệu Chú Bé Rồng. Cả 12 trang trả HTTP 200. Chọn tập theo mã trong `game/luat/thuat.js`, tra đường dẫn từ `tai-lieu/DOI-CHIEU-720.csv`. Các tập ghi “bổ sung” giúp hiểu cách dùng một hệ trong bối cảnh khác. N là Naruto, S là Shippuden tính từ tập 1 của riêng loạt này. Khi đối chiếu với số tập chung trên trang chính thức, cộng 220 vào số S.

| Hệ và mã thuật | Tóm tắt xác nhận được gì | Đề xuất hình cho Phong Vân |
|---|---|---|
| Hỏa · `rong-lua` | [N30](https://naruto-official.com/en/anime/naruto1/list/01_254) kể đòn lửa trúng trực tiếp nhưng tổn thương nhẹ. [S142, bổ sung](https://naruto-official.com/en/anime/naruto2/list/01_586) nhắc lửa còn lại sau giao chiến. | Tách luồng lửa, dấu chạm và tàn lửa. Chỉ báo trúng khi có xác nhận. Đốm lửa còn lại chưa nói lên mức sát thương. |
| Phong · `luoi-gio` | [S301](https://naruto-official.com/en/anime/naruto2/list/01_745) ghi đòn Phong chưa xuyên giáp. Chưa xác nhận hình lưới hay trạng thái chậm. | Cung gió có khoảng rỗng, nhìn thấy khiên phía sau. Phân biệt gió chạm khiên với mục tiêu bị ảnh hưởng. |
| Lôi · `ngan-chim` | [N67](https://naruto-official.com/en/anime/naruto1/list/01_291) xác nhận dùng thuật mới để xuyên phòng thủ. [S143, bổ sung](https://naruto-official.com/en/anime/naruto2/list/01_587) nhắc kết hợp Lôi thuật và kiếm. | Tia gãy ngắn bám nơi phát đòn. Đầu tia ở tay khi đánh gần, ở lưỡi khi vũ khí hiện ra. Không lấy ví dụ kiếm để thêm vũ khí cho Ngàn Chim. |
| Thổ · `tuong-dat` | [N71](https://naruto-official.com/en/anime/naruto1/list/01_295) chỉ nêu trận đấu. [N112, bổ sung](https://naruto-official.com/en/anime/naruto1/list/01_336) mô tả nhà lao bằng đất có vách tái tạo. | Xếp phiến đá thẳng đứng, nhấn chân tường, để vụn rơi xuống. Không gán khả năng tái tạo của nhà lao cho Tường Đất. |
| Thủy · `nguc-nuoc` | [N8](https://naruto-official.com/en/anime/naruto1/list/01_232) xác nhận bị nhốt trong thủy lao. Tóm tắt có câu bị lặp, vẫn đọc được tình huống này. | Để màng nước ôm đích, bọt nổi dọc viền, giữa trong để thấy người bị giữ. Tách khỏi sóng đi ngang và gợn dưới chân. |

**Chỗ còn thiếu bằng chứng.** [N5](https://naruto-official.com/en/anime/naruto1/list/01_229) tập trung vào phối hợp. [S128](https://naruto-official.com/en/anime/naruto2/list/01_572) kể về chiến tranh và danh hiệu của ba nhẫn giả. Hai tóm tắt này chưa đủ để kết luận Cầu Lửa, Kéo Xuống Đất, Chưởng Gió hoặc Sóng Dữ trông ra sao dù mã tập xuất hiện trong bảng thuật. Giữ các mô tả hình riêng ở mức đề xuất.

**Khả năng đọc khi đông người.** [Gomobi](https://gomobi.vn/home/game/Chu-Be-Rong-6.html) giới thiệu điều khiển trực tiếp, có đồ họa pixel cho máy cấu hình thấp. [TeaMobi trên Google Play](https://play.google.com/store/apps/details?id=com.bluedragonss.boysss&hl=vi) giới thiệu cùng luyện tập và chiến đấu. Từ đó đề xuất thử giảm hạt trang trí của người khác trước, giữ rõ hướng đòn và nơi nguy hiểm, kiểm cả lúc tắt tiếng. Hai trang cùng giới thiệu một sản phẩm, chưa xác nhận thuật toán giảm hiệu ứng của NRO.

**Giới hạn.** Chỉ đọc văn bản công khai. Các đường nét, màu, điểm neo, số khung và nhịp phát do dự án đặt để thử, chưa đo từ phim hoặc NRO. Không dùng khung hình, âm thanh hay tài nguyên bên ngoài để dựng bộ này.

## Cách vẽ và thử chuyển động

Đọc văn bản ngày 25/12/2026 theo giờ Việt Nam. Cột phải là cách đề nghị thử trong `dung.cjs`. Các nguồn này không quy định số khung hay thông số cho Phong Vân.

| Bài kỹ thuật và điều rút ra | Áp dụng vào hình |
|---|---|
| [Riot Games · Visual Effects](https://www.riotgames.com/en/artedu/visual-effects) giải thích cách giữ nét chung cho cả trò chơi và phân biệt nguồn phát từng hiệu ứng. | Giữ nét viền tối ở mặt ngoài, chia khối thành mảng tối, màu chính và điểm sáng. Thu nhỏ rồi bỏ màu để thử xem còn phân biệt được lửa uốn, điện gãy và đá có mặt vát. |
| [Riot Games · Clarity in League, mục Abilities](https://www.leagueoflegends.com/en-us/news/dev/clarity-in-league/) ưu tiên đòn cần né, đường biên vùng trúng và hướng bay đọc được khi đứng hình. | Giữ đầu đạn sáng và đuôi thuôn. Trong `zap`, giữ hai khúc gãy chính tương đối ổn định, cho nhánh nhỏ bật nhanh rồi tắt trước lõi. Khi đông, bớt tia phụ trước khi giảm độ rõ của cảnh báo. |
| [Godot · Hạt 2D, mục Damping và Color Curves](https://docs.godotengine.org/en/stable/tutorials/2d/particle_process_material_2d.html) hướng dẫn hãm hạt bắn nhanh và đổi màu theo tuổi. | Trong phần Hỏa, cho các đốm rời đầu lửa ở nhịp khác nhau, ban đầu lao nhanh rồi chậm dần, cuộn lên và tắt ở đuôi. Kiểm cả chuyển tiếp từ khung cuối về khung đầu. |
| [Godot · Thuộc tính hạt, mục Animation](https://docs.godotengine.org/en/stable/tutorials/3d/particles/process_material_properties.html) nói về bảng khung khói, lửa và quan hệ giữa thời gian sống với nhịp phát. | Trong `cloud`, thử ba cụm lớn cùng vài cụm nhỏ lệch nhịp. Cho khói bung nhanh, tách phần giữa để thấy người, sau đó nổi chậm và tan dần. Dồn nét đậm ra biên ngoài để tránh các vòng tròn chồng nhau. |

## Rà hiệu ứng cũ và mới trên màn hình nhỏ

Đã đọc bảy tài liệu kỹ thuật ngày 25/12/2026 theo giờ Việt Nam. Đây là căn cứ để kiểm hình. Dự án chưa chọn công nghệ dựa vào các ví dụ này.

| Nguồn | Cách kiểm cho Phong Vân |
|---|---|
| [W3C · PNG 3, IHDR](https://www.w3.org/TR/png-3/) | Loại màu 6 có ba kênh màu và một kênh trong suốt. Với bộ này kiểm thêm độ sâu 8 bit mỗi kênh. Giá trị màu trong tệp chưa nhân với alpha. So viền trên nền sáng và tối để phát hiện quầng màu. |
| [MDN · Hiển thị pixel art](https://developer.mozilla.org/en-US/docs/Games/Techniques/Crisp_pixel_art_look) | Nét có thể không đều khi tỉ lệ điểm ảnh màn hình không nguyên. Thử cả kích thước chơi và phóng nguyên lần, đặc biệt là tia sét mảnh trên điện thoại nằm ngang. |
| [PixiJS · Anchor và pivot](https://pixijs.com/8.x/guides/components/scene-objects) | Điểm neo trong kho là tọa độ theo pixel từ góc trên trái. Nếu công cụ dùng tỉ lệ thì chia từng trục cho 128. Lật quanh điểm gắn để mũi kunai vẫn bám đường bay. |
| [Godot · AnimatedSprite2D](https://docs.godotengine.org/en/stable/classes/class_animatedsprite2d.html) | Phân biệt kết thúc với lặp. So khung 11 sang 0 khi đạn đang bay. Khi đạn biến mất phải dừng lặp. Trình xem có thể phát lại để duyệt. |
| [Godot · Area2D](https://docs.godotengine.org/en/stable/classes/class_area2d.html) | Kiểm va chạm bằng hình do luật quy định. So mép báo giáng với bán kính đòn thực tế. Tàn lửa ngoài mép không mở rộng vùng trúng. |
| [MDN · Giảm chuyển động](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion) | Khi thiết bị yêu cầu giảm chuyển động, kiểm trình xem mở ở hình tĩnh và vẫn cho xem từng khung. Giữ dấu nguy hiểm dễ đọc. |
| [W3C · WCAG 2.2, mục 2.3.1](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html) | Ưu tiên tránh nháy. Rà mọi khoảng một giây trên cả cảnh, kể cả nhiều đòn chồng lên nhau. Nếu vượt ba lần phải kiểm thêm ngưỡng nháy chung và nháy đỏ. Tốc độ phát khung không cho biết số lần nháy. |

**Kiểm độc lập tại mốc `0f75606`.** Đọc trực tiếp tệp trong Git. Có 22 bảng cũ và 58 bảng mới ở mốc này. Cả 80 bảng đều là PNG 512 × 384 RGBA8. Tất cả 960 ô có hình và có biên trong suốt. 264 khung rời cũ khớp từng điểm ảnh với bảng tương ứng. Danh mục có 29 hiệu ứng lặp và 20 điểm neo lệch tâm theo chiều ngang. Chưa đo nháy trên cảnh ghép, độ khớp va chạm trong trận hay độ rõ trên điện thoại thật.

## Tách vật liệu và đọc hướng · 25/12/2026

[Naruto 8](https://naruto-official.com/en/anime/naruto1/list/01_232) cho tình huống bị nhốt trong nước. Tiêu đề [tập 13](https://naruto-official.com/en/anime/naruto1/list/01_237) nêu gương băng, hai tóm tắt 13 và 14 trùng nội dung. [48](https://naruto-official.com/en/anime/naruto1/list/01_272), [49](https://naruto-official.com/en/anime/naruto1/list/01_273) và [126](https://naruto-official.com/en/anime/naruto1/list/01_350) gợi ý phân biệt cát bao thân với tường chắn. Cấu trúc hạt, hình móc, lớp vảy, cánh bọ, điểm neo và nhịp đều tự thiết kế.

[Ảnh Gomobi](https://gomobi.vn/home/images/screenshot/1458721603_screen640x640-2.jpeg) cho thấy nền nhiều chi tiết và nhân vật nhỏ. Thử đọc dấu khi nền sáng lẫn tối. [Riot về độ rõ](https://www.leagueoflegends.com/en-us/news/dev/clarity-in-league/) giải thích thứ tự ưu tiên. Giữ viền nguy hiểm và chỗ trống ở tâm. [Godot](https://docs.godotengine.org/en/stable/tutorials/2d/2d_sprite_animation.html) và [MDN](https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/imageSmoothingEnabled) giúp kiểm cách đọc bảng và phóng nét. Theo [hướng dẫn tránh nhấp nháy](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html), tránh chớp sáng toàn màn hình. Chưa đo ngưỡng chớp của cảnh nhiều người.

### Tụ ở tay, giáp và đường truyền

[Tập 75](https://naruto-official.com/en/anime/naruto1/list/01_299) nhắc đòn điện và hao chakra. [Shippuden 85](https://naruto-official.com/en/anime/naruto2/list/01_529) nhắc cả thuật xoáy và đòn sét. [Shippuden 6](https://naruto-official.com/en/anime/naruto2/list/01_450) có khiên cát lớn. Kiểm thêm [86](https://naruto-official.com/en/anime/naruto1/list/01_310), [Shippuden 15](https://naruto-official.com/en/anime/naruto2/list/01_459), [155](https://naruto-official.com/en/anime/naruto2/list/01_599) và [202](https://naruto-official.com/en/anime/naruto2/list/01_646). Các tóm tắt này chưa đủ xác nhận từng chi tiết hình. Riêng 155 mô tả bài tập đứng yên, không chứng minh hai người truyền chakra qua tay. Mã phim trong bảng luật là đầu mối, không xác thực nét vẽ. Sáu hình mới làm theo mô tả nội bộ ở thuat.json. Kiểm lại trước khi dùng làm căn cứ nội dung.
