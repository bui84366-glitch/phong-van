# Phong Vân · Từ cơ bản đến nâng cao

[Quyết định ngày 26/12 · 26 việc bổ sung và 6 ca kiểm đề xuất](08-CHOT-BO-SUNG.md)

[249 việc và 10 mốc bàn giao kỹ thuật](README.md) · [Tra nguồn phim](../../tai-lieu/ra-soat/README.md) · [Tài nguyên từng bộ](../../tai-lieu/ra-soat/SAN-XUAT.md) · [Kết quả kiểm](../TEST_REPORT.md)

**Ưu tiên đầu tiên là một buổi học chơi liền mạch.** Người mới vào Làng Lá, gặp thầy Bạch Mộc, làm quen bốn bạn, đánh mộc nhân, cộng điểm và tiếp tục sau khi thoát. Giữ Hạ Phong B, sân B18 và tỷ lệ đã duyệt. Chưa có bằng chứng hoàn thành mốc sản phẩm V0.1.

12 giai đoạn dưới đây chia trách nhiệm theo phần game. Bảng phiên bản ở dưới xác định lúc nào người chơi nhận được một bản thử. Các mã cũ vẫn là nơi ghi kết quả duy nhất. Mỗi mã có một nhóm chính, được kiểm lại khi cần. Rà phim xuyên suốt, thử web từ buổi đầu và thử hai máy ngay khi một trận lưu được.

## 12 giai đoạn

| Giai đoạn | Mã phụ trách | Kết quả cần kiểm |
|---|---|---|
| 01 · Nền móng | K01–K02, A01–A02, M01–M04, Q01, Q10, X01–X03, X27 | Mở đúng cảnh, dựng lại được bản web, giữ hồ sơ cũ. Tra từ mã vai đến nguồn hình và quyền sử dụng. |
| 02 · Nhân vật và điều khiển | A03–A12, U01–U05, U08–U10, H01–H02, S02–S03, S09, X04, X12, X17 | Tạo người, đi, nhảy, chọn đích, đổi ô thuật trên phím và cảm ứng. So năm làng, 18 tộc, lớp tóc và trang phục. |
| 03 · Chiến đấu | S01, S04–S08, S18, X05, X08, X13–X16 | Cùng đầu vào cho kết quả đúng luật. Thử hụt, trúng, né, ngắt, thiếu chakra, hết hồi và nhận đòn đồng thời. So 128 mã và từng cấp. |
| 04 · Học viện | K03–K10, H03–H17, T01–T09, M05, X18 | Nối bài lá sau mộc nhân. Tốt nghiệp, nhận băng một lần, lập tổ và qua cầu. Thi học thuật theo kỳ riêng, kiểm nhiều người cùng N12. |
| 05 · Thế giới | S13–S14, M08, X06, X19 | Đi hai chiều qua cổng, có điểm hồi, va chạm và lối về. Sau tuyến mẫu, đối chiếu đủ năm làng. |
| 06 · Vật phẩm và kinh tế | U07, S23–S30, X22 | Nhặt, mặc, tháo, dùng, nâng, bán, ký gửi. Thử túi đầy, hết tiền và giao dịch đang dở. |
| 07 · Quái, trùm và sinh vật | S19–S22, X23 | Kiểm theo mã từng đối thủ, bốn kỹ năng mỗi loài giao ước và chín trường hợp mượn sức. Đối chiếu thú nền, vật gọi và Thập Vĩ riêng. |
| 08 · Nhiệm vụ và hành trình | U06, S10, S15–S17, S34, M06–M07, M09–M10, P01–P38, B01–B09, D01–D10, X07, X11, X20 | Qua từng cổng truyện với hồ sơ không nạp. Có đường thử lại, phần thưởng duy nhất và lối về sau kết thúc. B theo dõi riêng, D là đề xuất. |
| 09 · Chơi chung | N01–N20, M11–M14, X09, X28 | Hai người thấy cùng mục tiêu, mất mạng rồi trở lại không nhân đồ. Mở rộng sang tổ, kỳ thi, giao dịch và nhiều khu. |
| 10 · Hoạt động nâng cao | S11–S12, S31–S33, G01–G06, X21, X24–X25, X29 | Kiểm lên hạng, rời làng, lịch hoạt động và tự luyện qua lần khởi động lại. G vẫn hoãn theo TH-16. |
| 11 · Chất lượng | Q02–Q09, Q11–Q16, X26 | Đo trên thiết bị đích, thử độc lập, phân biệt tải giả với người thật. Kiểm dữ liệu riêng, phục hồi và khả năng đọc cảnh đông. |
| 12 · Phát hành và vận hành | M15–M16, R01–R10, X10, X30–X32 | Kiểm quyền từng tệp, trực hỗ trợ, cảnh báo, thử kín, sửa lỗi và diễn tập quay lui. Chỉ mở sau phê duyệt. |

## Mười phiên bản sản phẩm

Đây là đích thử, độc lập với số kỹ thuật 0.43.x. Tiếp tục giữ các phép kiểm đã đạt ở bản trước. Bản thử phải kèm mã Git, nền tảng, lỗi còn mở và bằng chứng theo [mẫu bàn giao](README.md).

| Mốc | Người kiểm cần thực hiện được |
|---|---|
| V0.1 | Mở đúng lớp, thoát ở hai bạn và chín đòn, vào lại đúng trạng thái, đánh đủ mười, báo thầy hai lần chỉ nhận điểm một lần. Ghi riêng Windows và web. |
| V0.2 | Học đến tốt nghiệp, trượt rồi thi lại, nhận băng, gặp tổ. Dùng bạn máy ở nơi luật cho phép và ghi rõ. |
| V0.3 | Qua P01A–C tại một làng, hoàn tất S34 gồm qua khu, đánh, nhặt, mặc, về trả và tải lại. |
| V0.4 | Hai máy cùng làm nhiệm vụ và trao đổi đồ thử. Ngắt đúng khi xác nhận, so sổ hai bên sau khi nối lại. |
| V0.5 | Đi lại giữa năm làng, kiểm 18 tộc, điều kiện nhận việc, thầy, tên, thoại và lối vào riêng. |
| V0.6 | Dùng đúng thuật theo điều kiện mở, phân biệt tám dấu gọi, kiểm gục và gọi lại, thử từng trạng thái vĩ thú. |
| V0.7 | Có bằng chứng cho cả 38 mốc gồm tuyến chính, phụ, săn, sách và hậu chiến. Hoàn tất rồi tiếp tục trong thế giới. |
| V0.8 | Chạy hoạt động liên làng, tổ chức, lịch sự kiện và xếp hạng. Thử tình huống thiếu người, lệch giờ và nhận thưởng lặp. |
| V0.9 | Kiểm thiết bị, tải, kinh tế, quyền, hồ sơ và quay lui trên gói ứng viên. Không còn lỗi chặn chơi, sai quyền, mất hoặc nhân dữ liệu. |
| V1.0 | Đối chiếu từng cam kết với bằng chứng. Công khai phạm vi còn hoãn, có bản ổn định để phục hồi và người trực. Chủ dự án quyết định mở. |

## Kiểm độ sát phim và độ đầy đủ

1. **Phạm vi.** Tra riêng 220 tập Naruto và 500 tập Shippuden. Đánh dấu mạch chính, ngoại truyện, hồi tưởng và giả định. [Mười phim cùng các tập đặc biệt](../../tai-lieu/PHIM-VA-NGOAI-TRUYEN.md) cần kiểm riêng với tuyến TV. Loại Boruto theo phạm vi đã chốt.
2. **Theo tập.** Trong [720 dòng](../../tai-lieu/ra-soat/tap.csv), kiểm ba cột người, thuật và thú độc lập. Rà cả vai phụ, bí danh, tuổi, dạng biến đổi, đòn phối hợp, vật gọi và thú nền. Ghi thêm địa điểm, tổ chức, vật phẩm, thứ tự sự kiện và điều kiện học ở phiếu cùng tập. Nếu không có đối tượng thì ghi phạm vi đã xem và kết luận không thấy. Chưa kiểm đủ thì giữ Chờ.
3. **Theo vai.** So quan hệ thầy trò, tổ, làng, thời điểm sở hữu năng lực và giới hạn sử dụng. Mốc ra mắt một người không chứng minh người đó đã biết mọi thuật. Gộp tên trùng theo mã, giữ các dạng cần hành vi khác nhau. Chỉ chốt khi đã giải quyết nguồn mâu thuẫn.
4. **Theo game.** Mỗi dòng đã xác minh cần một quyết định có lý do gồm dùng trong cảnh nào, dùng chung, chờ làm hoặc ngoài phạm vi. Ghi rõ điểm thay đổi để cân bằng. Tham khảo [NRO](../../tai-lieu/NRO.md) về thao tác, nhịp luyện và giao tiếp. Giữ nội dung và tạo hình riêng của Phong Vân. Tài sản đưa vào bản phát hành phải có căn cứ sử dụng.
5. **Theo bằng chứng.** Theo dõi riêng số cột đã rà trên 2.160, số nội dung có quyết định, số tài nguyên đã duyệt và số ca chơi đạt. Chỉ kết luận đủ TV khi đã rà đủ ba cột từng tập và xử lý các mục bỏ sót. Chỉ kết luận đủ game khi mọi mục bắt buộc đã qua thử trong cảnh. Không lấy số lượng từ khóa làm tổng số thuật của phim.

Ví dụ [N57](https://naruto-official.com/en/anime/naruto1/list/01_281) xác nhận hành động gọi cóc. Trong Phong Vân, thử mốc P03 với giao ước hợp lệ, dấu gọi cóc và lệnh thu hồi. P03 là quyết định của game. Chưa thể đóng cả ba cột N57 chỉ từ một tóm tắt.

## Công cụ cần có theo thứ tự sử dụng

| Khi nào | Đầu ra và cách thử |
|---|---|
| Trước V0.1 · phiên bản, tài nguyên | M02, M04, M08. Dựng lại từ bản sạch, tra được ảnh, âm và nguồn từng mã. So ba hồ sơ cũ trước và sau nâng cấp. |
| V0.1–V0.2 · hướng dẫn, thông báo | K09, U06, M03. Người mới tìm được đích. Khi lỗi lưu hoặc thiếu điều kiện phải biết cách tiếp tục. |
| Trước V0.3 · soạn nhiệm vụ, bản đồ | M06, S13–S15. Thử đổi một đích bằng dữ liệu, phát hiện cổng cụt, thiếu người giao hoặc thiếu điểm hồi trước khi xuất. |
| Từ V0.3 · cân bằng, nhật ký | S01, S28, M09, M12. So hai hồ sơ cùng đầu vào, lần theo một lần nhận đồ đến đúng nguồn. Không lưu thông tin riêng trong kho. |
| Trước V0.4 · quản trị, khôi phục | N05, N13, Q15–Q16. Tài khoản thử chỉ thấy đúng dữ liệu được phép. Phục hồi bản sao, đối soát đồ và ghi thời gian. Lặp ở quy mô lớn trước V0.9. |

## Tám câu hỏi trước khi đánh dấu đạt

1. Có đúng quyết định đã duyệt và điều kiện mở không?
2. Nguồn nào xác nhận chi tiết này, phần nào là luật game?
3. Đủ hình, âm, biến thể và quyền cho phạm vi thử chưa?
4. Đã chạy trong đúng cảnh và đúng bản xuất chưa?
5. Người mới có hiểu mục tiêu và cách sửa sai không?
6. Sau thoát, tải lại, mất mạng hoặc thử lại, trạng thái có đúng không?
7. Những ca cũ nào đã chạy lại và kết quả thế nào?
8. Đã lưu mã bản, bước thử, kết quả và bằng chứng lên GitHub chưa?

Ghi lý do nếu một câu không áp dụng. Codex tổng hợp nguồn, tài nguyên và phiên bản. Claude phụ trách phần triển khai đã giao. Người kiểm độc lập xác minh trên bản sạch. Nếu lỗi mất hồ sơ, nhân đồ hoặc kẹt nhiệm vụ, dừng mở rộng và thử lại ca lỗi trước.
