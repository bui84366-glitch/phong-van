# 32 kỹ năng cho dự án ninja online

Game Director là vai trò 01 trong nhóm A. Mỗi nhóm có tám hướng dẫn. Mỗi tệp nêu việc cần làm, quy trình, điều kiện đạt, cách kiểm thử và nơi chuyển kết quả. Có thể đọc bằng bất kỳ công cụ nào mở được Markdown. Các tệp này không tự chạy hay tiêu hạn mức khi nằm trong kho.

**Cách dùng** — Chọn một công việc trong [TODO](../quan-ly/TODO.md). Mở hướng dẫn 01 và các số liên quan. Chỉ định một người sửa từng tệp, người còn lại đọc và phản biện. Chuyển cho 30 kiểm tra, sau đó 32 cập nhật sáu tệp cùng nhánh. Những mục chưa được duyệt dừng ở phân tích.

## Sáu chặng sản xuất

Giữ 24 bước trong [tiến độ](../quan-ly/PROJECT_STATUS.md) làm quy trình kiểm soát. Bảng dưới quy định sử dụng kỹ năng theo sản phẩm cần tạo. Bước 13 về Git được áp dụng xuyên suốt ngay từ bây giờ. Kiểm thử diễn ra sau mỗi thay đổi. Cột vai trò là danh sách để chọn theo việc, tránh mở toàn bộ một lượt.

| Chặng | Bước liên quan | Vai trò có thể dùng ngoài 01, 30, 32 | Kết quả cần có để đánh giá |
|---|---|---|---|
| 1 · Nghiên cứu và thiết kế | 01–09 | 02–08, 13, 17, 22, 24, 25–29 | Quy tắc có nguồn, phạm vi, kế hoạch được duyệt, luồng tạo nhân vật và dự kiến tải. |
| 2 · Bản đồ và nhân vật | 10–12 | 09, 16–20, 22–25 | Bản mẫu di chuyển, camera, điểm vào khu, kiểm tra trên khung hình hẹp. |
| 3 · Chiến đấu | 10–12, 15 | 07, 10–12, 18–19, 21–23, 25 | Đòn đánh, kỹ năng, đối thủ và tín hiệu hình, tiếng khớp luật đã duyệt. |
| 4 · Nhập vai | 12, 14–16 | 05–08, 11, 13–15, 22, 27 | Nhiệm vụ, tiến độ, túi đồ và trang bị trong phạm vi. Thử nhận thưởng lặp. |
| 5 · Online | 14–20 | 04, 10, 13, 16, 25–29, 31 | Nhiều phiên thật gặp nhau, máy chủ quyết định trạng thái, khôi phục khi mất mạng. Chỉ kiểm PvP khi đã duyệt. |
| 6 · Hoàn thiện | 19–24 | 07, 08, 22–24, 26–29, 31 | Kiểm thử hồi quy, tải, an toàn, giấy phép, phương án phục hồi và quyết định phát hành riêng. |

**Rủi ro cần xử lý sớm** — Nếu tới chặng 5 mới nghĩ về đồng bộ, có thể phải làm lại chiến đấu và lưu trữ. Đề xuất ngay chặng 1 mô tả máy chủ được quyết định điều gì. Sau khi duyệt kế hoạch, thử hai phiên cùng vào một khu trước khi nhân rộng nội dung. Mục kiểm tra nhỏ này cần được duyệt trong kế hoạch.

Cột cuối ghi kết quả rà hồ sơ 0.17 và những kiểm tra còn thiếu. Các kết quả bản cũ dẫn từ [kiểm thử](../quan-ly/TEST_REPORT.md), [đối chiếu](DOI-CHIEU.md) và [bàn giao](../quan-ly/HANDOFF.md). Chưa triển khai 32 dịch vụ hay chạy 32 tác nhân.

## A · Thiết kế và quản lý

| Số | Vai trò và tệp hướng dẫn | Khi nào cần dùng | Kết quả rà hồ sơ |
|---|---|---|---|
| 01 | [Game Director](../.agents/skills/game-director/SKILL.md) | Điều phối một mốc phát triển, chọn vai trò và phân công tệp. | Theo dõi lựa chọn mẫu 2 và câu 11 đã duyệt. Giữ riêng các giả định chưa chốt. |
| 02 | [Game Research](../.agents/skills/game-research/SKILL.md) | Kiểm chứng tư liệu về phim và game tham khảo để đưa ra lựa chọn có căn cứ. | Đã đối chiếu tập, nhân vật và nguồn NRO. |
| 03 | [Game Design](../.agents/skills/game-design/SKILL.md) | Chuyển ý tưởng đã duyệt thành luật chơi có thể nghiệm thu. | Đã chốt 01–10. Tự luyện trong lúc chờ chưa quyết định cách tính kết quả. |
| 04 | [Game Architecture](../.agents/skills/game-architecture/SKILL.md) | Xác định phần việc của máy người chơi, máy chủ, nơi lưu và giao diện giữa chúng. | Chưa chọn công nghệ. Ngăn hiểu nhầm danh sách công nghệ trong ZIP là quyết định. |
| 05 | [World Building](../.agents/skills/world-building/SKILL.md) | Tổ chức làng, gia tộc, học viện, địa danh và tuyến truyện gốc. | Giữ làng trước gia tộc. Chưa chốt danh sách được chơi. |
| 06 | [Progression Design](../.agents/skills/progression-design/SKILL.md) | Lập lộ trình học viên, Hạ nhẫn, học nhẫn thuật và phát triển gia tộc. | Bản cũ tự tăng hạng theo tiến độ truyện. |
| 07 | [Game Balance](../.agents/skills/game-balance/SKILL.md) | Đo độ khó, tốc độ học và tương quan các kỹ năng. | Các hệ số trong ZIP chưa đo hoặc duyệt. |
| 08 | [Game Economy](../.agents/skills/game-economy/SKILL.md) | Đánh giá nguồn thu, nơi tiêu, vật phẩm và rủi ro nhân đôi. | Phân biệt sự kiện NRO với cơ chế kinh tế chưa duyệt. |

## B · Lập trình hệ thống

| Số | Vai trò và tệp hướng dẫn | Khi nào cần dùng | Kết quả rà hồ sơ |
|---|---|---|---|
| 09 | [Character Controller](../.agents/skills/character-controller/SKILL.md) | Xử lý di chuyển, chạy và nhảy trên bàn phím, cảm ứng. | Có bài thử di chuyển cũ. Chưa kiểm máy di động thật. |
| 10 | [Combat System](../.agents/skills/combat-system/SKILL.md) | Xác định vùng đánh, né, trúng đòn, sát thương, gục và hồi phục. | 25 lượt mô phỏng chiến đấu thuộc bản cũ. |
| 11 | [Ability System](../.agents/skills/ability-system/SKILL.md) | Quản lý điều kiện học, dùng thuật, tiêu hao chakra và hồi chiêu. | Đổi hệ tự do trong bản cũ lệch luật đã duyệt. |
| 12 | [Enemy AI](../.agents/skills/enemy-ai/SKILL.md) | Thiết kế hành vi đối thủ và trùm theo tình trạng chiến đấu. | 280 lượt vẽ đối thủ chưa kiểm hành vi nhiều người. |
| 13 | [Quest System](../.agents/skills/quest-system/SKILL.md) | Quản lý nhận, theo dõi và trả nhiệm vụ chính, phụ, cá nhân hoặc tổ đội. | [Hai nhiệm vụ chính 11–12 và ngoại truyện 11](YEU-CAU.md#6-ba-nhiệm-vụ-cũ-còn-ở-đâu) còn ở bản cũ, chờ duyệt trước khi dùng lại. |
| 14 | [Inventory System](../.agents/skills/inventory-system/SKILL.md) | Quản lý vật phẩm trong túi, trang bị và sử dụng. | Chỉ có túi cục bộ, chưa xác minh lưu nhiều thiết bị. |
| 15 | [NPC System](../.agents/skills/npc-system/SKILL.md) | Điều khiển tương tác với thầy, người bán và nhân vật trong làng. | Thầy và đồng đội cục bộ không chứng minh có người thật. |
| 16 | [Map System](../.agents/skills/map-system/SKILL.md) | Quản lý khu vực, địa hình, lối chuyển và camera. | Năm khu cũ chưa được duyệt thành năm làng. |

## C · Đồ họa và âm thanh

| Số | Vai trò và tệp hướng dẫn | Khi nào cần dùng | Kết quả rà hồ sơ |
|---|---|---|---|
| 17 | [Character Design](../.agents/skills/character-design/SKILL.md) | Thiết kế ngoại hình gốc nhất quán cho học viên, thầy và đối thủ. | 101 tên là tư liệu, chưa có hồ sơ tạo hình hoàn chỉnh. |
| 18 | [Sprite Generation](../.agents/skills/sprite-generation/SKILL.md) | Chuẩn bị ảnh nhân vật 2D và từng bộ phận cho hoạt ảnh. | Bảng nhân vật dựng lại có nền trắng, khác tệp đang dùng. |
| 19 | [2D Animation](../.agents/skills/2d-animation/SKILL.md) | Lập nhịp đứng, chạy, nhảy, đánh, trúng đòn và kết ấn. | Chưa đo từng khung chuyển động so với nguồn. |
| 20 | [Tilemap Design](../.agents/skills/tilemap-design/SKILL.md) | Bố trí đường ngang, công trình, cây và lớp cảnh theo ô. | Bốn hình dựng lại không thay tệp gốc hay bản đồ có va chạm. |
| 21 | [VFX Design](../.agents/skills/vfx-design/SKILL.md) | Thiết kế tín hiệu cảnh báo, thi triển thuật, va chạm và biến hình. | Số hiệu ứng trong ZIP chỉ là đề xuất. |
| 22 | [Game UI/UX](../.agents/skills/game-ui-ux/SKILL.md) | Thiết kế màn hình, thanh trạng thái, điều khiển và luồng thao tác. | UX-01 còn mở, chưa nghiệm thu tương phản chữ. |
| 23 | [Sound Design](../.agents/skills/sound-design/SKILL.md) | Xây dựng âm thanh môi trường, bước chân, chiến đấu và tín hiệu nhận thưởng. | Đã có kết quả tín hiệu, chưa đối chiếu bằng tai. |
| 24 | [Asset Management](../.agents/skills/asset-management/SKILL.md) | Kiểm kê hình, âm thanh, phông chữ và bằng chứng quyền sử dụng. | Vẫn thiếu bốn mẫu gốc và hai ảnh AI thử nghiệm. |

## D · Online, kiểm thử và vận hành

| Số | Vai trò và tệp hướng dẫn | Khi nào cần dùng | Kết quả rà hồ sơ |
|---|---|---|---|
| 25 | [Multiplayer Networking](../.agents/skills/multiplayer-networking/SKILL.md) | Đồng bộ vị trí, hành động và kết quả giữa nhiều người chơi. | Chưa có hai phiên nối chung để thử. |
| 26 | [Game Server](../.agents/skills/game-server/SKILL.md) | Định nghĩa trách nhiệm máy chủ, khu vực và vòng đời phiên chơi. | Hơn 1.000 người là mục tiêu, chưa đo. |
| 27 | [Database Design](../.agents/skills/database-design/SKILL.md) | Thiết kế lưu tài khoản, nhân vật, tiến độ và vật phẩm an toàn. | Bản cũ lưu trong trình duyệt, chưa có cơ sở dữ liệu dùng chung. |
| 28 | [Social System](../.agents/skills/social-system/SKILL.md) | Quy định tổ đội, lời mời và phạm vi tương tác trong thế giới chung. | Bù AI chỉ được duyệt trong nhiệm vụ truyện sau tốt nghiệp. |
| 29 | [Anti-Cheat](../.agents/skills/anti-cheat/SKILL.md) | Bảo vệ tính nhất quán của trạng thái bằng kiểm tra phía máy chủ. | Chưa có máy chủ xác nhận hành động hay giao dịch. |
| 30 | [Game QA](../.agents/skills/game-qa/SKILL.md) | Kiểm chứng từng yêu cầu bằng kết quả có thể làm lại. | Kiểm lại chỉ mục, nguồn, bản sao sạch và ZIP. |
| 31 | [Performance Optimization](../.agents/skills/performance-optimization/SKILL.md) | Đo và tối ưu tốc độ khung hình, bộ nhớ và mạng. | Chưa có phép đo tải, bộ nhớ và khung hình trên thiết bị đích. |
| 32 | [Project Handoff](../.agents/skills/project-handoff/SKILL.md) | Duy trì sáu tệp phối hợp và đồng bộ nhánh làm việc qua GitHub. | Đối chiếu SHA-256, lịch sử nhánh, nhật ký và sáu báo cáo. |

## Áp dụng ở giai đoạn 01 · Mốc 0.20

Đã kiểm các tiêu chí trong 32 hướng dẫn. Bảng này cho biết phần nào dùng ngay khi rà hồ sơ và phần nào phải chờ bản thử. Không tính một hướng dẫn thành một kết nối hoặc một phép thử đã chạy.

| Vai trò | Kết quả đối chiếu |
|---|---|
| 01–03, 05–06 | [Sửa hành trình 01–10](DOI-CHIEU.md), tách lớp học, tổ mới, phân công và kỹ năng rèn luyện. |
| 04, 07–08, 11, 13–15 | [Luồng chơi](LUONG-CHOI.md) giữ thiên hướng qua lần thử, kiểm quyền trước khi bù người và tách thầy khỏi ba vị trí. Chưa định điểm, hệ số khắc chế, vật phẩm hay phần thưởng khi chờ. |
| 09–10, 12, 16 | Kiểm lại mô phỏng di chuyển, chiến đấu, chuyển khu và hiển thị đối thủ của bản cũ. Chưa có kết quả nhiều người. |
| 17–24 | Dùng [nhận diện mẫu](../input/anh-mau/README.md) để tránh nhận nhầm phụ kiện với băng tốt nghiệp. Đã kiểm biểu tượng và tín hiệu cũ. Còn thiếu ảnh gốc, đo hoạt ảnh, hiệu ứng, tương phản và nghe thử trên thiết bị. |
| 25–29, 31 | [Q06–Q10](LUONG-CHOI.md) phân biệt quyền nhận việc, người đang chơi và hàng đợi ngoài game. Chờ máy chủ để kiểm lưu, khôi phục, chống ghi lặp và đo tải. |
| 30, 32 | Rà chéo nguồn, ghi giới hạn, so bản tải GitHub với ZIP và kiểm danh mục trước khi bàn giao. |
