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

- Thêm [bản rà 38 chặng, trùm, quái, chiêu và nhiệm vụ NRO](KIEM-TRA-38-CHANG.md). Chưa sửa `HANH-TRINH.md`, chờ chủ dự án duyệt.
- `luat/luat.js` viết theo chín bài cũ, có đêm cuộn thuật cấm. `COT-TRUYEN.md` bản 0.30 đã đổi bài 7 và bỏ đêm đó. Hai bên còn lệch, sửa sau khi chủ dự án chọn.
- Thêm [danh sách hình cần vẽ](CAN-HINH.md). Chia việc theo lời chủ dự án: phiên này làm `game/`, phiên kia làm `tai-nguyen/`.
- Bổ sung bốn chỗ dễ kẹt hoặc lặp vào bản rà 38 chặng.
