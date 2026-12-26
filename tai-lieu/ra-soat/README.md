# Từ tập phim đến tài nguyên Phong Vân

[10 mốc bàn giao](../../quan-ly/ke-hoach/README.md) · [Kho tài nguyên](../../tai-nguyen/TRA-NHANH.md) · [Các bộ cần hoàn thiện](SAN-XUAT.md)

**26/12/2026 · Đang rà.** Mở bảng CSV trên GitHub, tìm tên hoặc mã. Dùng tư liệu để tra cứu. Chỉ ghép thiết kế riêng của Phong Vân và tài sản có căn cứ sử dụng. Các bảng nghiên cứu ở ngoài thư mục Godot.

| Cần tìm | Bảng và cách đọc |
|---|---|
| Một tập còn thiếu gì | [720 tập](tap.csv) có ba cột kiểm độc lập cho vai, thuật và thú. N là Naruto, S là Shippuden. Số cộng dồn của S bằng số tập riêng cộng 220. |
| Một người có tên khác hoặc nhiều dạng | [953 hồ sơ](vai.csv) gồm 344 N, 527 S, 63 điện ảnh và 19 OVA theo cách lọc dưới đây. Tra mã D ở các bảng khác. Cột STT nối về [101 dòng cũ](../../tai-nguyen/nhan-vat/DOI-CHIEU-101.md). |
| Một thuật có thể do ai dùng | [1.153 từ khóa cần kiểm](thuat-tra.csv). Tra các mã D, tìm đúng tập thi triển và ghi kết quả. Có 48 gợi ý nối mã game theo chức năng. Không suy diễn từ tập ra mắt của người dùng. |
| Game đã chuẩn bị gì cho thuật | [128 mã game](thuat-game.csv) nối mốc mở, tập theo luật, ô biểu tượng, hiệu ứng chính, biến thể, tiếng và nhịp. Ô 64 × 64 tính từ góc trái trên [bảng biểu tượng](../../tai-nguyen/toan-game/bieu-tuong/thuat.png). |
| Thú, linh thể, vật triệu hồi | [93 hồ sơ cần rà](thu.csv) là tập con của 953. Trong đó 45 dòng gợi ý so với tám loài, 10 dòng đối chiếu vĩ thú và 38 dòng cần phân loại riêng. Cột triệu hồi trống chỉ nghĩa là chưa có nhãn. |
| Một thú có đủ bốn chiêu chưa | [32 kỹ năng theo luật](don-thu.csv) ghi loài, thứ tự mở và dấu gọi. Mỗi chiêu cần kiểm dáng, điểm phát, tiếng, trúng, hụt và thu hồi trong cảnh. |

## Một ví dụ kiểm từ đầu đến cuối

Tìm **Gamabunta** trong bảng vai được D261, mốc N1. N1 chỉ là gợi ý xuất hiện. [Tóm tắt chính thức N57](https://naruto-official.com/en/anime/naruto1/list/01_281) mới xác nhận Naruto gọi cóc và còn phải thuyết phục nó. Ở bảng thuật tìm **Summoning Technique (Toad)**, lần theo D1344, rồi mở dòng **trieu-hoi** ở bảng game. Mốc mở P03 theo luật hiện tại. Chọn biến thể **r-trieu-hoi-coc** khi thử cóc. Hình mặc định là chó, dùng mặc định cho mọi loài sẽ báo sai tín hiệu.

Trong Phong Vân, thử giao ước ở Núi Cóc theo [luật thú](../../game/luat/thu.js). Kiểm lúc chưa đủ điều kiện, qua thử thách, gọi đúng loài, cho về, vào lại và thử ký lần hai. Với đòn Nhảy đè, người đứng trong vùng đáp nhận đúng một lần tác động, người đã né ra ngoài không nhận. Đây là ca thử đề xuất. Chưa có kết quả chơi thật.

| Nguồn đã đọc trực tiếp | Điều có thể dùng | Giới hạn |
|---|---|---|
| [N1](https://naruto-official.com/en/anime/naruto1/list/01_225) và [N86](https://naruto-official.com/en/anime/naruto1/list/01_310) | Tra phần mở đầu và giai đoạn học thuật. | Chưa xác nhận từng tên thuật hoặc thời điểm ra đòn từ tóm tắt. |
| [N96](https://naruto-official.com/en/anime/naruto1/list/01_320) | Ba người cùng dùng triệu hồi. Thử phân biệt ba chủ, ba dấu gọi và vùng tác động trong một cảnh. | Không kết luận số lượng thú tối đa của game. |
| [S167](https://naruto-official.com/en/anime/naruto2/list/01_611) và [S329](https://naruto-official.com/en/anime/naruto2/list/01_773) | Phân biệt mất kiểm soát với hợp tác tự nguyện. Cần hai trạng thái, tín hiệu và điều kiện kết thúc riêng. | Không suy ra thời hạn mượn sức hoặc tỷ lệ rơi. |

## Vì sao chưa thể chốt đủ toàn bộ

- Đối chiếu [Naruto](https://naruto-official.com/en/anime/naruto1) và [Shippuden](https://naruto-official.com/en/anime/naruto2) với [danh mục 720 tập](../DOI-CHIEU-720.csv). Chỉ **329 tập** có ít nhất một mốc ra mắt gợi ý. Cả 720 tập vẫn cần rà mọi lần xuất hiện, nhất là vai không tên, hồi tưởng, thú nền, chiêu phối hợp và dạng thay đổi. Một lần tra tóm tắt chưa đủ đóng tập.
- [Dattebayo](https://dattebayo-api.onrender.com/characters?limit=1500) là nguồn cộng đồng. Từ 1.431 hồ sơ, ưu tiên mốc TV thuộc hai loạt, sau đó mới xét [10 phim và ngoại truyện](../PHIM-VA-NGOAI-TRUYEN.md) rồi OVA. Mỗi mã D chỉ có một nhánh để tránh cộng lặp. Không tính tập Boruto. Hồ sơ điện ảnh dựa trên trường movie, cần kiểm riêng danh sách nhân vật từng phim, kể cả người đã có trong TV.
- Giữ ghi chú chỉ được nhắc tên hoặc nghe tiếng. STT trống nghĩa là chưa nối tự động được. Pain cần đối chiếu Nagato và từng thân, Sakon và Ukon có hai dòng cũ chung mã, Zetsu có hai mã nguồn. Không dùng số dòng để đặt số nhân vật phải vẽ. [40 dòng chưa tìm thấy mẫu riêng](../../tai-nguyen/nhan-vat/DOI-CHIEU-101.md) chỉ thuộc danh sách cũ.
- Trường jutsu lẫn thông tin game, truyện và các thời kỳ khác. Đã bỏ HTML, nhiều dòng không phải tên, nhãn riêng manga hoặc tiểu thuyết và một số mục rõ ràng ngoài phạm vi. Gộp trùng tên sau khi bỏ nhãn Anime only. Vẫn cần kiểm từng từ khóa, tách biến thể, loại nguồn sai. Không lấy 1.153 trừ 128 để tính số chiêu còn thiếu.
- Bảng thú dựa vào loài, nhãn triệu hồi, [danh mục vĩ thú](https://dattebayo-api.onrender.com/tailed-beasts) và hai trường hợp Aho Bird, Tonton. Còn thiếu đầu mối như Enma, quạ của Itachi, các thú khổng lồ không có mốc tập trong dữ liệu. Rà thêm đàn côn trùng, thú đưa tin, thú đồng hành, thú hoang, biến hình, vật triệu hồi vô tri và sinh vật điện ảnh. Không biến mọi sinh vật thành thú ký giao ước.
- V1–V9 ứng với số đuôi trong [luật hiện hành](../../game/luat/thu.js). V10 dành để tra Thập Vĩ riêng. Zero-Tails ở nhánh phim. Chưa có quyết định thêm hai trường hợp này vào hệ thống mượn sức.

**Khi kiểm một tập**, ghi mã tập, thời điểm hoặc đoạn tóm tắt, mã D hoặc tên tạm, dạng xuất hiện, thuật, thú, người sử dụng, kết quả và liên kết bằng chứng vào [báo cáo](../../quan-ly/TEST_REPORT.md). Cập nhật từng cột bằng mã bằng chứng. Nếu không thấy mục nào, ghi phạm vi đã kiểm. Đối chiếu tiếp với [danh sách sản xuất](SAN-XUAT.md). Không dùng dữ liệu truyện để tự động thay luật game.

Kiểm ngoại tuyến từ gốc kho bằng `python3 kiem-thu/kiem-nguon.py` với Python và Node. Bộ kiểm so khóa, quan hệ tập, hồ sơ, hiệu ứng, âm, mốc luật và giới hạn ô thú. Không xác nhận đúng nội dung phim hoặc quyền phân phối.
