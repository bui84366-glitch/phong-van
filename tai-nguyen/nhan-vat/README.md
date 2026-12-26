# 01 · Nhân vật Phong Vân

[Tra tài nguyên khác](../TRA-NHANH.md) · [Rà 117 mẫu](KIEM-01-117.md) · [Tra 101 vai](DOI-CHIEU-101.md) · [Tra 30 nhân vật theo nghề và làng](NGHE-NAM-LANG.md)

Tìm tên, số, mã hoặc nơi xuất hiện bằng **Tìm trong trang**. Mở tên để xem hồ sơ và ảnh gốc, bấm PNG để xem dáng đứng. Chọn tiêu đề từng nhóm để xem cả bảng. Mẫu dừng ở 117, chờ duyệt trước khi thêm người mới.

**[01 · Hạ Phong B](chot-05/ha-phong/README.md)** · **[03 · Thầy Bạch Mộc](chot-05/bach-moc/README.md)** · [Năm mẫu chuẩn](chot-05/README.md) · [Hướng D](../../game/PHONG-CACH-D.md)

| Khoảng | Dùng ảnh nào | Kiểm thêm |
|---|---|---|
| 01–50 | Sân thử, nền trong 256 × 192, mép dưới hàng 180 | [50 hồ sơ](san-50/HO-SO.md) · [Sân trình duyệt](san-50/README.md) · [Thử B18](kiem-b18/README.md) |
| 51–60 | Ảnh riêng nền đục | [Chờ tách nền](mau-51-60/README.md) |
| 61–117 | Nền trong 384 × 320, mép dưới hàng 304 | [Năm ảnh sửa 61–80](DOI-CHIEU-61-80.md) · So riêng đáy ghế 65 và hơi nước 115. |

<details><summary>Chuẩn vẽ, trang phục và cách đánh</summary>

25/12/2026 · Lấy năm mẫu đầu gồm Hạ Phong B, Tiểu Mai, thầy Bạch Mộc, Chú Tín và Thanh Trúc làm chuẩn chính khi vẽ mới hoặc sửa nhân vật. Đối chiếu tỷ lệ đầu và thân, nét mặt, viền, màu và tư thế với cả nhóm. Giữ đặc điểm riêng theo hồ sơ từng người. Tranh rừng trúc dùng để xem cách đặt nhân vật trong cảnh.

Hạ Phong dùng B bên phải. Khi đối chiếu phim, giữ nét riêng từng vai. B18 đã tăng 5% cho năm người, không tăng thêm. 25/12/2026 · [Mẫu đứng 06–10](chot-06-10/README.md) · Lá dùng nón sen nhỏ hơn có ếch vàng. Kính có gấu váy ngắn hơn. Giữ nguyên nữ kiếm khách, Đấu và Bím.

[Sổ nhân vật · 19 trang và kế hoạch vẽ](ra-soat/README.md) · 25/12/2026 · [Tóc, 18 dấu gia tộc và ba bộ nam](NGOAI-HINH.md) · [Phối đồ](san-50/PHOI.md)

Nhóm 21–30 gồm tám thầy cô của bốn làng, ông Cổ Tùng và Hoàng Quang. [Đối chiếu NRO và Naruto · 31–40](mau-31-40/doi-chieu/README.md) · Mỗi nhân vật cần đối chiếu vai tương ứng trong Naruto hoặc Naruto Shippuden trước khi vẽ. Ghi tên, tập tham khảo và đặc điểm thể hiện qua dáng người, nét mặt hoặc thế đánh. Nếu chưa rõ vai tương ứng, ghi rõ để đối chiếu thêm. Xem ở cỡ nhỏ như NRO, che tên và kiểm tra xem còn phân biệt được từng người qua dáng hay không. · [So trước và sau khi sửa](mau-31-40/doi-chieu/README.md). Bản sửa chờ duyệt. Nhóm 41–50 có đối chiếu vai trong hồ sơ.

**[Cách đánh riêng của 10 nhân vật và kế hoạch thử 5 người trên sân B18](../../game/CHIEN-DAU-TUNG-NHAN-VAT.md)** · Đã duyệt thiết kế ngày 25/12/2026. Sân HTML đã có bài thử kỹ năng 31–40.

[Trang chính](../../README.md) · [Mở từng ảnh trong 8 nhóm](DANH-SACH.md) · [Lựa chọn vòng 1](../ve-lai/chon-anh-vong-1.md) · [Đính chính vòng 2](../ve-lai/chon-anh-vong-2.md)

</details>

## Cách đọc mã

- 83 tên trong [luật nhân vật](../../game/luat/nguoi.js) đều có hồ sơ. Tra theo tên chính xác và mã. Số ảnh dùng để tìm mẫu trong thư viện.
- So thêm [trùm và quái](../../game/luat/quai.js) theo tên, có 9 mã trùm và 1 mã quái. **61 · Xà Nhân** có cả mã nhân vật và mã trùm P02. Giữ hai vai tách biệt. Không mặc định ảnh đứng đủ để dùng cho trận đánh.
- Có 92 mẫu khớp tên với ít nhất một trong ba bảng trên. Trong 25 mẫu còn lại, 8 mẫu có tên bạn hoặc khách ở [cảnh học](../../godot/canh/buoi_hoc.gd). Dấu **—** trên 17 dòng còn lại nghĩa là chưa khớp theo cách tra này. Ví dụ Hạ Phong là mẫu người chơi. Không bỏ ảnh hoặc đoán mã khi chưa khớp.
- Cột cuối cho biết chỗ tra luật hoặc vai. Để biết ảnh nào thực sự đang chạy, xem [nguồn và khung đứng](KIEM-01-117.md) cùng [cảnh sân luyện](../../godot/canh/san_luyen.gd).

### Tên trong buổi học và bản mô phỏng

Godot dùng Lá, Đấu, Kính và Bím ở cả năm làng. Bảng dưới ghi thầy của từng làng theo [dữ liệu Godot](../../godot/du-lieu/lang.json) và bốn tên trong hàm `banCungLop` của bản mô phỏng. Các cột tên bạn xếp theo kiểu hình trong luật. Không tự đổi tên hoặc gộp hồ sơ giữa hai bản.

| Làng | Thầy trong Godot | Kẹp lá | Khỏe tay | Kính đỏ | Bím cam |
|---|---|---|---|---|---|
| Làng Lá | Thầy Bạch Mộc | Diệp Thảo | Trọng Nghĩa | Trúc Lâm | Cẩm Tú |
| Làng Cát | Thầy Hoàng Sa | Thảo Nguyên | Đại Mạc | Tiên Nhân Chưởng | Hoàng Yến |
| Làng Sương Mù | Thầy Hải Vân | Thủy Thảo | Hải Triều | Lục Bình | Hải Quỳ |
| Làng Mây | Thầy Lôi Hạc | Vân Thảo | Sơn Hùng | Thanh Tùng | Hồng Hạc |
| Làng Đá | Thầy Thạch Sơn | Rêu Xanh | Thạch Dũng | Ngọc Bích | Hồng Mai |

Cảnh học lấy tên thầy theo làng nhưng dùng chung ô thứ hai của [bảng người trong tranh](../../godot/hinh/buoi-hoc/nguoi-trong-tranh.png). Trước khi nghiệm thu năm làng, kiểm từng hình với 03, 21, 23, 25 và 27. Trong bản học, Chú Tín, Tiểu Mai, Thanh Trúc và Bóng Tím chỉ là khách.

## Chọn nhân vật để xem ảnh riêng

### [01–05](chot-05/README.md) · Chuẩn nét vẽ

| Số | Hồ sơ | Ảnh | Mã và nơi đối chiếu |
|---|---|---|---|
| 01 | [Hạ Phong](chot-05/ha-phong/README.md) | [PNG](san-50/anh/01.png) | — |
| 02 | [Tiểu Mai](chot-05/tieu-mai/README.md) | [PNG](san-50/anh/02.png) | Khách `mai` · Buổi học |
| 03 | [Thầy Bạch Mộc](chot-05/bach-moc/README.md) | [PNG](san-50/anh/03.png) | `bach-moc` · Làng Lá |
| 04 | [Chú Tín](chot-05/chu-tin/README.md) | [PNG](san-50/anh/04.png) | Khách `tin` · Buổi học |
| 05 | [Thanh Trúc](chot-05/thanh-truc/README.md) | [PNG](san-50/anh/05.png) | Khách `truc` · Buổi học |

### [06–10](chot-06-10/README.md) · Bạn học và kiếm khách

| Số | Hồ sơ | Ảnh | Mã và nơi đối chiếu |
|---|---|---|---|
| 06 | [Nữ kiếm khách](chot-06-10/06-nu-kiem-khach/README.md) | [PNG](san-50/anh/06.png) | — |
| 07 | [Lá](chot-06-10/07-la/README.md) | [PNG](san-50/anh/07.png) | Bạn `la` · Buổi học |
| 08 | [Đấu](chot-06-10/08-dau/README.md) | [PNG](san-50/anh/08.png) | Bạn `dau` · Buổi học |
| 09 | [Kính](chot-06-10/09-kinh/README.md) | [PNG](san-50/anh/09.png) | Bạn `kinh` · Buổi học |
| 10 | [Bím](chot-06-10/10-bim/README.md) | [PNG](san-50/anh/10.png) | Bạn `bim` · Buổi học |

### [11–20](chot-11-20/README.md) · Mẫu đã chốt

| Số | Hồ sơ | Ảnh | Mã và nơi đối chiếu |
|---|---|---|---|
| 11 | [Thầy khăn xanh](chot-11-20/11-khan-xanh/README.md) | [PNG](san-50/anh/11.png) | — |
| 12 | [Bạn cầm cờ](chot-11-20/12-co/README.md) | [PNG](san-50/anh/12.png) | — |
| 13 | [Bạn cầm đèn](chot-11-20/13-den/README.md) | [PNG](san-50/anh/13.png) | — |
| 14 | [Bóng Tím](chot-11-20/14-bong-tim/README.md) | [PNG](san-50/anh/14.png) | Khách `tim` · Buổi học |
| 15 | [Cô Lam Chi](chot-11-20/15-lam-chi/README.md) | [PNG](san-50/anh/15.png) | `lam-chi` · Làng Lá |
| 16 | [Thầy Hắc Vân](chot-11-20/16-hac-van/README.md) | [PNG](san-50/anh/16.png) | Trùm `hac-van` · HV |
| 17 | [Lãnh Phong](chot-11-20/17-lanh-phong/README.md) | [PNG](san-50/anh/17.png) | `lanh-phong` · Làng Lá |
| 18 | [Thầy Ngân Hạc](chot-11-20/18-ngan-hac/README.md) | [PNG](san-50/anh/18.png) | `ngan-hac` · Làng Lá |
| 19 | [Nhật Minh](chot-11-20/19-nhat-minh/README.md) | [PNG](san-50/anh/19.png) | `nhat-minh` · Làng Lá |
| 20 | [Đào Chi](chot-11-20/20-dao-chi/README.md) | [PNG](san-50/anh/20.png) | `dao-chi` · Làng Lá |

### [21–30](mau-21-30/README.md) · Thầy cô và các vai khác

| Số | Hồ sơ | Ảnh | Mã và nơi đối chiếu |
|---|---|---|---|
| 21 | [Thầy Hoàng Sa](mau-21-30/21-hoang-sa/README.md) | [PNG](san-50/anh/21.png) | `hoang-sa` · Làng Cát |
| 22 | [Bà Mộc Hương](mau-21-30/22-moc-huong/README.md) | [PNG](san-50/anh/22.png) | `moc-huong` · Làng Cát |
| 23 | [Thầy Hải Vân](mau-21-30/23-hai-van/README.md) | [PNG](san-50/anh/23.png) | `hai-van` · Làng Sương Mù |
| 24 | [Cô Tuyết Ngân](mau-21-30/24-tuyet-ngan/README.md) | [PNG](san-50/anh/24.png) | `tuyet-ngan` · Làng Sương Mù |
| 25 | [Thầy Lôi Hạc](mau-21-30/25-loi-hac/README.md) | [PNG](san-50/anh/25.png) | `loi-hac` · Làng Mây |
| 26 | [Cô Kim Vũ](mau-21-30/26-kim-vu/README.md) | [PNG](san-50/anh/26.png) | `kim-vu` · Làng Mây |
| 27 | [Thầy Thạch Sơn](mau-21-30/27-thach-son/README.md) | [PNG](san-50/anh/27.png) | `thach-son` · Làng Đá |
| 28 | [Cô Hồng Ngọc](mau-21-30/28-hong-ngoc/README.md) | [PNG](san-50/anh/28.png) | `hong-ngoc` · Làng Đá |
| 29 | [Ông Cổ Tùng](mau-21-30/29-co-tung/README.md) | [PNG](san-50/anh/29.png) | `co-tung` · Làng Lá |
| 30 | [Hoàng Quang](mau-21-30/30-hoang-quang/README.md) | [PNG](san-50/anh/30.png) | `hoang-quang` · Làng Lá |

### [31–40](mau-31-40/README.md) · Sáu người lớn và bốn học viên

| Số | Hồ sơ | Ảnh | Mã và nơi đối chiếu |
|---|---|---|---|
| 31 | [Bà Ngọc Liên](mau-31-40/31-ngoc-lien/README.md) | [PNG](san-50/anh/31.png) | `ngoc-lien` · Làng Lá |
| 32 | [Thầy Vân Du](mau-31-40/32-van-du/README.md) | [PNG](san-50/anh/32.png) | `van-du` · Núi Cóc |
| 33 | [Thầy Lam Yên](mau-31-40/33-lam-yen/README.md) | [PNG](san-50/anh/33.png) | `lam-yen` · Làng Lá |
| 34 | [Thầy Thanh Hổ](mau-31-40/34-thanh-ho/README.md) | [PNG](san-50/anh/34.png) | `thanh-ho` · Làng Lá |
| 35 | [Thầy Thiết Diện](mau-31-40/35-thiet-dien/README.md) | [PNG](san-50/anh/35.png) | `thiet-dien` · Làng Lá |
| 36 | [Cô Xà Vũ](mau-31-40/36-xa-vu/README.md) | [PNG](san-50/anh/36.png) | `xa-vu` · Làng Lá |
| 37 | [Tiểu Hổ](mau-31-40/37-tieu-ho/README.md) | [PNG](san-50/anh/37.png) | `tieu-ho` · Làng Lá |
| 38 | [Hyūga Bạch Dực](mau-31-40/38-bach-duc/README.md) | [PNG](san-50/anh/38.png) | `bach-duc` · Làng Lá |
| 39 | [Hyūga Nguyệt Hà](mau-31-40/39-nguyet-ha/README.md) | [PNG](san-50/anh/39.png) | `nguyet-ha` · Làng Lá |
| 40 | [Nara Ảnh Lộc](mau-31-40/40-anh-loc/README.md) | [PNG](san-50/anh/40.png) | `anh-loc` · Làng Lá |

### [41–50](mau-41-50/README.md) · Có thêm năm dáng nghỉ 46–50

| Số | Hồ sơ | Ảnh | Mã và nơi đối chiếu |
|---|---|---|---|
| 41 | [Akimichi Đại Phúc](mau-41-50/41-dai-phuc/README.md) | [PNG](san-50/anh/41.png) | `dai-phuc` · Làng Lá |
| 42 | [Yamanaka Lan Hương](mau-41-50/42-lan-huong/README.md) | [PNG](san-50/anh/42.png) | `lan-huong` · Làng Lá |
| 43 | [Inuzuka Dã Lang](mau-41-50/43-da-lang/README.md) | [PNG](san-50/anh/43.png) | `da-lang` · Làng Lá |
| 44 | [Aburame Tĩnh Lâm](mau-41-50/44-tinh-lam/README.md) | [PNG](san-50/anh/44.png) | `tinh-lam` · Làng Lá |
| 45 | [Mặc Họa](mau-41-50/45-mac-hoa/README.md) | [PNG](san-50/anh/45.png) | `mac-hoa` · Làng Lá |
| 46 | [Thầy Mộc Vân](mau-41-50/46-moc-van/README.md) | [PNG](san-50/anh/46.png) | `moc-van` · Làng Lá |
| 47 | [Nara Lộc Sơn](mau-41-50/47-loc-son/README.md) | [PNG](san-50/anh/47.png) | `loc-son` · Làng Lá |
| 48 | [Tiểu Diệp](mau-41-50/48-tieu-diep/README.md) | [PNG](san-50/anh/48.png) | `tieu-diep` · Làng Lá |
| 49 | [Sa Lam](mau-41-50/49-sa-lam/README.md) | [PNG](san-50/anh/49.png) | `sa-lam` · Làng Cát |
| 50 | [Phong Cầm](mau-41-50/50-phong-cam/README.md) | [PNG](san-50/anh/50.png) | `phong-cam` · Làng Cát |

### [51–60](mau-51-60/README.md) · Ảnh gốc còn nền đục

| Số | Hồ sơ | Ảnh | Mã và nơi đối chiếu |
|---|---|---|---|
| 51 | [Mộc Khôi](mau-51-60/51-moc-khoi/README.md) | [PNG](mau-51-60/51-moc-khoi/51-moc-khoi.png) | `moc-khoi` · Làng Cát |
| 52 | [Bà Xuyến](mau-51-60/52-ba-xuyen/README.md) | [PNG](mau-51-60/52-ba-xuyen/52-ba-xuyen.png) | `ba-xuyen` · Làng Cát |
| 53 | [Bà Dung Hoa](mau-51-60/53-dung-hoa/README.md) | [PNG](mau-51-60/53-dung-hoa/53-dung-hoa.png) | `dung-hoa` · Làng Sương Mù |
| 54 | [Song Ngư](mau-51-60/54-song-ngu/README.md) | [PNG](mau-51-60/54-song-ngu/54-song-ngu.png) | `song-ngu` · Làng Sương Mù |
| 55 | [Vụ Đao](mau-51-60/55-vu-dao/README.md) | [PNG](mau-51-60/55-vu-dao/55-vu-dao.png) | `vu-dao` · Làng Sương Mù |
| 56 | [Băng Nhi](mau-51-60/56-bang-nhi/README.md) | [PNG](mau-51-60/56-bang-nhi/56-bang-nhi.png) | `bang-nhi` · Làng Sương Mù |
| 57 | [Ông Lôi Đình](mau-51-60/57-loi-dinh/README.md) | [PNG](mau-51-60/57-loi-dinh/57-loi-dinh.png) | `loi-dinh` · Làng Mây |
| 58 | [Bát Âm](mau-51-60/58-bat-am/README.md) | [PNG](mau-51-60/58-bat-am/58-bat-am.png) | `bat-am` · Làng Mây |
| 59 | [Ông Thạch Lão](mau-51-60/59-thach-lao/README.md) | [PNG](mau-51-60/59-thach-lao/59-thach-lao.png) | `thach-lao` · Làng Đá |
| 60 | [Cự Thạch](mau-51-60/60-cu-thach/README.md) | [PNG](mau-51-60/60-cu-thach/60-cu-thach.png) | `cu-thach` · Làng Đá |

### [61–70](mau-61-70/README.md) · Chờ duyệt

| Số | Hồ sơ | Ảnh | Mã và nơi đối chiếu |
|---|---|---|---|
| 61 | [Xà Nhân](mau-61-70/61-xa-nhan-goc/README.md) | [PNG](mau-61-70/61-xa-nhan-goc/dung.png) | `xa-nhan-goc` · Làng Âm Thanh<br>Trùm `xa-nhan` · P02 |
| 62 | [Kính Nguyệt](mau-61-70/62-kinh-nguyet/README.md) | [PNG](mau-61-70/62-kinh-nguyet/dung.png) | `kinh-nguyet` · Làng Âm Thanh |
| 63 | [Lãnh Nguyệt](mau-61-70/63-lanh-nguyet/README.md) | [PNG](mau-61-70/63-lanh-nguyet/dung.png) | `lanh-nguyet` · Đi khắp nơi |
| 64 | [Chỉ Diên](mau-61-70/64-chi-dien/README.md) | [PNG](mau-61-70/64-chi-dien/dung.png) | `chi-dien` · Làng Mưa |
| 65 | [Trường Vũ](mau-61-70/65-truong-vu/README.md) | [PNG](mau-61-70/65-truong-vu/dung.png) | `truong-vu` · Làng Mưa |
| 66 | [Ảnh Không](mau-61-70/66-anh-khong/README.md) | [PNG](mau-61-70/66-anh-khong/dung.png) | `anh-khong` · Đi khắp nơi |
| 67 | [Tướng Thiết Tâm](mau-61-70/67-thiet-tam/README.md) | [PNG](mau-61-70/67-thiet-tam/dung.png) | `thiet-tam` · Thiết Quốc |
| 68 | [Chú Mã Đề](mau-61-70/68-ban-viec-la/README.md) | [PNG](mau-61-70/68-ban-viec-la/dung.png) | `ban-viec-la` · Làng Lá |
| 69 | [Bác Nhất Lạc](mau-61-70/69-mi-la/README.md) | [PNG](mau-61-70/69-mi-la/dung.png) | `mi-la` · Làng Lá |
| 70 | [Ông Hồng Lô](mau-61-70/70-ren-la/README.md) | [PNG](mau-61-70/70-ren-la/dung.png) | `ren-la` · Làng Lá |

### [71–80](mau-71-80/README.md) · Chờ duyệt

| Số | Hồ sơ | Ảnh | Mã và nơi đối chiếu |
|---|---|---|---|
| 71 | [Chị Tịnh An](mau-71-80/71-y-si-la/README.md) | [PNG](mau-71-80/71-y-si-la/dung.png) | `y-si-la` · Làng Lá |
| 72 | [Cô Thiên Nhật](mau-71-80/72-cho-la/README.md) | [PNG](mau-71-80/72-cho-la/dung.png) | `cho-la` · Làng Lá |
| 73 | [Chú Cát Cánh](mau-71-80/73-chim-la/README.md) | [PNG](mau-71-80/73-chim-la/dung.png) | `chim-la` · Làng Lá |
| 74 | [Chú Sa Bàn](mau-71-80/74-ban-viec-cat/README.md) | [PNG](mau-71-80/74-ban-viec-cat/dung.png) | `ban-viec-cat` · Làng Cát |
| 75 | [Bác Hạt Kê](mau-71-80/75-mi-cat/README.md) | [PNG](mau-71-80/75-mi-cat/dung.png) | `mi-cat` · Làng Cát |
| 76 | [Ông Đồng Lô](mau-71-80/76-ren-cat/README.md) | [PNG](mau-71-80/76-ren-cat/dung.png) | `ren-cat` · Làng Cát |
| 77 | [Chị Lô Hội](mau-71-80/77-y-si-cat/README.md) | [PNG](mau-71-80/77-y-si-cat/dung.png) | `y-si-cat` · Làng Cát |
| 78 | [Cô Hổ Phách](mau-71-80/78-cho-cat/README.md) | [PNG](mau-71-80/78-cho-cat/dung.png) | `cho-cat` · Làng Cát |
| 79 | [Chú Ưng Sa](mau-71-80/79-chim-cat/README.md) | [PNG](mau-71-80/79-chim-cat/dung.png) | `chim-cat` · Làng Cát |
| 80 | [Chú Hải Đăng](mau-71-80/80-ban-viec-suong/README.md) | [PNG](mau-71-80/80-ban-viec-suong/dung.png) | `ban-viec-suong` · Làng Sương Mù |

### [81–85](mau-81-85/README.md) · Sương Mù

| Số | Hồ sơ | Ảnh | Mã và nơi đối chiếu |
|---|---|---|---|
| 81 | [Bác Rong Biển](mau-81-85/81-mi-suong/README.md) | [PNG](mau-81-85/81-mi-suong/dung.png) | `mi-suong` · Làng Sương Mù |
| 82 | [Ông Thủy Lô](mau-81-85/82-ren-suong/README.md) | [PNG](mau-81-85/82-ren-suong/dung.png) | `ren-suong` · Làng Sương Mù |
| 83 | [Chị Bạch Liên](mau-81-85/83-y-si-suong/README.md) | [PNG](mau-81-85/83-y-si-suong/dung.png) | `y-si-suong` · Làng Sương Mù |
| 84 | [Cô San Hô](mau-81-85/84-cho-suong/README.md) | [PNG](mau-81-85/84-cho-suong/dung.png) | `cho-suong` · Làng Sương Mù |
| 85 | [Chú Hải Âu](mau-81-85/85-chim-suong/README.md) | [PNG](mau-81-85/85-chim-suong/dung.png) | `chim-suong` · Làng Sương Mù |

### [86–91](mau-86-91/README.md) · Mây

| Số | Hồ sơ | Ảnh | Mã và nơi đối chiếu |
|---|---|---|---|
| 86 | [Chú Vân Đài](mau-86-91/86-ban-viec-may/README.md) | [PNG](mau-86-91/86-ban-viec-may/dung.png) | `ban-viec-may` · Làng Mây |
| 87 | [Bác Gạo Nương](mau-86-91/87-mi-may/README.md) | [PNG](mau-86-91/87-mi-may/dung.png) | `mi-may` · Làng Mây |
| 88 | [Ông Lôi Lô](mau-86-91/88-ren-may/README.md) | [PNG](mau-86-91/88-ren-may/dung.png) | `ren-may` · Làng Mây |
| 89 | [Chị Tuyết Trà](mau-86-91/89-y-si-may/README.md) | [PNG](mau-86-91/89-y-si-may/dung.png) | `y-si-may` · Làng Mây |
| 90 | [Cô Kim Ngân](mau-86-91/90-cho-may/README.md) | [PNG](mau-86-91/90-cho-may/dung.png) | `cho-may` · Làng Mây |
| 91 | [Chú Vân Yến](mau-86-91/91-chim-may/README.md) | [PNG](mau-86-91/91-chim-may/dung.png) | `chim-may` · Làng Mây |

### [92–97](mau-92-97/README.md) · Đá

| Số | Hồ sơ | Ảnh | Mã và nơi đối chiếu |
|---|---|---|---|
| 92 | [Chú Bàn Thạch](mau-92-97/92-ban-viec-da/README.md) | [PNG](mau-92-97/92-ban-viec-da/dung.png) | `ban-viec-da` · Làng Đá |
| 93 | [Bác Khoai Lang](mau-92-97/93-mi-da/README.md) | [PNG](mau-92-97/93-mi-da/dung.png) | `mi-da` · Làng Đá |
| 94 | [Ông Thạch Lô](mau-92-97/94-ren-da/README.md) | [PNG](mau-92-97/94-ren-da/dung.png) | `ren-da` · Làng Đá |
| 95 | [Chị Địa Hoàng](mau-92-97/95-y-si-da/README.md) | [PNG](mau-92-97/95-y-si-da/dung.png) | `y-si-da` · Làng Đá |
| 96 | [Cô Cẩm Thạch](mau-92-97/96-cho-da/README.md) | [PNG](mau-92-97/96-cho-da/dung.png) | `cho-da` · Làng Đá |
| 97 | [Chú Dơi Núi](mau-92-97/97-chim-da/README.md) | [PNG](mau-92-97/97-chim-da/dung.png) | `chim-da` · Làng Đá |

### [98–102](mau-98-102/README.md) · Chờ duyệt

| Số | Hồ sơ | Ảnh | Mã và nơi đối chiếu |
|---|---|---|---|
| 98 | [Cô Điệp An](mau-98-102/98-diep-an/README.md) | [PNG](mau-98-102/98-diep-an/dung.png) | — |
| 99 | [Phi Linh](mau-98-102/99-phi-linh/README.md) | [PNG](mau-98-102/99-phi-linh/dung.png) | — |
| 100 | [Người cá mập](mau-98-102/100-nguoi-ca-map/README.md) | [PNG](mau-98-102/100-nguoi-ca-map/dung.png) | Trùm `nguoi-ca-map` · P19 |
| 101 | [Sáu thân một ý chí](mau-98-102/101-sau-than/README.md) | [PNG](mau-98-102/101-sau-than/dung.png) | Trùm `sau-than` · P17 |
| 102 | [Thợ đất sét](mau-98-102/102-tho-dat-set/README.md) | [PNG](mau-98-102/102-tho-dat-set/dung.png) | Trùm `tho-dat-set` · P10 |

### [103–107](mau-103-107/README.md) · Chờ duyệt

| Số | Hồ sơ | Ảnh | Mã và nơi đối chiếu |
|---|---|---|---|
| 103 | [Người múa rối cát đỏ](mau-103-107/103-mua-roi/README.md) | [PNG](mau-103-107/103-mua-roi/dung.png) | Trùm `mua-roi` · P10 |
| 104 | [Kẻ bất tử](mau-103-107/104-bat-tu/README.md) | [PNG](mau-103-107/104-bat-tu/dung.png) | Trùm `bat-tu` · P13 |
| 105 | [Kẻ nhiều tim](mau-103-107/105-nhieu-tim/README.md) | [PNG](mau-103-107/105-nhieu-tim/dung.png) | Trùm `nhieu-tim` · P13 |
| 106 | [Người trắng mọc từ đất](mau-103-107/106-trang-ban-sao/README.md) | [PNG](mau-103-107/106-trang-ban-sao/dung.png) | Quái `trang-ban-sao` · P19 |
| 107 | [Lâm Tổ](mau-103-107/107-lam-to/README.md) | [PNG](mau-103-107/107-lam-to/dung.png) | — |

### [108–112](mau-108-112/README.md) · Chờ duyệt

| Số | Hồ sơ | Ảnh | Mã và nơi đối chiếu |
|---|---|---|---|
| 108 | [Thủy Sách](mau-108-112/108-thuy-sach/README.md) | [PNG](mau-108-112/108-thuy-sach/dung.png) | — |
| 109 | [Kim Sa](mau-108-112/109-kim-sa/README.md) | [PNG](mau-108-112/109-kim-sa/dung.png) | — |
| 110 | [Thạch Ẩn](mau-108-112/110-thach-an/README.md) | [PNG](mau-108-112/110-thach-an/dung.png) | — |
| 111 | [Thủ lĩnh sương cũ](mau-108-112/111-ong-ngao/README.md) | [PNG](mau-108-112/111-ong-ngao/dung.png) | Trùm `ong-ngao` · P24 |
| 112 | [Kính Quy](mau-108-112/112-kinh-quy/README.md) | [PNG](mau-108-112/112-kinh-quy/dung.png) | — |

### [113–117](mau-113-117/README.md) · Chờ duyệt

| Số | Hồ sơ | Ảnh | Mã và nơi đối chiếu |
|---|---|---|---|
| 113 | [Lam Trảo](mau-113-117/113-lam-trao/README.md) | [PNG](mau-113-117/113-lam-trao/dung.png) | — |
| 114 | [Nham Quyền](mau-113-117/114-nham-quyen/README.md) | [PNG](mau-113-117/114-nham-quyen/dung.png) | — |
| 115 | [Đồng Giáp](mau-113-117/115-dong-giap/README.md) | [PNG](mau-113-117/115-dong-giap/dung.png) | — |
| 116 | [Hải Bào](mau-113-117/116-hai-bao/README.md) | [PNG](mau-113-117/116-hai-bao/dung.png) | — |
| 117 | [Diệp Phong](mau-113-117/117-diep-phong/README.md) | [PNG](mau-113-117/117-diep-phong/dung.png) | — |

## Tài liệu kỹ thuật trước khi chốt

Các bảng động tác và sổ kiểm tra ghi lại bản thử. Dùng hồ sơ trên để vẽ. Các số trong sổ cũ chỉ vị trí trên trang, tra theo tên khi đối chiếu.

<details><summary>Xem ghi chú bản thử</summary>

**Kiểm ngày 25/12/2026, bản chơi ce5905f.** 96 tệp ảnh trong 8 nhóm của phiếu đầu đều mở được và có hình. Đây là số tệp của phiếu chọn, không phải số nhân vật. Bên dưới còn có các bảng mới trong Godot. Chưa thay ảnh nào.

## Xem trước tiên · Nhân vật do bạn điều khiển

### 1. Hạ Phong

[Dáng đứng nét mịn](../../bo-tai-nguyen/hinh/sprites/idle.png)

Bạn đã chọn nét mịn. [Bảng nam trong game](../../godot/hinh/hoc-vien.png) có 16 ô, mỗi ô 384 × 320. Ô viết đã dùng [dáng ngồi kèm đạo cụ](kiem-b18/viet.png) từ 0.43.51. Chưa thấy cảnh gọi dáng viết bài. Có [dáng viết cũ](hoc-vien/viet-bai.png) để đối chiếu tư thế khi làm lại đúng nét.

<details>
<summary>Xem 16 ô nam · so ô đầu hàng 1 và ô đầu hàng 4</summary>

[Bảng nam](../../godot/hinh/hoc-vien.png)

</details>

Khi đứng trong sân, Hạ Phong dùng phiên bản khăn ngắn ở ô cuối mẫu 04 bên dưới. Màn tạo nhân vật dùng ô đầu bảng nam. Khi chạy và đánh, game lại dùng bảng nam. Cần xem chuyển từ đứng sang chạy ở kích thước thật, nhất là khăn, trán và vị trí chân.

### 2. Nữ kiếm khách tóc tím

**Mẫu bạn đã chọn ở vòng 2**

[Nữ kiếm khách tóc tím](chot-06-10/06-nu-kiem-khach/06-nu-kiem-khach.png)

**Hình đang dùng trong buổi học**

[Bảng nữ trong game](../../godot/hinh/buoi-hoc/hoc-vien-nu.png)

Mẫu đã chọn có tóc buộc cao, nơ vàng và đai vàng. Bản đang chơi có tóc búi, khăn đỏ và đai đỏ. Cả 16 ô đang dùng đều khớp [bảng nữ cũ](../toan-game/nguoi-choi/nu.png) sau khi đổi thứ tự. Chưa thấy bộ 16 dáng theo đúng mẫu đã chọn trong cảnh này. Nên thử một dáng đứng và một dáng chạy trước khi vẽ đủ.

### 3. Tóc và trang phục

[Ba lựa chọn nam và ba lựa chọn nữ](../../godot/hinh/buoi-hoc/toc.png)

**Cần sửa trước** · Chọn kiểu tóc đã lưu vào hồ sơ. Hình xem trước và người trong sân vẫn lấy cả thân theo nam hoặc nữ. Sáu ảnh trên gồm cả mặt và tóc. Nếu ghép thẳng lên thân đã có đầu sẽ bị chồng hình.

1. Dùng hai kiểu tóc khác nhau trên cùng một nhân vật để kiểm đứng và chạy. Tách phần đầu khỏi thân hoặc làm từng bộ hình khớp dáng. Giữ nguyên ảnh nguồn.
2. Khi đổi hướng, nhảy và đánh, kiểm đầu không lệch cổ. Đóng rồi mở lại phải thấy đúng lựa chọn.
3. Sau khi khớp, thử đủ ba kiểu mỗi giới tính với [bộ thân](../mau-2/than/bang.png). Chưa xác nhận sáu kiểu đã dùng được khi chơi.

[Cách chọn tóc](../../godot/canh/khung_hoc.gd) · [Hồ sơ lưu kiểu](../../godot/luat/ho_so.gd) · [Cách lấy hình vào sân](../../godot/canh/buoi_hoc.gd) · [Cách đổi dáng](../../godot/canh/hinh_nguoi.gd)

## Bốn bạn và Hạ Phong · Mẫu 04 đang thử

[Lá, Đấu, Kính, Bím và hai kiểu khăn của Hạ Phong](../../godot/mau/nam-nguoi.png)

Có 5 người trong 6 ô. Hai ô cuối là cùng một Hạ Phong. Bốn bạn lần lượt có nón lá sen, áo lông, cuộn thư và dù hoa. [Bảng trong Godot](../../godot/mau/nam-nguoi.png) dùng mẫu thử 04. Cảnh buổi học dùng bốn ô đầu làm hình đứng. Các dáng cũ vẫn ở [danh sách gốc](DANH-SACH.md). Chưa duyệt vẽ tiếp chuyển động theo mẫu 04.

[So các mẫu 01–04](../ve-lai/ban-cung-lop/README.md) · [Tranh hộ tống](../thu-nghiem/ho-tong-rung-truc.png)

## Thầy Bạch Mộc và người trong sân

**Sân phân thân** dùng ảnh này, trùng tệp thầy trong bộ mẫu 2.

[Thầy trong sân tập](../../godot/hinh/thay-bach-moc.png)

**Buổi học** lấy thầy ở ô thứ hai trong bảng dưới. Từ trái sang phải là Tiểu Mai, thầy, chú Tín, Thanh Trúc và Bóng Tím.

[Năm nhân vật tách từ tranh](../../godot/hinh/buoi-hoc/nguoi-trong-tranh.png)

Hai cảnh dùng hai nguồn tạo hình. Nên đối chiếu màu áo, tóc, gậy và tỉ lệ trước khi làm thêm dáng chỉ tay hoặc trao băng. Hai bạn cầm cờ và đèn thuộc danh sách cần vẽ lại, không thay bốn bạn trong lớp.

## Những nhóm còn lại

| Nhóm | Đã kiểm và việc còn lại |
|---|---|
| Thầy tóc bạc, khăn xanh | Giữ cả bộ rời và bảng gốc dùng chung với Bạch Mộc. Vòng 1 yêu cầu vẽ lại. |
| Dân làng | Bốn tệp ở phiếu đầu còn đủ. Đối chiếu thêm [các bảng người trong làng](../toan-game/dan/) trước khi chọn từng vai. |
| Nhân vật gia tộc | Bốn tệp ở phiếu đầu còn đủ, đang chờ vẽ lại. [Danh sách nghiên cứu](../../tai-lieu/NHAN-VAT-101.csv) không xác nhận đã có đủ hình chơi được. |
| Tóc, áo, giày | Giữ các mảnh cũ và [phụ kiện](../toan-game/nguoi-choi/phu-kien.png). Kiểm điểm ghép trên từng dáng trước khi dùng. |

## Thứ tự xử lý đề xuất

1. Làm khớp mẫu đứng, chạy và kiểu tóc của người chơi. Đối chiếu dáng viết bài của nam.
2. Duyệt bốn bạn trong sân rồi mới vẽ thêm động tác. Đối chiếu thầy ở hai cảnh.
3. Kiểm từng vai dân làng và gia tộc. Quái, thú gọi, bản đồ và âm thanh để lượt riêng.

[Kiểm tra lại](../../kiem-thu/kiem-nhan-vat.py) bằng Python 3 có Pillow, chạy từ gốc kho với lệnh `python3 kiem-thu/kiem-nhan-vat.py`. Tùy chọn `--ghi` chỉ lập lại bảng liên kết. Kiểm tự động phát hiện ảnh trống, kích thước sai và các ô trùng đã nêu. Vẫn cần xem trực tiếp khi nhân vật di chuyển.

</details>
