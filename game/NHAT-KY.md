# Nhật ký làm game

## 24/12/2026 · 0.30 · Hành trình của người giữ đèn

Đề xuất [chín bài học](COT-TRUYEN.md) dẫn vào [38 chặng](HANH-TRINH.md) và [các nhánh tự chọn](NGOAI-TRUYEN.md). Ghi nguồn bên cạnh từng gợi ý. Chưa duyệt sản xuất hay thay đổi bản chơi đơn.

## 24/12/2026 · 0.29 · Chủ dự án chọn mẫu 2

Đã chốt [phong cách sân học viện](THIET-KE.md). Câu hỏi chọn nét vẽ đã được trả lời. Đã chốt [câu 11](../tai-lieu/NHAT-KY-CAU-HOI.md) vào bài chung ngay khi thầy gọi. Các mục tạm tính trong thiết kế vẫn cần xem xét riêng. Giữ lại ghi nhận tại thời điểm trước đây bên dưới.

## 24/12/2026 · Mốc 1: thiết kế

- Đã làm: [thiết kế màn học viện](THIET-KE.md), ghi bốn lựa chọn của chủ dự án, hai ảnh màn hình mẫu.
- Chưa làm: mã game. Chờ chủ dự án duyệt thiết kế và ảnh mẫu 2.
- Cách thử: chưa có gì để chạy. Ảnh mẫu là ảnh ghép, không phải ảnh chụp game.

## Mốc 2 · Cốt truyện và luật chơi, 24/12/2026

- Thêm [cốt truyện chương học viện](COT-TRUYEN.md), sau khi hỏi ChatGPT và Gemini.
- Thêm `luat/luat.js`: làng, gia tộc, chín nhiệm vụ, tiềm năng, thi trượt và đỗ, đọc bản lưu.
- Thêm `luat/tran.js`: đi, nhảy, đánh, ném, né, ba thuật, địch và trùm.
- Kiểm thử: `node game/kiem-thu/luat.test.js` đạt. Chỉ kiểm tra luật, chưa có màn hình nên chưa chơi được và chưa thử trên trình duyệt.
- Tên làng, gia tộc và nhân vật đều là tên tạm.

Việc tiếp theo: `game/index.html` và phần vẽ, điều khiển phím và chạm, tự lưu, nút chơi lại; `CAN-HINH.md`; `README.md` cách mở; thử ở 1366×768 và điện thoại nằm ngang. Hình học viên không băng trán chưa có trên `main`; hình trong ZIP có băng trán nên không dùng cho học viên trước khi thi đỗ.

## Mốc 3 · Rà 38 chặng, 24/12/2026

- Thêm bản rà 38 chặng, trùm, quái, chiêu và nhiệm vụ NRO (đã gộp vào `HANH-TRINH.md`, gỡ ở mốc 5). Chưa sửa `HANH-TRINH.md`, chờ chủ dự án duyệt.
- `luat/luat.js` viết theo chín bài cũ, có đêm cuộn thuật cấm. `COT-TRUYEN.md` bản 0.30 đã đổi bài 7 và bỏ đêm đó. Hai bên còn lệch, sửa sau khi chủ dự án chọn.
- Thêm [danh sách hình cần vẽ](CAN-HINH.md). Chia việc theo lời chủ dự án: phiên này làm `game/`, phiên kia làm `tai-nguyen/`.
- Bổ sung bốn chỗ dễ kẹt hoặc lặp vào bản rà 38 chặng.

## Mốc 4 · Luật chơi và lần soát lại, 24–25/12/2026

Đã có bảy tệp luật trong `luat/`, chạy được cả trên trình duyệt và trong bài kiểm: `suc-manh` (nhịp 22 chặng), `lang` (5 làng, 18 gia tộc), `thuat` (128 thuật), `quai` (132 quái, 43 boss), `thu` (8 loài thú, 9 vĩ thú), `nguoi` (nhân vật và tên riêng), `hang` (hạng, kỳ thi, bỏ làng, Sharingan, hệ thứ hai, cứu người). `luat.js` và `tran.js` là bản cũ, sẽ thay khi dựng màn Học viện.

Cách kiểm: `node --test game/kiem-thu/`. Lần cuối 104 bài, đạt 104.

**Soát lại theo lời chủ dự án, những chỗ chưa hợp lý và cách sửa**

| Chỗ sai | Sửa thành |
|---|---|
| Hơn 40 số tập phim ghi theo trí nhớ bị lệch | Đối chiếu lại với bảng tóm tắt 720 tập, sửa hết. Thêm bài kiểm số tập phải có thật. |
| Quái chó nhiều đầu có hai lần ở P15 và P17 | P17 đổi thành Gấu trúc triệu hồi. |
| Vài boss không hạ được mà lại giữ báu vật | Chuyển báu vật sang boss hạ được. |
| Boss vài giờ mới ra một lần, người chơi một giờ mỗi ngày có thể đợi cả tuần | Năm khu, boss đứng đợi 45 phút. Tính thử 400 ngày: trung bình không quá ba ngày là gặp. |
| Người rất mạnh vào hạ boss của người yếu | Mạnh hơn năm lần thì đánh nhẹ đi và không lấy đồ. |
| Đông người thì ai cũng đánh dưới 3% nên không được tính nhiệm vụ | Đông thì mức góp hạ xuống. 50 người đánh đều vẫn được tính. |
| Làng Cát, Làng Mây, Làng Đá không có boss ở chuyến đi đầu | Mỗi làng một boss riêng. |
| Chưa có boss đêm | Thêm sáu boss chỉ ra từ 18 giờ tới 6 giờ, không nằm trong bước truyện bắt buộc. |
| Người anh mắt đỏ mạnh hơn hạn của cửa Sharingan thứ tư | Đưa về đúng chặng để đấu kịp hạn. |
| Tắt game tự luyện có thể đẩy sức mạnh quá hạn khi đang ngủ | Có mức dừng `hanKe`, tự luyện phải dừng trước hạn. |
| Hai người rủ nhau hạ đi hạ lại để lấy tiền thưởng | Trao thưởng xong thì tiền thưởng về không. |
| Quái phim không có | Đánh dấu `them: true`, 32 con, chưa tới ba phần mười. |

**Chưa chắc.** Bảng tóm tắt chỉ cho biết ý chính của tập, chưa xem hết phim. Mọi con số chưa chơi thử với người thật.

## Mốc 5 · Di chuyển và dọn thư mục, 25/12/2026

**Thêm**

- `luat/di-chuyen.js`: người, 14 kiểu quái và trùm đi lại, báo trước rồi mới ra đòn. 31 bài kiểm đạt.
- `kiem-thu/tran.test.js`: 32 bài kiểm viết sẵn cho phần trận đấu. Chưa có `luat/tran.js` nên đang được bỏ qua, có tệp đó thì tự chạy.
- [Đánh nhau và di chuyển](he-thong/DANH-NHAU.md): số liệu NRO đọc được, chi tiết trong phim, luật của Phong Vân.
- `kiem-thu/bang.js`: ghi bảng quái, trùm, thuật trong tài liệu thẳng từ luật. Có bài kiểm báo khi bảng cũ.
- [README.md](README.md): chỉ chỗ cho từng tài liệu.

**Gỡ vì trùng hoặc không dùng**

| Tệp | Lý do |
|---|---|
| `luat/luat.js`, `luat/tran.js`, `kiem-thu/luat.test.js` | Bản cũ ba làng tên tạm. Luật mới đã thay hết. |
| `anh-mau/man-hinh-1.png` | Mẫu chủ dự án không chọn. |
| `KIEM-TRA-38-CHANG.md` | Bản rà cũ, phần còn dùng đã nằm trong `HANH-TRINH.md`. |

Lấy lại được từ lịch sử, ví dụ `git show 6aaef4f:game/KIEM-TRA-38-CHANG.md`.

**Sửa chỗ nói ngược nhau.** Trùm luôn có mặt nay là ra bất ngờ ở bản đồ chung. Hệ chakra bốc kín nay là tự chọn. Giấy thử từ P12 đưa về P01. Thi Trung nhẫn thiếu người nay có thí sinh máy. Học viện 30 phút nay là khoảng 7 giờ. Đêm cuộn thuật cấm có lại trong chín bài. Tên làng tạm bỏ hết. P22 ghi năm kiếm khách, hai thanh còn lại ở P01 và P19.

Cách kiểm: `node --test game/kiem-thu/`. Lần cuối 168 bài: đạt 136, chờ 32, sai 0. Chưa có màn hình nên chưa thử trên trình duyệt.
