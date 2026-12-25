# Âm thanh Phong Vân

## Âm thanh · 0.42.2 · 25/12/2026

[Mở hướng dẫn sân kiểm âm](../../godot/AM-THANH.md). Nhấn F nghe mẫu của thuật đã chọn, P nghe tín hiệu cốt truyện.

## Sân tập · 0.41.5 · 25/12/2026

[Nghe và ghép bảy hiệu ứng phân thân cùng nền sân tập](san-tap/). Bộ này dùng riêng cho sân Godot, chưa nối vào phòng nghe 128 thuật.

[Xem thử 12 thuật trong 28,8 giây](minh-hoa.mp4) · [Hình và tiếng cho 38 chặng](38-CHANG.md) · [Căn cứ từ phim và NRO](NGUON.md) · [Nghe nhạc](nhac/) · [Hiệu ứng](tieng/)

**Tài nguyên rời để thử.** Giữ quyết định [không dùng giọng nói](../../game/QUYET-DINH.md). Đã nối với sân kiểm âm Godot. Bản web cũ vẫn dùng âm thanh riêng. Không phát cả hai bộ cho cùng sự kiện.

## Video xem nhanh

[Video](minh-hoa.mp4) dựng từ chính bảng hình, WAV và dữ liệu của phòng nghe, không cần cài phần mềm làm game. Bốn đoạn dùng lần lượt Sân nắng (0 giây), Vượt đèo (7,2), Trận bão (14,4), Sau mưa (21,6). Chữ bên trái đánh dấu tiếng đang phát. Hình đứng trước và sau mỗi lần chạy để dễ xem. Thứ tự nhằm so sánh tài nguyên, không phải cảnh chơi hoặc thứ tự học thuật.

Để dựng lại dùng Node 24, `@napi-rs/canvas` 0.1.100, phông Noto Sans và FFmpeg 7 có libx264 và AAC. Chạy `node tai-nguyen/am-thanh/minh-hoa.cjs` trong bản đầy đủ. So kết quả ở `build/phong-nghe` trước khi thay MP4. WAV ghép chỉ dùng để nghe thử. Giữ các tệp nguồn riêng khi nối game.

## Thử hình và tiếng cùng nhau

1. Giải nén toàn bộ. Mở [index.html](index.html) trong thư mục này. Bấm **Xem và nghe**. Trang trên GitHub chỉ hiện mã nguồn.
2. Gõ `phi tieu` để so trúng với hụt. Thử ngắt ấn ở Ngàn Chim. Chọn nhạc, chỉnh hai thanh âm lượng riêng. Bấm **Dừng tất cả** để tắt cả nhạc. Trang không tự phát tiếng.
3. Nếu trình duyệt chặn mở tệp trực tiếp, từ thư mục gốc đã giải nén chạy `python -m http.server 4173 --bind 127.0.0.1` rồi mở [phòng nghe trên máy](http://127.0.0.1:4173/tai-nguyen/am-thanh/). Dừng bằng Ctrl+C. Không cần Internet.

Trình xem tách từng bước cho dễ so. Ngắt ấn minh họa bằng dấu ấn vỡ và tiếng báo thiếu điều kiện. Truyền Chakra và Hóa Nước có bước kết thúc riêng nhưng không phải đòn đánh, nên chỉ thử kích hoạt. Bật giảm chuyển động trên máy để xem một hình đại diện mỗi bước. Độ trễ giữa các bước chỉ phục vụ nghe thử.

Người bảo trì chạy `node tai-nguyen/am-thanh/danh-muc.cjs` ở gốc kho để so hai bảng thuật với luật, các ảnh, định dạng WAV và dữ liệu của trang. Sau khi sửa nguồn, thêm `--xuat` để lập lại `nghe.js`, kiểm lần nữa.

## Học viện và cận chiến · 0.39

| Tình huống | Nghe và cách đặt |
|---|---|
| Tự tập | [Bước đất](tieng/buoc-chan.wav), [sàn gỗ](tieng/go-chan.wav) chọn theo vật liệu tại chân. Chỉ phát lúc chạm đất. [Tiếp đất](tieng/tiep-dat.wav) thay tiếng bước đầu tiên sau cú nhảy. |
| Đấm, đá | Đánh vào mộc nhân dùng [gõ gỗ](tieng/go-moc.wav). Đối thủ có đệm dùng [đấm](tieng/dam.wav) hoặc [đá](tieng/da.wav). [Va đập](tieng/va-dap.wav) cho tiếp xúc nhẹ khác. Chỉ chọn một tiếng chạm. |
| Di chuyển, ném | [Lướt gió](tieng/luot-gio.wav) khi vung tay, [né](tieng/ne.wav) khi đổi hướng, [vật ném](tieng/vat-nem.wav) lúc rời tay. [Kim loại](tieng/kim-loai.wav) dùng khi vũ khí thực sự chạm nhau. Trượt chỉ có tiếng bay. |
| Học thuật | [Kết ấn](tieng/ket-an.wav) dùng khi hoàn tất thao tác. [Mở giấy](tieng/mo-giay.wav) trước lúc đọc kết quả. [Chọn](tieng/chon.wav) cho thao tác bấm được chấp nhận, không dùng cho giữ nút hoặc lặp theo khung hình. |

**Nguồn và xử lý** · Tạo riêng bằng Sound trong phiên làm việc, lưu ngày 25/12/2026 giờ Việt Nam. Cắt khoảng lặng, làm mềm hai đầu, cân mức và xuất WAV PCM 16 bit, 48 kHz, một kênh cho hiệu ứng. Bản gốc và dữ liệu tiếp tục tạo âm thanh giữ riêng ngoài kho công khai. [Mã SHA-256](../../kiem-thu/danh-muc.sha256) bao gồm từng tệp xuất. [Sáu tiếng cũ](../../bo-tai-nguyen/hieu-ung/wav/) để đối chiếu. Không trích bản thu của phim hoặc NRO. Kiểm lại phạm vi quyền sử dụng trước phát hành thương mại.

## Năm hệ và dấu hiệu trong trận · 0.39.1

| Nghe | Dùng khi |
|---|---|
| [Hỏa](tieng/hoa.wav) · [Thủy](tieng/thuy.wav) · [Phong](tieng/phong.wav) · [Lôi](tieng/loi.wav) · [Thổ](tieng/tho.wav) | Lửa lép bép, nước văng, gió xoáy, tia điện giòn, đá vỡ. Dùng ở sự kiện của thuật, không phát cả năm tiếng cùng lúc. |
| [Chắp tay](tieng/ban-tay.wav) · [Ảo ảnh](tieng/hien.wav) · [Bụp khói](tieng/khoi.wav) | Bàn tay khép là động tác. Ảo ảnh tách nhẹ, không phát va đập. Thế thân cho khói hiện ở chỗ cũ. |
| [Hồi](tieng/hoi.wav) · [Ảo thuật](tieng/ao.wav) · [Khiên](tieng/chan.wav) | Hồi phục sáng, ảo thuật hút nhanh, khiên có cạnh kim loại. Hồi chỉ xác nhận khi có hiệu lực. |
| [Dây](tieng/day.wav) · [Khóa](tieng/khoa.wav) · [Độc](tieng/doc.wav) | Dây siết, khóa đóng, bọt tan. Chọn đúng sự kiện. Không phát lại theo mỗi lần trừ máu. |
| [Chuông](tieng/chuong.wav) · [Cảnh báo](tieng/canh-bao.wav) | Một tiếng lan nhẹ khi hoàn tất. Một cụm gõ gấp báo nguy, kèm dấu chỉ vùng cần tránh. Không dùng chung với tiếng bấm nút. |

## Nhạc không lời · 0.39.2

Bốn bản riêng do Sound tạo cho dự án. Bản xuất WAV stereo 48 kHz, 16 bit. Cột mức là âm lượng trung bình đo theo EBU R128. Số âm càng gần 0 thì nghe càng lớn. Khi thử trong trận, bắt đầu với nhạc giảm thêm 5 dB. Để dấu báo và tiếng chạm nổi lên rồi điều chỉnh theo loa thật.

| Bản | Lúc dùng đề xuất | Phát | Độ dài | Mức |
|---|---|---|---:|---:|
| [Sân nắng](nhac/san-nang.wav) | Học viện, trở về làng. Tiếng sáo xen khoảng nghỉ để nghe bước chân, chuông và thông báo. | Lặp cả tệp | 21,818 giây | −23,5 LUFS |
| [Vượt đèo](nhac/vuot-deo.wav) | Luyện ngoài làng, chạy bản đồ và đụng độ nhỏ. Nhịp gõ ngắn giữ bước đều. | Lặp cả tệp | 28 giây | −23,9 LUFS |
| [Trận bão](nhac/tran-bao.wav) | Giao chiến với trùm. Trống trầm và dây ngắt ngắn tạo sức ép. Vào một lần khi bắt đầu trận, không khởi động lại theo mỗi đòn. | Lặp cả tệp | 25,455 giây | −24,0 LUFS |
| [Sau mưa](nhac/sau-mua.wav) | Sau trận cuối P34, chờ tiếng đòn cuối tan rồi mới để sáo và dây vào, nhường khoảng lặng lúc làm hòa. | Một lần | 28 giây | −25,2 LUFS |

Ba vòng lặp đã cắt theo chu kỳ đo trên chính bản tạo và trộn chéo đoạn đuôi với đầu. Dùng tệp gốc ở đây để gắn vòng lặp, không dùng bản nghe MP3 có thể bị đệm. Thử chuyển cảnh bằng cách hạ dần bản cũ rồi nâng bản mới trong khoảng 0,6–1 giây. Đổi mục tiêu thường trong cùng cảnh vẫn giữ vị trí nhạc. Nếu người chơi tắt nhạc, không bật lại khi vào bản đồ khác. Đây là đoạn nhạc mẫu để thử phối, chưa xác nhận nghe lặp lâu có gây mệt.

## Chiêu mạnh, chuyển động và thử giấy · 0.39.3

- **Khu vực rộng** dùng [lửa bùng](tieng/lua-lon.wav), [sóng](tieng/song.wav), [gió lớn](tieng/gio-lon.wav), [sét](tieng/set.wav) hoặc [đá lăn](tieng/da-lan.wav). Một lần cho cả vùng, không cộng âm lượng theo số người trúng.
- **Dấu hiệu** dùng [tụ sức](tieng/suc.wav) trước xả, [nổ](tieng/no.wav) khi bùa kích hoạt và [phá ấn](tieng/pha-an.wav) khi giải. Âm nổ kết hợp tiếng trầm, tiếng sét và mảnh đá. Lửa lớn có phần bùng và tiếng tàn nhỏ dần.
- **Bài giấy** sau khi mở giấy và xác nhận lựa chọn, chỉ phát một trong [cháy](tieng/giay-chay.wav), [cắt đôi](tieng/giay-cat.wav), [nhăn](tieng/giay-nhan.wav), [vụn](tieng/giay-vun.wav), [ướt](tieng/giay-uot.wav). Luôn đi kèm hình và chữ. Theo [quyết định mới](../../game/QUYET-DINH.md), người chơi chọn hệ đầu, không dùng quy tắc bốc ngẫu nhiên cũ.
- **Địa hình** thêm [bước đá](tieng/buoc-da.wav), [bước nước](tieng/nuoc-chan.wav) và [lá](tieng/la.wav). Chạy mặt nước lấy nhịp chân, không phát một tiếng cho mỗi vòng gợn.

## Vật liệu, gia tộc và giao diện · 0.39.4

| Nhóm | Cách chọn mẫu |
|---|---|
| Nhận diện chiêu | [Lưỡi kiếm](tieng/kiem.wav) khi vung, [xoáy](tieng/xoay.wav) khi áp sát, [chớp](tieng/chop.wav) khi điện tích bật ra. |
| Vật liệu | [Côn trùng](tieng/bo.wav), [cát](tieng/cat.wav), [băng](tieng/bang.wav), [xích](tieng/xich.wav) giúp nghe khác nhau dù dùng chung hình trói hoặc khiên. |
| Vận động | [Nhảy](tieng/nhay.wav) lúc rời mặt đất, [gục](tieng/ha.wav) khi trạng thái chuyển sang gục, không lặp khi chờ được cứu. |
| Giao diện | [Mở](tieng/ui-mo.wav), [đóng](tieng/ui-dong.wav), [thiếu điều kiện](tieng/thieu.wav). Phản hồi duy nhất cho một lần bấm. |
| Tiến độ | [Nhận đồ](tieng/nhan.wav) một lần cho cả lượt nhặt, [tăng cấp](tieng/len.wav) sau khi kết quả được xác nhận. Âm báo chỉ giúp nhận ra sự kiện, số lượng nằm ở giao diện. |

## Ghép tiếng cho 128 thuật · 0.39.5

[Bảng tiếng](thuat.json) cùng mã với [bảng hình](../hieu-ung/thuat.json) và [luật](../../game/luat/thuat.js). Cách đọc dưới đây là đề nghị cho lúc tích hợp. Không tính 128 dòng là 128 bản thu riêng.

- `chuanBi` dùng khi thấy động tác kết ấn. Nếu bị ngắt, dừng ở đây. Không phát tiếng ra chiêu. Khi hoạt ảnh rút ngắn sau học, không thêm lượt chờ để phát hết tiếng.
- `chinh` phát theo `kichHoat`. Với `ra-don` chờ nhân vật thực sự ra đòn. Với `hieu-luc` đợi trạng thái được xác nhận. Với `buoc` chỉ phát ở bước chân đúng vật liệu. Chuỗi ký tự là tên tệp trong thư mục tieng, thêm đuôi .wav.
- `cham` chỉ dùng khi nhận sự kiện đúng đích. 80 thuật có tiếng chạm rời. 48 thuật còn lại để trống. Không đếm thời gian bay để giả trúng. Khi nhiều mục tiêu cùng trúng một đòn vùng, chọn tiếng ở đích gần nhất. Không phát cả cụm mỗi khung hình.
- **Ví dụ** · Ném phi tiêu có tiếng bay và chạm, trượt chỉ còn bay. Cầu Bọ có tiếng đàn bọ trước tiếng khóa. Truyền Chakra chờ hiệu lực mới phát tiếng tụ, hồi trên người nhận. Giữ âm cảnh báo riêng khỏi nhạc và âm của người khác.
