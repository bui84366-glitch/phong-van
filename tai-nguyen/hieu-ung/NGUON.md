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
