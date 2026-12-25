# Thú triệu hồi · tư thế chờ

![Tám thú](thu.png)

Một bảng PNG nền trong 512 × 256, đọc từ trái qua phải theo [mã loài](../../../game/luat/thu.js). Mỗi ô 128 × 128, neo chân (64, 116), quay phải.

| Hàng | Cột 1 | Cột 2 | Cột 3 | Cột 4 |
|---|---|---|---|---|
| 1 | [Cóc](coc.tres) | [Rắn](ran.tres) | [Ốc sên](sen.tres) | [Chó nhẫn](cho.tres) |
| 2 | [Khỉ](khi.tres) | [Diều hâu](dieu.tres) | [Rùa](rua.tres) | [Mèo nhẫn](meo.tres) |

Chép cả thư mục vào Godot 4. Dùng AtlasTexture tương ứng làm texture của Sprite2D, centered bật, offset (0, -52), lọc Nearest. Thử scale 0.5 khi đi cạnh học viên. Lật bằng flip_h. Đây là hình tĩnh, chưa có động tác chạy và ra đòn.

Codex tạo với ImageGen theo mẫu 2 và đóng gói bằng ImageMagick ngày 25/12/2026. Khăn đỏ và ghim vàng là phương án thử để phân biệt thú đồng hành với thú rừng. Dành cho bản thử nội bộ, chưa duyệt phát hành. SHA-256 trong danh mục kho.
