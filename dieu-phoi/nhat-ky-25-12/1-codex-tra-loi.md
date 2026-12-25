## 1. CHƯA DUYỆT

Kế hoạch chia phần hợp lý nhưng luật phân thân còn xung đột với cách nhận lệnh, chọn mục tiêu, tính va chạm và xử lý né trong bộ luật hiện tại.

## 2. Những chỗ cần sửa trong mục 2

Các thông số bổ sung dưới đây là đề xuất để thử nghiệm.

- **Hồi thuật:** `thuat.js:172` giảm 3% mỗi cấp. Giữ công thức này, cấp 7 hồi 8,2 giây và 20,5 giây.
- **Bấm lần hai:** `tran.js:202` chặn khi đang hồi. Xử lý đòn chung trước kiểm tra hồi, miễn phí chakra, không đặt lại hồi.
- **Kết ấn:** Giữ thời gian hiện tại, 0,29 giây cho Phân Thân và 0,16 giây cho Phân Thân Bóng.
- **Khói:** Đánh số từ 1 đến 8, làm tròn thời gian lên bước 1/60 giây. Bản đầu hoạt động ở bước 12, bản cuối bước 29.
- **Xuất hiện:** Thiếu luật khi đang trên không hoặc bậc quá hẹp. Đề nghị chỉ gọi khi có điểm tựa, cách nhau 40 px, thiếu chỗ thì xếp phía còn trống.
- **Di chuyển:** `di-chuyen.js:42–55` yêu cầu chakra khi leo và chạy nước. Cho bản sao dùng kỹ năng đã học với chi phí 0, giữ tốc độ chạy 300 và leo 380 px/giây.
- **Bao vây:** Tầm đánh 110 px không đủ cho 4 bản mỗi bên cách nhau 40 px. Cho bản sao đánh trong 160 px, ném phi tiêu trong 465 px.
- **Chọn địch:** Đo từ người chơi, loại quái chết, ẩn và chui đất. Sau 2 giây không tiến gần được thì tìm đường khác hoặc quay về.
- **Ảo ảnh:** Điều 4 chưa phân biệt hai thuật. Đề nghị ảo ảnh nhận 0 sát thương, không chặn đạn và cú lao, tồn tại đủ 6 giây.
- **Đòn diện rộng:** `tran.js:383,404,458` hiện chỉ xử lý một mục tiêu hoặc người chơi. Quét toàn bộ mục tiêu hợp lệ, mỗi đối tượng chịu tối đa 1 lần mỗi cú.
- **Quái nhìn nhầm:** Chỉ chọn lại khi đang giao chiến. Với 8 bản và 1 người hiện hình, mỗi đối tượng có xác suất 1/9.
- **Đòn chung:** Chia theo số gọi ban đầu, cách nhau 3 bước, bỏ qua khiên. Choáng thường 0,8 giây, trùm 0,2 giây rồi kháng thêm 6 giây.
- **Đổi chỗ:** Dự báo va chạm trong 24 bước, miễn thương 21 bước, hồi né 54 bước. Không có bóng an toàn thì né thường 0,26 giây. Không kích hoạt đồng thời Thế Thân.
- **Giới hạn:** Chỉ tính hai thuật này vào giới hạn 8, tránh xóa thú triệu hồi và các thuật gia tộc cùng kiểu `goi`.

## 3. Danh sách nghiệm thu

**Phần 1 — Luật nền**

- Phát lại 3.600 bước JS, sai lệch vị trí tối đa 0,01 px, máu và sự kiện khớp 100%.
- Kiểm đủ 126 thuật còn lại, không thay đổi hành vi.
- Cùng hạt giống và đầu vào, chạy 10 lần cho cùng kết quả.

**Phần 2 — Bản sao**

- Cấp 1 gọi 2 bản, cấp 7 gọi 8 bản.
- Với 100 chakra tối đa, hai thuật lần lượt tiêu hao 6 và 15.
- Ngắt kết ấn tạo 0 bản, mất 0 chakra, hồi 90 bước.
- Một cú quét trúng 8 bóng và người chơi khiến 8 bóng tan, người chịu 1 lần sát thương.
- Một viên đạn xuyên 2 ảo ảnh rồi trúng người.
- Người chơi gục, số bản còn lại bằng 0 ngay trong bước đó.

**Phần 3 — Đòn chung và đổi chỗ**

- Bấm lại bước 35 bị từ chối, bước 36 được phép.
- Thể thuật 120, cấp 1, còn 1/2 bóng, đòn chung gây 300 sát thương lên quái thường.
- Địch cách 701 px, đòn chung không kích hoạt và không mất bóng.
- Nguy hiểm sau 24 bước được đổi chỗ, sau 25 bước chỉ né thường.

## 4. Ba rủi ro lớn nhất khi chuyển sang Godot

1. **Sai thời gian và thứ tự xử lý.** Cố định 60 bước/giây, giữ thứ tự người → bản sao → quái → đạn → vùng độc.
2. **Sai kết quả ngẫu nhiên và làm tròn.** Chuyển đúng bộ sinh số 32 bit của JS, đối chiếu từng bước bằng băng ghi.
3. **Thay đổi va chạm và hiệu năng.** Tách mô phỏng khỏi hình ảnh, kiểm 8 bản sao cùng 8 quái trong 60 giây, mục tiêu 60 FPS.

Đây là kết quả đối chiếu mã và tài liệu. Chưa chạy Godot, chưa sửa tệp nào.
