# Hình ảnh và âm thanh của dự án

![Bản thử chơi đơn tại Làng Phong Vân với Kaito, thầy Ren và mộc nhân](anh-chup/game.png)

*Làng Phong Vân trong bản web chơi đơn cũ, khung 1366×768.* [Cách chạy thử](../kiem-thu/README.md) · [Yêu cầu cho bản online](../tai-lieu/YEU-CAU.md) · [Bàn giao dự án](../quan-ly/HANDOFF.md)

Ở mốc `45ad900`, bản thử đã có năm khu vực, nhân vật, hiệu ứng và âm thanh. Lần kiểm kê 0.12.2 ghi nhận hai bản nháp AI và 12 ảnh kiểm tra cũ còn nằm ngoài kho. Đã tìm lại **14 ảnh** đó. Tính cả ảnh bổ sung, hiện có 20 ảnh chụp và 3 ảnh AI, trong đó có một đề xuất đã rút. Bản thử vẫn nạp tài nguyên từ [ban-thu/assets](../ban-thu/assets/).

## Bốn ảnh mẫu của chủ dự án

Chưa có bốn tệp gốc trong kho. [Mục 3 của hồ sơ yêu cầu](../tai-lieu/YEU-CAU.md) mô tả từng mẫu. Nếu cần so sánh từng chi tiết, hãy lấy đúng ảnh gốc từ chủ dự án hoặc thư mục được chỉ định.

| Mẫu | Chi tiết cần đối chiếu |
|---|---|
| 01 · Làng ban ngày | Tán anh đào bên trái, quán gỗ, thác nước phía xa, cổng đỏ bên phải và đường ngang sáng. |
| 02 · Hai cảnh chung một ảnh | Rừng trúc có cầu đỏ và tượng cáo. Cảnh đêm có trăng đỏ, cổng đền và lá phong. |
| 03 · Nhân vật | Dáng chibi, tóc buộc cao, khăn đỏ. Tám tư thế nhẫn giả cùng người trong làng, mộc nhân và đối thủ. |
| 04 · Biểu tượng | Chân dung, bản đồ, nhẫn thuật, vật phẩm và trang bị trên nền tối. |

## Hai bản nháp AI chưa tích hợp

| [Làng hoa anh đào](thu-nghiem/lang-hoa-anh-dao.png) | [Nhân vật chibi](thu-nghiem/nhan-vat-chibi.png) |
|---|---|
| ![Đường làng, quán gỗ và cổng đỏ dưới tán hoa](thu-nghiem/lang-hoa-anh-dao.png) | ![Tám tư thế nhẫn giả, thầy, cô bán hàng, mèo, mộc nhân và bốn đối thủ](thu-nghiem/nhan-vat-chibi.png) |
| 1672×941 · Cảnh nền theo mẫu 01. | 1254×1254 · Bảng 4×4 có nền trong suốt theo mẫu 03. |

Hai ảnh giữ nguyên dữ liệu nguồn do công cụ AI xuất. Chưa có quyết định dùng chúng trong game. Bảng mới có 16 hình trong khi bản thử cắt 12 hình từ `hero.png`. Nếu chủ dự án duyệt thay đổi, cần đo lại vùng cắt, điểm đặt chân và thứ tự khung trong [world.js](../ban-thu/world.js). Chiều rộng 1254 điểm ảnh không chia hết cho bốn. Cần kiểm tra mép kiếm và khăn khi tách từng hình.

## 12 ảnh chụp kiểm tra cũ

Ảnh giữ tên cũ để tiện tìm theo tài liệu thử nghiệm. Chúng minh họa giao diện và cách hiển thị ở thời điểm chụp. Chưa xác định được mã phiên bản riêng cho từng ảnh. Xem [báo cáo kiểm thử](../quan-ly/TEST_REPORT.md) để biết các lượt kiểm tra có kết quả được ghi nhận.

| Khung hiển thị | Ảnh và nội dung |
|---|---|
| 1366×768 và 1280×880 | [Màn hình chính](anh-chup/game.png) và [cùng cảnh khi tăng chiều cao](anh-chup/mid.png). |
| 390×844 và 844×390 | [Khung dọc](anh-chup/tall.png) và [khung ngang](anh-chup/wide.png) để so vị trí nút và phần cảnh nhìn thấy. |
| 1280×880 | [Sổ nhiệm vụ](anh-chup/quest.png) → [chọn thuộc tính](anh-chup/choose.png) → [đánh mộc nhân 4/5](anh-chup/battle.png) → [bảng thưởng](anh-chup/reward.png). |
| 1280×800 | [27 biểu tượng](anh-chup/icons.png) và [32 biểu tượng](anh-chup/icons-more.png) ở nhiều kích thước. Bảng sau có thêm Phong, Thủy, Thổ, phân thân và thế thân. |
| 1700×900 và 1500×1260 | [Bảy đối thủ khi đứng và tấn công](anh-chup/enemy-view.png) cùng [tám khung chuyển động mỗi loại](anh-chup/enemy-walk.png). |

**Lưu ý về lối chơi.** Ảnh chọn thuộc tính ghi lại cách chơi cũ. Theo [quyết định 01](../tai-lieu/LUONG-CHOI.md), bản online sẽ xác định thiên hướng ngẫu nhiên một lần, giữ kín rồi cho người chơi khám phá qua giấy thử.

## Bản chụp lần hai và ý tưởng đã rút

- [Tám ảnh chụp đối chiếu](doi-chieu-lan-hai/) lấy từ thư mục kiểm tra chuyển máy cũ. Tên tệp trùng với tám ảnh ở trên nhưng dữ liệu khác. Không dùng làm bằng chứng vừa kiểm thử trên thiết bị thật.
- [Minh họa hộ tống trong rừng trúc](thu-nghiem/ho-tong-rung-truc.png) là bản nháp AI của 09A đã rút, 1672×941. Chỉ lưu lịch sử. Không lấy người đưa thư, phục kích hay vị trí của tổ trong ảnh làm yêu cầu. Xem [đính chính](../tai-lieu/KIEM-CHUNG-PHIM.md).
- [Bốn ảnh dựng lại](../tai-lieu/anh-dung-lai/README.md) ở mốc 0.15 thuộc bộ riêng. Cả ảnh dựng và bản nháp đều không thay thế bốn tệp gốc.

## Tài nguyên bản thử đang dùng

Mỗi liên kết dưới đây dẫn thẳng tới tệp cần dùng trong [bản thử](../ban-thu/). Bốn tệp PNG trùng khớp với bốn ảnh AI đã tạo cho bản thử và chỉ được lưu một lần trong kho.

| Tệp | Kích thước | Cách dùng |
|---|---|---|
| [village.png](../ban-thu/assets/village.png) | 1672×941 | Làng Phong Vân, dùng cả ảnh. |
| [land.png](../ban-thu/assets/land.png) | 1182×1330 | Rừng Trúc ở nửa trên, Đấu Trường ở nửa dưới. Mỗi cảnh cao 665 điểm ảnh. |
| [moon.png](../ban-thu/assets/moon.png) | 1182×1330 | Thác Nguyệt ở nửa trên, Thành Huyết Nguyệt ở nửa dưới. Mỗi cảnh cao 665 điểm ảnh. |
| [hero.png](../ban-thu/assets/hero.png) | 1448×1086 | Bảng hình nền trong suốt. Tám tư thế Kaito, thầy Ren, chị Mây, Rin và Hồ ly. Xem `spriteRects` trong [world.js](../ban-thu/world.js). |

| Thành phần | Nơi tạo hoặc nạp |
|---|---|
| Biểu tượng | [icons.js](../ban-thu/icons.js) vẽ từng biểu tượng 32×32 bằng `pixelIcon`. Ảnh chụp bảng biểu tượng chỉ dùng để so hình. |
| Đối thủ | [enemies.js](../ban-thu/enemies.js) vẽ bảy loại bằng `drawEnemy`. [data.js](../ban-thu/data.js) lưu tên và chỉ số. |
| Hiệu ứng và giao diện | [world.js](../ban-thu/world.js) hiển thị nhân vật, cảnh và hiệu ứng. [ui.js](../ban-thu/ui.js) và [game.css](../ban-thu/game.css) điều khiển bảng, nút và chữ. |
| Âm thanh | [audio.js](../ban-thu/audio.js) tạo nhạc làng, nhạc giao tranh và hiệu ứng bằng Web Audio. Bật nút loa trong game để nghe. Bản thử không cần tệp nhạc hoặc bản thu từ phim. |
| Phông chữ | [Bold.ttf](../ban-thu/assets/Bold.ttf) là Be Vietnam Pro ExtraBold. [Medium.ttf](../ban-thu/assets/Medium.ttf) là Be Vietnam Pro SemiBold. Cả hai được khai báo trong [game.css](../ban-thu/game.css). |

## Nguồn và quyền sử dụng

Giữ [giấy phép SIL Open Font License 1.1](../ban-thu/assets/OFL.txt) của nhóm tác giả Be Vietnam Pro khi phân phối phông chữ. Giấy phép này chỉ áp dụng cho phông. Việc có ảnh tham khảo, ảnh do AI tạo hoặc ảnh chụp trong kho chưa xác nhận quyền phát hành. Trước khi đưa tài nguyên vào bản công bố, đối chiếu nguồn, quyền sử dụng và yêu cầu ghi công theo [hướng dẫn quản lý tài nguyên](../.agents/skills/asset-management/SKILL.md).
