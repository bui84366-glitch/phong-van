# Hình từ đoạn chat “Trạm Gió” · 23/12/2026

Trạm Gió là tên cũ của ý tưởng làm game giống NRO dựa trên phim Naruto. Lời chủ dự án ở đoạn đó nằm trong [bản chép](../../input/CHAT-2026-12-23-DOAN-CU.md).

[![Nhân vật ráp từ mảnh rời](ghep-thu-nam.png)](ghep-thu-nam.png)

**Dùng để làm gì.** Đây là mẫu chia mảnh và thứ tự lớp cho nhân vật thay đồ được, đúng cách chủ dự án đã chọn: ghép từ đầu, áo, tay, quần, giày. Vẽ lại các mảnh này theo [B18](../../game/anh-mau/san-nam-nguoi-b18.png) rồi ráp bằng cùng cách.

**Chưa dùng thẳng vào game.** Nét trơn, không phải pixel như mẫu 2. Cả hai người đeo băng trán khắc chuông của Trạm Gió, học viên Phong Vân chưa được đeo. Đầu, tóc và băng trán còn dính liền, muốn đổi kiểu tóc phải vẽ tách ra. Chủ dự án chưa duyệt hình nào ở đây. Quyền phát hành chưa rà.

| Tệp | Nguồn | Nội dung | Cỡ | SHA-256 |
|---|---|---|---|---|
| [bo-phan-nam.png](bo-phan-nam.png) | ChatGPT | Nam, 14 mảnh rời: bốn đầu (thường, hét, đau, nhắm mắt), thân áo, vòng khăn, hai đuôi khăn, cuộn giấy, bắp tay, cẳng tay nắm, cẳng tay mở, đùi, cẳng chân | 1672×941 | `9dcadf768b5b076b85cf1542b3bc73b4b898e8107aa40c9f16abe11ccee04548` |
| [bo-phan-nu.png](bo-phan-nu.png) | ChatGPT | Nữ, 15 mảnh rời: như bản nam, thêm đuôi tóc, thay cuộn giấy bằng con diều | 1672×941 | `2fb77ebda9c13874d263d0e21f95ec557febf3b2d4b3fba41b9941a0d15efcdb` |
| [nhan-vat.png](nhan-vat.png) | ChatGPT | Nam và nữ, mỗi người đứng và chạy | 2172×724 | `e05509692717f05842bc91816034732c6543c55da3b8c4d2811865d31b952972` |
| [canh-lang.png](canh-lang.png) | Gemini | Làng trên vách núi, có đường đi thẳng ở dưới. Còn dấu ngôi sao của Gemini | 2688×1512 | `561e9ae38edfc81b9f9f9ade0030b91ba91b21fe7c068bcd823e81efee68b413` |
| [ghep-thu-nam.png](ghep-thu-nam.png) | Ráp bằng công cụ | Bản nam ráp từ mảnh rời, mười tư thế: đứng, bốn bước chạy, nhảy, rơi, đấm, trúng đòn, kết ấn | 1520×608 | `f0702a784c6c3664bbf1ce20944fb9312a1cdadf5cdab276acbab42ab481228e` |

## Cách ráp

Tạo thư mục `ra` trước.

```sh
python tai-nguyen/cong-cu/tach_nen_xanh.py tai-nguyen/tram-gio-23-12/bo-phan-nam.png ra/bpnam
python tai-nguyen/cong-cu/ghep_nhap.py ra ra/ghep-thu-nam.png
```

Đã chạy lại ngày 25/12/2026, ra đúng hình trên. Bản nữ cắt được 15 mảnh nhưng chưa đo khớp nên chưa ráp.

Thứ tự lớp từ sau ra trước: đuôi khăn, đồ đeo lưng, tay xa, chân xa, chân gần, thân áo, đầu, vòng khăn, tay gần. Tay và chân xa tô tối còn 80%.

## Lời nhắc đã dùng để vẽ

**canh-lang.png**, Gemini

```text
Create one 16:9 image. Background art for a 2D side-scrolling mobile MMORPG: hand-painted 2D game art, bright saturated colours, crisp edges, the look of classic Vietnamese mobile side-scrollers from the 2010s. Scene: a hidden village of ninja messengers built on misty cliffs. Bright azure sky, fluffy white clouds near the horizon, blue-grey karst mountains with pine trees far away, green meadow hills in the middle distance, wooden houses with curved red-brown tiled roofs, a tall wooden bell tower on a cliff, rope bridges between cliffs, paper lanterns, wind flags, one big leafy tree with a twisted trunk. Strict side view, no perspective on the ground: the bottom 20 percent of the picture is a straight, level walking path of pale stone bricks with bright green grass along its top edge and hanging grass below, running from the left edge to the right edge at one constant height. Keep the space just above the path open so that small characters can stand there. No characters, no animals, no text, no logo, no user interface, no watermark. Everything must be an original design.
```

**nhan-vat.png**, ChatGPT

```text
Create one landscape image (use your image generation tool, no other work needed). Original character art for a 2D side-scrolling mobile MMORPG, drawn like a classic Vietnamese mobile game sprite from the 2010s, in the spirit of Ngoc Rong Online, mixed with the feel of a shonen ninja anime. Four separate full-body figures in one row with wide empty gaps between them, all at the same scale, feet on the same line, on a flat solid pure green background (#00FF00), no shadows. Figure 1: boy ninja courier standing in a hero pose. Figure 2: the same boy running like a ninja, body leaning forward, both arms stretched back. Figure 3: girl ninja courier standing in a hero pose. Figure 4: the same girl running like a ninja. Proportions: about 2.3 heads tall, the head with its hair is more than half of the total height, stocky strong little body, wide shoulders, short thick arms, big clenched fists, short legs planted wide apart. Faces turned three-quarter to the right, everyone faces right. Stern determined eyes: big white eyes, small dark pupils, thick black V-shaped eyebrows, tiny nose and tiny mouth. Line and colour: thick clean black outline, crisp cel shading, glossy highlights on the hair, strong saturated colours, sharp edges like a finished game sprite, not a sketch, not 3D. Boy: tall wild spiky black hair with a deep blue shine swept up and back, red cloth headband with a steel plate engraved with a small bell, long orange scarf flying behind, sleeveless blue ninja jacket over a mesh shirt, rope belt with a bronze bell, bandaged forearms and shins, dark ninja trousers and sandals, a big paper scroll on his back. Girl: long high ponytail of dark red hair, the same kind of headband in purple, teal scarf, crimson ninja outfit with cream trim, dark leggings, bandaged forearms, a folding paper kite on her back. Family friendly adventure game, fully clothed. All designs must be new and original: no existing characters, no existing logos or village symbols, no text, no watermark.
```

**bo-phan-nam.png**, ChatGPT, nhắn tiếp trong cùng đoạn

```text
Great designs, keep them. Now make the animation parts for the same boy. One landscape image, flat solid pure green background (#00FF00), no shadows, no text, no labels, no grid lines. It is a cut-out parts sheet for a 2D skeleton animation tool such as Spine: every part is a separate piece, nothing touches anything else, wide empty gaps between pieces, all parts at exactly the same scale as the standing boy, with the same line weight, colours and light as the first picture, everything seen three-quarter and facing right. Every limb piece has a complete black outline and rounded ends, so that joints can overlap. New faces: keep his hair, headband, skin and proportions, but draw the face in the drawing style of a classic early-2000s Japanese TV ninja anime: clear almond-shaped eyes with a dark upper lid line, visible blue-grey irises with a small pupil and one white highlight, short simple eyebrows, a very small nose drawn with one short line, a small expressive mouth, soft round cheeks and a small chin, flat two-tone skin shading. Young, brave and a little cheeky. He must stay an original character: no whisker marks, no existing symbols. Row 1, four heads with hair and headband, cut cleanly at the neck, same size and same angle: calm with a confident little smile; shouting with open mouth and furrowed brows; hurt with one eye shut and gritted teeth; eyes closed. Row 2: the torso alone without head, arms and legs (sleeveless blue jacket, mesh shirt, rope belt with the bronze bell, short hip part of the dark trousers); the orange scarf loop that goes around the neck; the two long scarf tails flying to the left; the big paper scroll with its strap. Row 3, each hanging straight down: bare upper arm; forearm with bandages and a clenched fist; forearm with bandages and an open hand; thigh in dark trousers; lower leg with bandage and sandal, foot pointing right.
```

**bo-phan-nu.png**, ChatGPT, nhắn tiếp trong cùng đoạn

```text
Perfect parts sheet. Now make exactly the same kind of parts sheet for the girl ninja courier from the first picture. Same landscape layout, flat solid pure green background (#00FF00), no shadows, no text, no labels, no grid lines, every part a separate piece with wide empty gaps, nothing touching, the same scale, line weight, colours and light as the boy's parts sheet, everything three-quarter and facing right, limb pieces with a complete black outline and rounded ends. Her face in the same drawing style as the boy's new faces (classic early-2000s Japanese TV ninja anime): clear almond-shaped eyes with a dark upper lid line, visible amber irises with a small pupil and one white highlight, short simple eyebrows, a very small nose drawn with one short line, a small expressive mouth, soft round cheeks and a small chin. She must stay an original character. Row 1, four heads with her dark red hair and the purple headband with the bell plate, cut cleanly at the neck, WITHOUT the ponytail, same size and same angle: calm with a confident little smile; shouting with open mouth and furrowed brows; hurt with one eye shut and gritted teeth; eyes closed. Row 2: the torso alone without head, arms and legs (crimson ninja outfit with cream trim, short skirt-like hem, purple sash); the teal scarf loop that goes around the neck; the two scarf tails flying to the left, as two separate pieces; her long dark red ponytail with the golden hair ring as one separate piece, flying to the left with the ring at the right end; the folded paper kite she carries on her back. Row 3, each hanging straight down: bare upper arm; forearm with bandages and a clenched fist; forearm with bandages and an open hand; thigh in dark leggings; lower leg with bandage and sandal, foot pointing right.
```
