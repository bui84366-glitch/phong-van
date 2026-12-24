# Phong Vân · Thư viện hiệu ứng thử 02

Ngày tạo 24/12/2026. Đồ họa chuyển động được dựng bằng mã riêng trong render.cjs. Sáu tệp wav do Sound tạo riêng cho bản mẫu, không có nhạc hoặc tiếng phim. Giữ mã nguồn và tệp xuất bên cạnh nhau. Các mốc thời gian ngoài thông số mã cũ là đề xuất để thử hình, chưa phải luật chiến đấu.

## Định dạng

- manifest.json ghi đường dẫn, nhãn, thời lượng mỗi lượt tính bằng mili giây, cờ lặp và điểm neo theo pixel từ góc trái trên. 22 bảng PNG RGBA 512 × 384, mỗi bảng 4 cột × 3 hàng. Mỗi khung 128 × 128. Đọc từ trái sang phải rồi xuống hàng. frames chứa bản rời đánh số 00–11. Chỉ cần nạp một trong hai dạng.
- Với thời gian t trong một lượt dài D, chọn chỉ số nhỏ hơn giữa 11 và phần nguyên của 12t/D. Trừ điểm neo đã nhân tỉ lệ khỏi tọa độ muốn vẽ. Khi quay trái thì lật quanh điểm neo. Dùng hòa trộn alpha thông thường. Hủy đòn thì xóa hiệu ứng và ngắt âm. Chỉ lặp đường bay hoặc nạp khi trạng thái còn hiệu lực.
- Hiển thị hiệu ứng bám người sau hoặc trước nhân vật theo tay và chân. Tia sét neo gần mặt đất. Dấu hit và burst chỉ phát khi nhận sự kiện tương ứng. Không dùng diện tích pixel phát sáng để tính sát thương. Tổng kích thước giải nén của 22 bảng RGBA8 là 16,5 MiB, chưa tính bản sao, bộ đệm hay mipmap.
- Tệp WAV PCM 16 bit, 48 kHz, stereo. Mỗi tệp phát một lần theo sự kiện cùng tên. star.wav là âm cho lượt ném đôi. Tách âm và hình khi cần tắt tiếng.
- Có thể kiểm tra lại bằng Node.js với pngjs 7.0.0 qua lệnh node verify.cjs. Để tái xuất dùng node render.cjs với @napi-rs/canvas 0.1.100 trong bản sao có thư mục sheets và frames.

## Phân biệt theo bối cảnh

| Tình huống | Tên tệp và cách dùng |
|---|---|
| Học viện | charge cho tụ chakra, clone cho ảo ảnh, transform cho khói đổi hình và substitute cho gỗ thế thân. kunai và star để luyện ném. Hình biến thành gì và chỗ dịch chuyển do cảnh quyết định. |
| Rèn luyện về sau | paper-flame cháy, paper-wind tách, paper-storm nhăn, paper-dust vụn, paper-aqua ướt. Mỗi tệp là một kết quả. Theo quyết định mới trong game, người chơi tự chọn hệ đầu khi thử giấy. Bài giấy không phát băng trán ở học viện. |
| Sáu ô đầu bản chơi đơn | slash, star, fire, bolt, dash, heal lần lượt có WAV. Hai phi tiêu cách 130 ms. Mẫu chuyển động lấy mốc chém 200 ms, sét 410 ms, lướt 320 ms từ game.js. Khoảng cách bay lấy theo trạng thái đạn, không theo số khung. |
| Năm ô sau bản chơi đơn | wind, water, earth, shadow, substitute. shadow là lớp sáng có thể dùng cho bản sao chiến đấu của bản cũ, tách với clone của học viên. Bản thân các hiệu ứng không sinh nhân vật. |
| Phản hồi | hit báo trúng, burst báo nổ hỏa cầu. Hạt sáng chỉ mang tính minh họa. |

Nguồn tham chiếu gồm [luật hiện hành](../../tai-lieu/YEU-CAU.md), [Q01 và Q04](../../tai-lieu/LUONG-CHOI.md), [dữ liệu](../../ban-thu/data.js), [thao tác](../../ban-thu/game.js) và [đường bay](../../ban-thu/tick.js). Chưa thử trong trận có nhiều người, chưa kiểm loa điện thoại hoặc xác nhận quyền phát hành chung.

**Rà ngày 25/12/2026.** Đã sửa [sân xem](../index.html) để hai phi tiêu có thời gian bay và dấu va chạm riêng. Lửa nổ dùng 480 ms, trúng thường dùng 200 ms. Thời lượng chỉ để duyệt hình. [Thư viện mới](../../tai-nguyen/hieu-ung/README.md) có dấu theo luật di chuyển hiện hành. Nhịp né là 260 ms, khác lướt của bản thử cũ.
