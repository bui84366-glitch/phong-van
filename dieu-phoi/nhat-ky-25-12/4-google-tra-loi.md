Dưới đây là phần kiểm định độc lập dựa trên `PHAN-THAN.md` và `QUYET-DINH.md` (không đọc mã trong `godot/luat`).

---

### 1. Năm ca dễ hỏng nhất do luật vừa đổi

*Lưu ý chung về số bị thiếu trong tài liệu:* chưa có giá trị `Thể thuật` mẫu, bảng `hệ số cấp` (cấp 1–7), lượng máu quái mẫu, tốc độ/thời gian bay của bóng khi lao đòn chung, kích thước vùng chạm, và chưa nêu rõ bóng đầu tiên xuất phát ở `0 giây` hay `0,05 giây` sau khi bấm.

1. **Mục tiêu gục giữa chuỗi khi còn cả bóng đang bay lẫn bóng chưa kịp phóng (có quái khác đứng sát cạnh)**
   - **Chuẩn bị:** Phân Thân Bóng cấp 7 (`8` bản sao, còn trong thời hạn `8 giây`, đã qua mốc `0,6 giây` sau khi gọi). Quái A đang được chọn, nằm trong tầm `700` điểm ảnh, máu đủ gục sau `2` cú đòn chung (*thiếu số: hệ số cấp, Thể thuật, máu quái mẫu*). Quái B còn sống đứng ngay sát A, trong tầm `700` điểm ảnh.
   - **Làm gì:** Bấm lại nút Phân Thân Bóng để gọi đòn chung vào A (các bóng phóng cách nhau `0,05 giây`).
   - **Kết quả đúng:** Bóng 1 và 2 trúng A làm A gục rồi tan. Ngay lúc A gục, toàn bộ `6` bóng còn lại (cả bóng đang bay giữa đường lẫn bóng còn trong hàng đợi `0,05 giây`) đều tan trong khói; không bóng nào chuyển sang đánh B, không gây sát thương nhầm và không gây choáng `0,8 giây` lên B.

2. **Người chơi đổi chọn mục tiêu sang quái B trong lúc đòn chung đang phóng dần, rồi mục tiêu A gục**
   - **Chuẩn bị:** Phân Thân Bóng cấp 5 (`6` bản sao, đã qua `0,6 giây` sau khi gọi). Quái A và quái B đều nằm trong tầm `700` điểm ảnh. Chọn A (máu đủ gục sau `2` cú; *thiếu số: hệ số cấp, Thể thuật, tốc độ bay*).
   - **Làm gì:** Bấm gọi đòn chung vào A. Sau khoảng `0,1 giây` (khi mới có `2`–`3` bóng phóng đi), đổi chọn mục tiêu sang B. Ngay sau đó các bóng đầu hạ gục A.
   - **Kết quả đúng:** Đòn chung giữ nguyên mục tiêu A đã chọn lúc bấm nút, không tách bóng phóng sau sang B. Khi A gục, các bóng còn lại tan trong khói và không chuyển sang B.

3. **Mục tiêu gục ngay trước khi bóng đầu tiên kịp chạm tới**
   - **Chuẩn bị:** Phân Thân Bóng cấp 3 (`4` bản sao, đã qua `0,6 giây`). Chọn quái A còn rất ít máu trong tầm `700` điểm ảnh; quái B đứng gần trong tầm `700` điểm ảnh (*thiếu số: tốc độ bay của bóng và mốc phóng bóng đầu tiên*).
   - **Làm gì:** Bấm gọi đòn chung vào A, rồi lập tức để một nguồn sát thương khác (đòn thường của người chơi hoặc hiệu ứng có sẵn) hạ gục A trước khi bóng 1 chạm tới.
   - **Kết quả đúng:** Toàn bộ `4` bóng tan trong khói, không chuyển sang đánh B, trạng thái đòn chung kết thúc sạch (không kẹt hay lỗi tham chiếu mục tiêu đã gục). *Chưa chắc* về việc có phát sinh hồi chiêu riêng cho đòn chung hay không vì tài liệu không ghi đòn chung tốn thêm chakra/hồi chiêu ngoài `15% chakra` và `25 giây` lúc gọi.

4. **Thứ tự chạm đích bị đảo lộn (bóng phóng sau đứng gần hạ gục mục tiêu trước, bóng phóng trước ở xa/khác bậc vẫn đang tới)**
   - **Chuẩn bị:** Bản đồ nhiều bậc, Phân Thân Bóng cấp 3 (`4` bản sao, đã qua `0,6 giây`). Quái A ở bậc cao trong tầm `700` điểm ảnh, máu đủ gục sau `2` cú (*thiếu số: hệ số cấp, Thể thuật, tốc độ lao và việc bóng đòn chung có xuyên bậc hay không*). `2` bóng đứng sát A, `2` bóng kia ở xa hơn/bậc dưới cạnh quái B.
   - **Làm gì:** Gọi đòn chung vào A sao cho `2` bóng gần (dù có thể phóng sau theo nhịp `0,05 giây`) chạm đích trước và hạ gục A khi `2` bóng ở xa vẫn đang bay/chạy tới.
   - **Kết quả đúng:** Ngay khi A gục, `2` bóng ở xa lập tức tan trong khói tại chỗ; không chạy tiếp vào vị trí xác A, không quay sang đánh thường quái B đứng cạnh, và không bị treo do chờ "bóng phóng cuối" chạm đích.

5. **Tồn tại đồng thời Phân Thân (ảo ảnh) và Phân Thân Bóng trên sân khi mục tiêu đòn chung gục sớm**
   - **Chuẩn bị:** Gọi `2` Phân Thân học viện (tồn tại `6 giây`, hồi `10 giây`, không có đòn chung) và `4` Phân Thân Bóng (tồn tại `8 giây`, hồi `25 giây`, tổng `6 ≤ 8` bản sao theo giới hạn, đã qua `0,6 giây` sau khi gọi bóng). Quái A trong tầm `700` điểm ảnh, máu đủ gục sau `1` cú (*thiếu số: hệ số cấp, Thể thuật, thời gian kết ấn*). Quái B đứng gần trong tầm `700`.
   - **Làm gì:** Bấm gọi đòn chung vào A để bóng 1 hạ gục A trước khi `3` bóng còn lại tới nơi.
   - **Kết quả đúng:** Chỉ `3` Phân Thân Bóng còn lại tan trong khói và không chuyển sang B. Hai ảo ảnh Phân Thân học viện (nếu chưa hết `6 giây`) không bị xóa nhầm theo lệnh dọn bóng đòn chung.

---

### 2. Ba chỗ trong luật dễ làm người chơi khó chịu và cách chỉnh nhỏ nhất

1. **Lệch tầm giữa đánh thường (`900` điểm ảnh) và gọi đòn chung (`700` điểm ảnh)**
   - *Khó chịu:* Theo điều 3 và điều 6 của `PHAN-THAN.md`, bóng vẫn đuổi đánh mục tiêu người chơi chọn ở khoảng `701`–`900` điểm ảnh, nhưng bấm lại nút để gọi đòn chung thì bị từ chối báo không có địch (hoặc dễ hiểu nhầm là sẽ nhảy sang con khác gần hơn trong `700`).
   - *Chỉnh nhỏ nhất:* Cho đòn chung nhận mục tiêu đang chọn trong đúng tầm `900` điểm ảnh; chỉ dùng tầm `700` điểm ảnh khi chưa chọn mục tiêu.

2. **Mất sạch cả đàn bóng và vẫn chờ đủ `25 giây` hồi chiêu khi mục tiêu gục sớm (luật vừa đổi)**
   - *Khó chịu:* Phân Thân Bóng tốn `15% chakra` và hồi `25 giây`. Khi đánh boss chung hoặc quái đông, chỉ cần mục tiêu vừa gục sớm nửa giây là mọi bóng còn lại tan vô ích, dễ tạo cảm giác phạt nặng.
   - *Chỉnh nhỏ nhất:* Giữ nguyên luật bóng còn lại tan trong khói và **không hoàn chakra** (đúng lựa chọn đã chốt ở `PHAN-THAN.md`), chỉ giảm nhẹ thời gian hồi chiêu (`25 giây`) theo tỉ lệ số bóng tan sớm mà chưa kịp chạm mục tiêu (có trần tối đa, ví dụ nửa thời gian hồi).

3. **Đổi chỗ luôn đưa người chơi tới bản sao "gần mục tiêu nhất"**
   - *Khó chịu:* Điều 7 (`PHAN-THAN.md`) chọn bản sao ngoài vùng nguy hiểm nhưng **gần mục tiêu nhất**. Vì bản sao thường vây hai bên mục tiêu (điều 3), khi người chơi bấm né để thoát đòn trong cửa sổ `0,4 giây`, nhân vật dễ bị dịch chuyển sát mặt quái/boss và trúng đòn kế tiếp ngay sau `0,35 giây` miễn thương.
   - *Chỉnh nhỏ nhất:* Đổi ưu tiên chọn bản sao khi Đổi chỗ sang bản sao ngoài vùng nguy hiểm và **xa mục tiêu/nguồn đòn nhất** (hoặc ưu tiên bản sao về phía người chơi đang bấm hướng).

---

### 3. Chỗ hai tài liệu nói khác nhau

- **Trong riêng phần nói về phân thân:** không thấy chỗ nào hai tài liệu mâu thuẫn trực tiếp về các quyết định đã chốt (`PHAN-THAN.md` khớp `QUYET-DINH.md`). Tuy nhiên có **1 điểm chưa khớp rõ (chưa chắc là mâu thuẫn hay thiếu tách ý)**:
  - `QUYET-DINH.md` (và `PHAN-THAN.md`, `dòng 30`) ghi chung *"Bản sao trúng đòn là tan khói"* / *"Trúng đòn là tan"*.
  - Trong khi `PHAN-THAN.md` ghi riêng cho Phân Thân (học viện) là *"Ảo ảnh. Đòn đi xuyên qua, chân không có bóng."* — chưa rõ khi đòn đi xuyên qua thì ảo ảnh có tan khói hay không.
- **Ngoài phần phân thân (mục phân vai AI ở hai tệp):** có 1 chỗ nói khác nhau rõ ràng:
  - `PHAN-THAN.md` ghi **`Codex`** là bên *"Điều phối và kiểm duyệt: duyệt kế hoạch, soát mã từng phần, quyết định đạt hay chưa"*.
  - `QUYET-DINH.md` ghi **`ChatGPT chỉ huy`** (*"ChatGPT dùng Astra 6.3 mức cao"*), không nhắc Codex.
