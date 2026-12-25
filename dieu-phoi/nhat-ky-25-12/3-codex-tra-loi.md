# 1. Claude làm kém ở đâu

**Sai lầm lớn nhất là để chủ dự án chờ quá lâu mới được nhìn thấy sản phẩm.**

- `godot/PHAN-THAN.md:55–60` xếp việc dựng sân chơi tận bước 4. Chủ dự án đã yêu cầu xem Godot trực tiếp từ 09:37.
- `godot/project.godot:8` khai báo cảnh `res://canh/san_thu.tscn`, nhưng tệp này chưa tồn tại.
- `godot/luat/phan_than.gd:8–25` mới có khung hàm. Chưa gọi được bản sao, chưa có đòn chung và đổi chỗ.
- `godot/cong-cu/xuat_bang.js:24` loại toàn bộ thuật thuộc nhóm `goi` khỏi danh sách chiêu thử. Vì thế 28 băng ghi chưa chứng minh phân thân hoạt động.
- `godot/thu/thu_bang_ghi.gd:66,84` chưa đối chiếu đầy đủ tọa độ dọc, mã thuật của sự kiện và thời gian trạng thái quái.
- `godot/PHAN-THAN.md:62–64` để trống kết quả dù đã có commit chuyển luật nền.

Claude làm được phần nền đáng giữ. Vấn đề nằm ở thứ tự triển khai, nghiệm thu và cách báo tiến độ.

**Tôi chưa duyệt kế hoạch hiện tại. Tôi đề nghị đưa sân chơi lên bước đầu tiên.**

# 2. Chủ dự án thật sự muốn gì

Theo `D:\PhongVan\nhat-ky\loi-chu-du-an.md`, xếp theo thứ tự ưu tiên hiện nay.

| Ưu tiên | Nguyên văn chủ dự án | Hiện trạng |
|---|---|---|
| 1 | “tất cả chiếu lên màn hình cho mình xem nhé mình chưa thấy gotdot đâu” | Chưa đạt |
| 2 | “Tôi muốn xây dựng kỹ năng phân thân cho nhân vật.” | Đã có thiết kế, thiếu chức năng |
| 3 | “giao bản Godot để tôi trực tiếp chơi thử.” | Chưa đạt |
| 4 | “bạn đưa chat gpt chỉ huy” | Đã phân vai, cần thực hiện đúng |
| 5 | “Mình muốn game cốt truyện chỉ là 1 phần phải giống nro nữa” | Có thiết kế và một phần luật |
| 6 | “Không làm lại những phần đã hoàn thành tốt.” | Có nhiều phần tái sử dụng được |
| 7 | “Làm đến đâu lưu github đến đó” | Mốc Godot chưa đồng bộ theo bàn giao |

Đích cuối là game nhập vai ninja 2D thế giới chung, có cuộc sống ngoài cốt truyện, luyện sức mạnh, săn trùm, giao dịch, bang hội và cạnh tranh giữa năm làng.

# 3. Kho đang có gì sai, mâu thuẫn hoặc cũ

| Vị trí | Vấn đề |
|---|---|
| `AGENTS.md:3,31` | Vẫn ghi chỉ có main và kho công khai. Bàn giao mới yêu cầu kho riêng tư và thư mục làm việc cách ly. |
| `game/KE-HOACH.md:21`, `game/THIET-KE.md:57` | Vẫn hướng dẫn dựng sân thử web. Mục tiêu trước mắt đã chuyển sang Godot. |
| `tai-lieu/YEU-CAU.md:42` | Bốc hệ ngẫu nhiên, trái quyết định tự chọn hệ tại `game/QUYET-DINH.md:54`. |
| `CLAUDE.md:43` | Cấm bạn máy trong học viện, trong khi `game/QUYET-DINH.md:39` cho phép tạm dùng khi chưa có mạng. |
| `game/KE-HOACH.md:29` | Ghi thiếu bạn học bốn làng, nhưng `game/luat/nguoi.js:53–61` đã có tên cho cả năm làng. |
| `game/luat/quai.js:137–142` | Người góp ít sát thương có thể mất tiến độ nhiệm vụ, trái `game/QUYET-DINH.md:73`. Ca kiểm dòng 39–41 của `quai.test.js` còn xác nhận hành vi này. |
| `godot/PHAN-THAN.md:23,31` | Ảo ảnh cho đòn xuyên qua nhưng luật trúng đòn chưa phân biệt rõ hai loại phân thân. |
| `dieu-phoi/goi.ps1:16` | Xóa câu trả lời cũ trước khi biết lần gọi mới thành công. Có nguy cơ mất kết quả. |

**Git hiện tại:** `lam/phan-than` tại `a7b8b46`. Main và bản ghi origin/main cục bộ tại `b4a658c`. Có thay đổi chưa commit trong `dieu-phoi/goi.ps1`.

Danh mục khớp **879/879 mã SHA-256**, còn thiếu 29 tệp mới. Sáu báo cáo vẫn dừng ở 0.40.8. Chưa thấy `GEMINI.md` và thư mục `memory/` theo yêu cầu mới.

# 4. Chọn lọc tài liệu và tài nguyên

Tôi đã xem bốn bảng ảnh và mở riêng mẫu 2.

| Phân loại | Tệp hoặc thư mục | Lý do |
|---|---|---|
| Dùng ngay | `game/QUYET-DINH.md` | Quyết định đã chốt |
| Dùng ngay | `game/anh-mau/man-hinh-2.png` | Chuẩn bố cục, màu sắc, tỷ lệ |
| Dùng ngay | `godot/luat/`, `godot/du-lieu/bang.json` | Nền chiến đấu hiện có |
| Dùng ngay | `bo-tai-nguyen/hinh/scenes/academy.png` | Nền sân gần mẫu 2 nhất |
| Dùng ngay | `tai-nguyen/nhan-vat/hoc-vien/` | 16 tư thế đã tách, học viên chưa đeo băng trán |
| Dùng ngay | `bo-tai-nguyen/hinh/sprites/dummy.png`, `fox.png` | Mộc nhân và cáo thử đánh |
| Dùng ngay | `tai-nguyen/hieu-ung/thuat.json`, `manifest.js` | Ghép thuật với hiệu ứng và thời lượng |
| Dùng ngay | `tai-nguyen/am-thanh/thuat.json` | Ghép tiếng theo sự kiện |
| Để dành | `tai-nguyen/bang-goc/bon-ke-dich.png`, `hai-thay.png`, `do-tap.png` | Cần tách hình và kiểm chuyển động |
| Để dành | `tai-nguyen/tram-gio-23-12/` | Tham khảo cách ráp trang bị |
| Để dành | `game/HANH-TRINH.md`, `NGOAI-TRUYEN.md` | Mở rộng nhiệm vụ sau khi chơi được |
| Bỏ qua khi dựng bản mới | `ban-thu/` | Giữ làm đối chứng, luật cũ khác hiện tại |
| Bỏ qua | `tai-nguyen/canh/san-hoc-vien.png` | Mộc nhân vẽ sẵn trong nền dễ gây nhầm |
| Bỏ qua | Ảnh chưa duyệt, hình có dấu công cụ | Chưa đạt điều kiện sử dụng chính thức |

**Hiệu ứng cần lấy** trong `tai-nguyen/hieu-ung/sheets/` gồm `ket-an.png`, `phan-than.png`, `khoi-guc.png`, `dam.png`, `va-dap.png`, `bao-lao.png`, `bao-nhay.png`.

**Tiếng cần lấy** trong `tai-nguyen/am-thanh/tieng/` gồm `ban-tay.wav`, `hien.wav`, `khoi.wav`, `go-moc.wav`, `dam.wav`, `ne.wav`, `canh-bao.wav`.

Hai bảng hình và tiếng đều khớp tên của 128 thuật trong dữ liệu Godot. Chưa cần đặt vẽ hàng loạt.

# 5. Kế hoạch tôi đề xuất

| Bước | Người thực hiện | Công việc và điều kiện đạt |
|---|---|---|
| 1 | Claude | Mở Godot trực tiếp trên màn hình. Dựng `godot/canh/san_thu.tscn` với nền, nhân vật và mộc nhân. Chủ dự án nhìn thấy cửa sổ chạy thật. |
| 2 | Claude | Nối chuột, phím với luật hiện có. Chọn mục tiêu, chạy, nhảy, giữ đánh, né, hiện máu và chakra hoạt động thật. |
| 3 | Claude | Hoàn thiện hai loại phân thân trong `godot/luat/phan_than.gd`. Cấp 1 có hai bản, cấp 7 có tám bản. |
| 4 | Claude | Bấm lần hai tung đòn chung, bấm né đúng lúc đổi chỗ. Thêm cáo, trùm, hiệu ứng và âm thanh. |
| 5 | Google AI | Đề kiểm độc lập, gồm ngắt ấn, đạn xuyên ảo ảnh, quét tám bóng, đổi chỗ nguy hiểm, mục tiêu chết giữa đòn. |
| 6 | Tôi và Claude | Tôi duyệt mã và kết quả. Claude chạy lại, sửa lỗi, đo mục tiêu 60 FPS với tám bóng, tám quái. |
| 7 | Claude | Giao bản Windows mở bằng một lần bấm, chơi lại được, giữ riêng bản ổn định. |
| 8 | Cả ba | Hoàn thiện học viện, chín bài và kỳ thi, sau đó trang bị, nhiệm vụ, bản đồ, kinh tế, thú và các chế độ. |
| 9 | Cả ba | Kiểm thử hai người thật, lưu và kết nối lại, mở rộng thế giới chung, 38 chặng, năm làng và đo tải từng mức. |

Mỗi mốc giữ phiên bản khôi phục, cập nhật báo cáo và kiểm tra kho riêng tư trước khi đồng bộ main.

**Quyết định kỹ thuật tạm thời của tôi:** giữ giá chakra 6% và 15%, hồi theo cấp hiện có. Cấp 7 Phân Thân Bóng hồi 20,5 giây, sức tăng lên 1,9 lần. Ý kiến Google rằng nâng cấp không tăng tổng sát thương chưa đúng với công thức `godot/luat/thuat.gd:22`.

Sân thử được phép chọn cấp để kiểm tra. Trong hành trình thật, Phân Thân Bóng vẫn mở ở P05.

# 6. Câu hỏi thảo luận

### Dành cho Google AI

1. Đối chiếu Naruto tập 1, 45, 61, 78 và Shippuden 55–56. Chi tiết nào có bằng chứng, chi tiết nào là giả định thiết kế?
2. Tám bóng xuất hiện cùng lúc có che người thật và dấu báo đòn không?
3. Nhịp luyện 189 giờ dự tính có gây nhàm chán hoặc mắc kẹt khi chờ trùm không?
4. Năm làng, 18 gia tộc, thú triệu hồi và sức mạnh hiếm có mất cân bằng ở đâu?
5. Chợ, nâng đồ, ngọc, tranh báu và thưởng cú cuối có nguy cơ bị lợi dụng thế nào?
6. Kiểm độc lập nhiệm vụ tổ đội, mất mạng, lưu trữ, chống gian lận và chi phí máy chủ bằng cách nào?

### Dành cho Claude Code

1. Cần làm tối thiểu những gì để mở ngay sân Godot và giao chuột cho chủ dự án?
2. Làm sao bảo đảm bấm một lần chỉ phát sinh một lệnh khi chuột đang giả lập cảm ứng?
3. Tách sáu thuật cùng nhóm `goi` thế nào để phân thân không làm mất thú triệu hồi?
4. Khi bản sao kết liễu trùm, điểm và đồ được ghi nhận cho chủ nhân thế nào?
5. Hệ thống ráp trang bị có dùng chung chuyển động giữa nam, nữ và bản sao được không?
6. Phần nào của 132 quái, 43 trùm và 128 thuật thực sự chạy, phần nào mới có dữ liệu?
7. Cách giữ bản ổn định, đồng bộ GitHub riêng tư và tránh mất kết quả giữa ba AI là gì?

# 7. Câu cần hỏi chủ dự án

**Câu 1. Khi tung đòn chung, bạn muốn nhân vật thật làm gì?**

- A. Đứng tại chỗ, các bóng tự lao vào.
- B. Lao theo tung cú cuối.
- C. Có thể chủ động lao theo bằng nút đánh.

**Tôi khuyên C**, vừa chủ động kết liễu vừa tránh bị ép lao vào nguy hiểm.

**Câu 2. Khi tám phân thân cùng xuất hiện, bạn muốn nhận biết nhân vật thật thế nào?**

- A. Có dấu nhỏ riêng trên đầu.
- B. Bản sao nhạt màu hơn.
- C. Giống hệt nhau hoàn toàn.

**Tôi khuyên A**, chỉ người điều khiển thấy dấu để dễ theo dõi khi chiến đấu.

---

**Phạm vi kiểm tra:** Đã đọc và rà soát bằng công cụ 174 tệp văn bản, mã và dữ liệu, gồm đủ 102 tệp Markdown trong kho, cùng bốn bảng ảnh và mẫu 2. Chưa đọc sâu từng tài nguyên nhị phân, nội dung hai ZIP, chưa nghe từng WAV, chưa chạy Godot hoặc xác minh GitHub trực tuyến.

Không sửa, tạo hay xóa tệp nào trong dự án.
