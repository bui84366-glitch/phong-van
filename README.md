# Phong Vân

**[Xem năm học viên trong Godot](godot/Xem-lop.cmd)** · [Mẫu đứng 01](tai-nguyen/ve-lai/ban-cung-lop/README.md). Phím 1 xem trong sân, 2 xem gần, 3 xem tranh hộ tống. Có thể mở [cảnh xem](godot/canh/xem_lop.tscn) rồi bấm F6. F5 vẫn chơi phân thân.

**[Chơi Phong Vân trong Godot](godot/PHAN-THAN.md)** · [Chạy game](godot/Choi.cmd) · [Mở sân để chỉnh sửa](godot/Mo-Godot.cmd) · [Tiến độ](quan-ly/PROJECT_STATUS.md)

Trên Windows, dùng tệp trong bản sao Git đã kiểm. Bấm C sáu lần từ cấp 1 rồi bấm 2 để gọi tám bóng. Khi có địch ở gần, bấm 2 lần nữa sau khi bóng hiện đủ 0,6 giây. Giữ quyền di chuyển hoặc bấm J để lao theo.

**[Bộ sân tập · Giao diện và phân thân](tai-nguyen/san-tap/README.md)** · [Xem nút và thanh trạng thái](tai-nguyen/san-tap/giao-dien.png) · [Xem 7 hiệu ứng](tai-nguyen/san-tap/phan-than.gif)

[Xem thử 12 thuật có tiếng](tai-nguyen/am-thanh/minh-hoa.mp4) · **[Thư viện âm thanh](tai-nguyen/am-thanh/README.md)** · [Phòng nghe 128 thuật sau khi tải](tai-nguyen/am-thanh/index.html)

**[Thư viện hiệu ứng hình](tai-nguyen/hieu-ung/README.md)** · [Trang xem sau khi tải](tai-nguyen/hieu-ung/index.html)

**Claude và AI tiếp quản** · Đọc [CLAUDE.md](CLAUDE.md) và [bàn giao](quan-ly/HANDOFF.md) trên nhánh `main` trước khi làm tiếp.

**Game nhập vai ninja 2D màn hình ngang.** Người chơi chọn làng và gia tộc, vào học viện rồi trưởng thành cùng đồng đội.

> Đang ở giai đoạn 01 (phân tích). Phần online chưa làm. Bản web hiện có chỉ chơi đơn.

[![Sân học viện · Phong cách đã chọn](game/anh-mau/man-hinh-2.png)](game/THIET-KE.md)

**Đã chọn phong cách của mẫu 2.** Đây là ảnh minh họa. [Xem ghi chú thiết kế](game/THIET-KE.md) · [So với các bản thử](tai-nguyen/ban-sua/README.md) · [Xem bản web đang chạy được](tai-nguyen/anh-chup/game.png) · [Bốn hình dựng theo mẫu](tai-lieu/anh-dung-lai/README.md)

**[Đọc thiết kế toàn game](game/THIET-KE-TONG-THE.md)** · [Chín bài mở đầu](game/COT-TRUYEN.md) · [38 chặng](game/HANH-TRINH.md) · [Điện ảnh và ngoại truyện](game/NGOAI-TRUYEN.md)

## Bạn cần gì?

| Muốn | Vào |
|---|---|
| 🎮 Chơi thử | [ban-thu/](ban-thu/) (xem cách chạy bên dưới) |
| 📖 Đọc về game | [tai-lieu/](tai-lieu/README.md) |
| 📋 Xem tiến độ, lỗi, việc cần làm | [quan-ly/](quan-ly/README.md) |
| 📥 Xem đề bài và trao đổi gốc | [input/](input/README.md) |
| 🎨 Chọn tài nguyên | [Hình theo mẫu 2](tai-nguyen/README.md) · [Phân biệt các bản đã sửa](tai-nguyen/ban-sua/README.md) |
| 📦 Xem bộ ảnh đầu vào 05 | [Ảnh xem nhanh](bo-tai-nguyen/XEM-NHANH.png), [cả bộ](bo-tai-nguyen/README.md) |
| 🧪 Kiểm tra dự án | [Cách kiểm](kiem-thu/README.md) · [Lưu và khôi phục từng mốc](kiem-thu/LUU-GIT.md) |
| 🤖 Giao việc cho AI | [AGENTS.md](AGENTS.md), rồi [bàn giao](quan-ly/HANDOFF.md) |

## Chạy bản chơi thử trên máy tính

1. Chọn nhánh `main`, bấm **Code → Download ZIP**, rồi giải nén.
2. Mở cửa sổ lệnh trong thư mục vừa giải nén (máy cần có Python).
3. Gõ `python -m http.server 4173 --bind 127.0.0.1 --directory ban-thu`
4. Mở trình duyệt, vào `http://127.0.0.1:4173`

## Góp ý và sửa

Ai cũng xem được. Muốn sửa, hãy bấm **Fork** rồi gửi **Pull request**, hoặc nhờ chủ dự án mời vào **Collaborators**.
