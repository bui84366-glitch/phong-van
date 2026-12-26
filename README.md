# Phong Vân

[Quyết định ngày 26/12 · 26 việc bổ sung và 6 ca kiểm đề xuất](quan-ly/ke-hoach/08-CHOT-BO-SUNG.md)

**[12 giai đoạn, 10 phiên bản và tiêu chuẩn đối chiếu phim](quan-ly/ke-hoach/TU-CO-BAN-DEN-NANG-CAO.md)**

[Tra vai, thuật và thú theo tập](tai-lieu/ra-soat/README.md) · [Bộ tài nguyên còn thiếu](tai-lieu/ra-soat/SAN-XUAT.md)

Game nhập vai ninja 2D màn hình ngang. Từ buổi đầu ở học viện, người chơi làm quen với bạn cùng lớp, học thuật và trưởng thành cùng đồng đội.

**[Kế hoạch hoàn thành game](quan-ly/ke-hoach/README.md)** · [Phần thiếu cần ghép](quan-ly/ke-hoach/07-GHEP-BAN.md) · [Việc tiếp theo](quan-ly/LO-TRINH-DE-DOC.md) · [Tìm tài nguyên](tai-nguyen/TRA-NHANH.md) · [Tìm theo lỗi](quan-ly/BAN-DO.md) · [Tất cả tệp](quan-ly/tra-cuu/README.md)

### Bắt đầu ở đây

Bản Godot hiện có từng cảnh chơi đơn riêng. Chưa chơi xuyên suốt 38 chặng hoặc kết nối trực tuyến. Để thử trên Windows, chọn **Code → Download ZIP**, giải nén và mở thư mục [godot](godot/) trên máy đã cài Godot. GitHub chỉ hiện nội dung tệp lệnh.

| Muốn thử | Nhấp đúp | Cách nhận ra |
|---|---|---|
| Học buổi đầu | [Buoi-hoc.cmd](godot/Buoi-hoc.cmd) | [Gặp thầy và bốn bạn](godot/canh/buoi_hoc.tscn), đánh mộc nhân, lưu tiến độ. |
| Chiến đấu | [Choi.cmd](godot/Choi.cmd) | [Sân phân thân](godot/canh/san_thu.tscn) mặc định khi nhấn F5. |
| Thử từng vai | [San-luyen.cmd](godot/San-luyen.cmd) | [Sân B18](godot/SAN-LUYEN.md) có 36 vai tập đánh và 14 vai hỗ trợ diễn động tác. |
| So năm học viên | [Xem-lop.cmd](godot/Xem-lop.cmd) | [Cảnh xem lớp](godot/canh/xem_lop.tscn) dùng 1 xem sân, 2 xem gần, 3 xem tranh hộ tống. |

[![Sân học viện B18 · Mẫu duy nhất đã duyệt](game/anh-mau/san-nam-nguoi-b18.png)](game/anh-mau/san-nam-nguoi-b18.png)

*Ảnh chuẩn sân học viện B18.* [Quy tắc điều khiển](game/DIEU-KHIEN-B18.md) · [Hạ Phong B](tai-nguyen/nhan-vat/chot-05/ha-phong/README.md) · [Thầy Bạch Mộc](tai-nguyen/nhan-vat/chot-05/bach-moc/README.md) · [Tra 117 nhân vật](tai-nguyen/nhan-vat/README.md). Bố cục cảm ứng đầy đủ còn cần kiểm trong game.

## Bạn cần gì?

| Việc | Mở ở đây |
|---|---|
| Theo dõi công việc | [Tiến độ](quan-ly/PROJECT_STATUS.md) · [Việc cần làm](quan-ly/TODO.md) · [Lỗi](quan-ly/BUGS.md) · [Báo cáo](quan-ly/README.md) |
| Đọc truyện | [Thiết kế toàn game](game/THIET-KE-TONG-THE.md) · [Chín bài học](game/COT-TRUYEN.md) · [38 chặng](game/HANH-TRINH.md) · [Điện ảnh và ngoại truyện](game/NGOAI-TRUYEN.md) |
| Tra luật | [Thi học thuật](game/he-thong/THI-HOC-THUAT.md) · [Nguồn thuật và trang bị](game/he-thong/THUAT-VA-TRANG-BI.md) · [Nhánh làm thầy](game/LAM-THAY.md) |
| Tìm nội dung đã chốt | [Yêu cầu](tai-lieu/README.md) · [Lịch sử đầu vào](input/README.md) · [Bản ghi quyết định](tai-lieu/NHAT-KY-CAU-HOI.md) |
| Tìm hình, tiếng hoặc nguồn gốc | [Thư viện](tai-nguyen/README.md) · [Giao diện](game/giao-dien/README.md) · [Biên bản dọn kho](quan-ly/DON-KHO.md) |
| 📦 Xem bộ ảnh đầu vào 05 | [Ảnh xem nhanh](bo-tai-nguyen/XEM-NHANH.png), [cả bộ](bo-tai-nguyen/README.md) |
| 🧪 Kiểm tra dự án | [Cách kiểm](kiem-thu/README.md) · [Lưu và khôi phục từng mốc](kiem-thu/LUU-GIT.md) |
| 🤖 Giao việc cho AI | [AGENTS.md](AGENTS.md), rồi [bàn giao](quan-ly/HANDOFF.md) |

### Hướng dẫn chi tiết và các bản trước

- [Mở dự án để chỉnh sửa](godot/Mo-Godot.cmd). Chọn cảnh rồi nhấn F6 để chạy riêng. [Mở sân luyện](godot/canh/san_luyen.tscn) hoặc [xem cách chơi sân phân thân](godot/PHAN-THAN.md).
- Trên Windows, dùng tệp trong bản sao Git đã kiểm. Bấm C sáu lần từ cấp 1 rồi bấm 2 để gọi tám bóng. Khi có địch ở gần, bấm 2 lần nữa sau khi bóng hiện đủ 0,6 giây. Giữ quyền di chuyển hoặc bấm J để lao theo.
- Mất tiến độ sau khi đóng game thì xem dòng **04** trong bản đồ lỗi. Ghi các bước đã làm và kết quả vào [mẫu giao việc](quan-ly/GIAO-VIEC.md).
- [Hành trang, nhiệm vụ và bản đồ theo hướng NRO](tai-lieu/YEU-CAU.md#giao-diện-và-vật-phẩm-sẽ-dùng-thế-nào) · [Ba nhiệm vụ cũ còn ở đâu?](tai-lieu/YEU-CAU.md#6-ba-nhiệm-vụ-cũ-còn-ở-đâu)
- **Claude và AI tiếp quản** · Đọc [CLAUDE.md](CLAUDE.md) và [bàn giao](quan-ly/HANDOFF.md) trên nhánh `main` trước khi làm tiếp.

## Chạy bản web cũ trên máy tính

[Bản web chơi đơn](ban-thu/) dùng để đối chiếu. Lịch sử phân tích ở giai đoạn 01 nằm trong [các báo cáo](quan-ly/README.md).

1. Chọn nhánh `main`, bấm **Code → Download ZIP**, rồi giải nén.
2. Mở cửa sổ lệnh trong thư mục vừa giải nén (máy cần có Python).
3. Gõ `python -m http.server 4173 --bind 127.0.0.1 --directory ban-thu`
4. Mở trình duyệt, vào `http://127.0.0.1:4173`

## Góp ý và sửa

Kho công khai theo lựa chọn của chủ dự án. Ai có liên kết cũng xem được. Bạn có thể góp ý trong cuộc trò chuyện bằng tên màn chơi, điều bạn thấy và điều bạn muốn đổi. Người cùng làm cần được chủ dự án cấp quyền. Cách gửi bản sửa qua **Fork** và **Pull request** phụ thuộc quyền của kho.
