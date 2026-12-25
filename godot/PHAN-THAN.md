# Kỹ năng phân thân · luật, kế hoạch, kết quả

Bên phải hai mộc nhân có hai bậc gỗ. Chạy sang phải và giữ Space để lên từng bậc. Bấm xuống để trở về nền. Có thể thử gọi tám bóng sát mép bậc.

## Chơi trên máy Văn Anh · 25/12/2026

Mở [Mo-Godot.cmd](Mo-Godot.cmd) để vào cảnh [sân tập](canh/san_thu.tscn) trong Godot, nhấn F5 để chơi. [Choi.cmd](Choi.cmd) vào thẳng trận. Hai tệp ưu tiên GODOT_EXE nếu đã đặt, sau đó tìm Godot 4.8 của máy và bản dự phòng 4.7.2. Có thể nhập [project.godot](project.godot) từ trình quản lý dự án. Giữ thư mục chơi tách khỏi thư mục phát triển.

- A/D di chuyển, giữ Space nhảy cao, S đứng yên nạp chakra, J đánh, H ăn cơm nắm. Bấm vào địch hoặc Tab để chọn. Chọn mộc nhân có thanh máu, ba hình nhỏ phía sau là phông nền.
- 1 gọi ảo ảnh. 2 gọi bóng. Bấm lại 2 để hợp kích khi có địch trong tầm 700. Bấm J trong một giây tiếp theo để lao theo. Nếu đích gục thì bóng đang lao còn lại tan, kể cả khi đã chọn địch khác. Ảo ảnh đứng riêng không bị xóa.
- K né. Nếu sắp trúng trong 0,4 giây và có bóng an toàn thì đổi chỗ. Dấu nhỏ theo người thật. C tăng cấp và đặt lại sân, R chơi lại. Có thể tắt chờ hồi để thử nhanh. Không có tiến độ online.
- Luật mục 2 vẫn là căn cứ. Giữ thời gian hồi, tầm hợp kích 700, chọn bóng an toàn gần mục tiêu và ảo ảnh tan khi bị đạn xuyên. Các đề nghị đổi số chưa được duyệt.

Xem [cách mở của Godot](https://docs.godotengine.org/en/stable/tutorials/editor/command_line_tutorial.html) và [xử lý đóng cửa sổ](https://docs.godotengine.org/en/stable/tutorials/inputs/handling_quit_requests.html).

Bản chơi thử đầu tiên bằng Godot 4.7.2. Tệp này là nguồn chính của luật phân thân. Phần phân thân trong [tran.js](../game/luat/tran.js) là bản cũ, chỉ giữ để tra.

## 1. Chủ dự án đã chốt ngày 25/12/2026

[PT-01 và PT-02](../tai-lieu/NHAT-KY-CAU-HOI.md) · Khi bóng cùng đánh, người thật tự do di chuyển, bấm Đánh để lao theo. Chỉ người điều khiển thấy dấu nhỏ trên đầu mình. Bóng chiến đấu vẫn giống người thật.

| Câu hỏi | Lựa chọn |
|---|---|
| Phân Thân Bóng đánh thế nào | Bản sao tự lao vào mục tiêu người chơi chọn. Bấm nút lần nữa thì cả bọn cùng lao vào một đòn lớn rồi tan khói. |
| Bao nhiêu bản sao | Tăng theo cấp: cấp 1 ra 2 bản, mỗi cấp thêm 1, cấp 7 ra 8 bản. |
| Mánh thêm | Đổi chỗ: sắp trúng đòn thì bấm né, đổi chỗ với một bản sao, nó chịu đòn thay. Không làm ném lên cao, giả đồ vật, hoàn chakra. |
| Theo phim, đã báo trước | Bản sao trúng một đòn là tan. Quái không phân biệt ai thật ai giả. |

## 2. Luật

Hai thuật, dùng chung cách di chuyển. Mọi con số nằm một chỗ ở đầu tệp `luat/phan_than.gd`.

| | Phân Thân (học viện) | Phân Thân Bóng (chặng P05) |
|---|---|---|
| Giá, hồi, ấn | 6% chakra, 10 giây, Mùi Tỵ Dần | 15% chakra, 25 giây, Chữ thập |
| Số bản | cấp + 1 | cấp + 1 |
| Tồn tại | 6 giây | 8 giây |
| Thân thể | Ảo ảnh. Đòn đi xuyên qua, chân không có bóng. | Thật. Chặn được đạn và cú lao. |
| Sát thương | Không. Chỉ ra đòn giả để nhử. | Mỗi cú = Thể thuật × hệ số cấp × 2/3 ÷ số bản sao gọi ra. Nhịp 0,9 giây. |
| Đòn chung | Không | Cả bọn = Thể thuật × hệ số cấp × 5, chia đều. Bản nào đã tan thì mất phần đó. |
| Đổi chỗ | Không | Có |

1. **Gọi.** Kết ấn xong mới ra. Trúng đòn lúc kết ấn thì hỏng, chờ 1,5 giây, không mất chakra. Bản sao hiện xen kẽ hai bên người, không ra ngoài bậc đang đứng. Bản thứ i cần 0,15 + 0,04 × i giây trong khói mới bắt đầu hành động, lúc đó chưa bị đánh.
2. **Đi lại.** Dùng đúng luật di chuyển của người chơi: có trọng lực, nhảy bậc, chạy lên cây và vách nếu người chơi đã học. Không tốn chakra của người chơi.
3. **Chọn địch.** Theo mục tiêu người chơi chọn, trong 900 điểm ảnh. Không có thì con gần người chơi nhất trong 700. Không còn ai thì chạy về đứng quanh người chơi. Vây hai bên mục tiêu, không chồng lên nhau. Quái bay thì ném phi tiêu.
4. **Trúng đòn là tan.** Tính cả vụ nổ, vũng độc, đạn, cú giáng. Đòn quét trúng mọi người đứng trong vùng, kể cả người chơi.
5. **Nhìn nhầm.** Lúc bản sao hiện ra, quái đang đuổi trong 480 (trùm 620) chọn lại mục tiêu ngẫu nhiên giữa người thật và bản sao. Sau mỗi đòn, hoặc khi mục tiêu tan, lại chọn lại. Quái đang đi dạo không bị kéo tới.
6. **Đòn chung.** Bấm lại nút khi còn bản sao, sau lúc gọi ít nhất 0,6 giây để tránh bấm đúp nhầm. Cần có địch trong 700, không thì báo và không mất gì. Từng bản bay vào cách nhau 0,05 giây, trúng rồi tan. Cú cuối làm địch choáng 0,8 giây, trùm theo luật kháng choáng. Khiên không đỡ được vì đòn tới từ mọi phía.
7. **Đổi chỗ.** Bấm né khi một đòn sẽ trúng mình trong 0,4 giây tới và còn bản sao. Chọn bản sao đứng ngoài vùng nguy hiểm, gần mục tiêu nhất. Kẻ đang nhắm mình chuyển sang nhắm bản sao thế chỗ. Tính chung thời gian chờ của né. Được 0,35 giây không trúng đòn. Không có nguy hiểm thì né như thường.
8. **Giới hạn.** Một người tối đa 8 bản sao. Gọi thêm thì bản cũ tan trước, ảo ảnh tan trước bóng. Người chơi gục thì tất cả tan.

Con số 8 giây, 0,9 giây, 2/3, 5, 0,4 giây là đề xuất để chơi thử, chưa phải lựa chọn của chủ dự án.

## 3. Ba AI làm gì

| AI | Việc | Được sửa |
|---|---|---|
| Codex | Điều phối, kiểm duyệt mã, ghép bản đã kiểm, lưu và bàn giao | Bộ nhớ, báo cáo và tài liệu. Chỉ đọc mã triển khai. |
| Claude Code | Triển khai: viết bài kiểm trước, viết mã, chạy, sửa | `godot/`, `dieu-phoi/`, tài liệu |
| Google AI | Nghiên cứu, phản biện, ra đề kiểm độc lập từ mục 2 mà không xem mã | Không sửa mã. Chỉ đọc. |

Xem [phân công](../dieu-phoi/README.md). Chỉ một bên ghi mỗi tệp. Giữ nguyên thư mục đang dở ở nhánh tạm `lam/phan-than`. Dùng bản sao riêng để kiểm, chỉ đẩy `main`.

## 4. Các phần

**Thứ tự điều chỉnh ngày 25/12** · Giữ các số dưới làm mã tra cứu. Sau phần 1, mở cảnh phần 4 trước để xác nhận có thể chạy từ bản sạch. Viết kiểm phần 2 và 3 trên khung cũ, ghép luật, hoàn thành điều khiển và hiển thị trong phần 4, rồi kiểm chéo 5 và giao 6.

Chung cho mọi phần. Công cụ: Godot 4.7.2, Node, Git worktree, PowerShell. Khôi phục: mỗi phần một commit, hỏng thì quay về commit trước, bản chơi thử ổn định nằm ở thư mục khác.

| Phần | Mục tiêu và việc | Tệp | Kết quả mong đợi | Nghiệm thu và cách kiểm |
|---|---|---|---|---|
| 1. Luật nền | Chuyển sức mạnh, di chuyển, thuật, quái, trận từ JS sang GDScript, chưa có phân thân | `godot/luat/`, `godot/du-lieu/`, `godot/thu/` | Trận chạy trong Godot không cần hình | Băng ghi từ JS phát lại trong Godot khớp vị trí, máu, sự kiện ở mọi mốc |
| 2. Bản sao | Mục 2 điều 1 đến 5 và 8 | `godot/luat/phan_than.gd` | Hai thuật chạy đúng | Mỗi điều có bài kiểm viết trước, thấy trượt rồi mới viết mã |
| 3. Đòn chung, đổi chỗ | Mục 2 điều 6 và 7 | như trên | Bấm lần hai và bấm né đúng luật | như trên |
| 4. Sân thử | Bản đồ nhiều bậc, quái, trùm, hình, tiếng, nút bấm, chọn cấp, bảng việc cần thử | `godot/canh/`, `godot/hinh/`, `godot/tieng/` | Chủ dự án mở lên chơi được bằng bàn phím và chuột | Tự chơi trên màn hình thật, chụp lại, 60 hình một giây với 8 bản sao và 8 quái |
| 5. Kiểm chéo | Codex soát mã, Google AI ra đề kiểm, chạy, sửa | `godot/` | Không còn lỗi nặng | Mỗi lỗi có bài kiểm tái hiện. Tối đa ba vòng sửa cho một lỗi. |
| 6. Giao | Bản chơi thử ổn định, cập nhật bộ nhớ dự án | `quan-ly/`, `game/QUYET-DINH.md` | Mở bằng một lần bấm | Chạy lại từ bản sao sạch |

## 5. Kết quả

Phần 1 ở a7b8b46, kiểm lại trên 09e6cdf đạt 3 bài Godot và 175 bài JS. Bản đó chưa có cảnh và chưa có phân thân hoạt động. Xem [báo cáo](../quan-ly/TEST_REPORT.md) cho các lần kiểm sau.
