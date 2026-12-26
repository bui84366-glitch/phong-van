# 08 · Phạm vi đã chốt và những rủi ro cần kiểm

[Toàn bộ kế hoạch](README.md) · [12 giai đoạn](TU-CO-BAN-DEN-NANG-CAO.md) · [Quyết định cụ thể](../../game/QUYET-DINH.md) · [Bằng chứng](../TEST_REPORT.md)

Ngày 26/12/2026, chủ dự án chốt các đề xuất đã trao đổi. X01–X26 ghi phần bổ sung và cụ thể hóa các việc cũ. X27–X32 là sáu phép kiểm mới do Codex đề xuất sau khi rà, chưa phải quyết định thêm tính năng hay chi phí. Khi cùng kiểm một chức năng, dùng chung bằng chứng và ghi các mã liên quan.

**Trước mắt** · K01–K10 và M01–M04 vẫn dẫn tới V0.1. Làm X01–X03 trên dữ liệu buổi đầu. Kiểm X27 trước khi chia sẻ bản web. Để sản xuất thế giới và công cụ nâng cao theo các mốc tương ứng. Không chờ hoàn tất việc rà phim mới thử lớp học.

## Nền móng, dữ liệu và công cụ

Claude phụ trách mã kỹ thuật, Codex giữ quy chuẩn, sổ tài nguyên, báo cáo và bản ghép. Người kiểm độc lập thử trên bản sạch. Chủ dự án duyệt chi phí, phạm vi mở và điều kiện phát hành.

- [x] X01 · Trước M05, vẽ luồng từ thao tác → luật → đổi trạng thái → lưu → phản hồi trên màn hình. Dùng đòn thứ chín và trả bài để kiểm. Ghi dữ liệu nào chỉ hiển thị, dữ liệu nào máy chủ xác nhận khi có mạng theo N01. [Kiểm thiết kế và mô hình](../TEST_REPORT.md#043100--26122026)
- [x] X02 · Cùng N03, lập sơ đồ quan hệ tài khoản, nhân vật, làng, tộc, nhiệm vụ, thuật, túi, vật phẩm độc bản, tổ và lịch sử giao dịch. Ghi khóa, chủ sở hữu, giá trị mặc định, phiên bản và thời hạn lưu. Thử từ chối món đồ không chủ, thưởng trùng và tham chiếu sai sau nâng cấp. [Kiểm thiết kế và mô hình](../TEST_REPORT.md#043100--26122026)
- [x] X03 · Tạo bảng tiến độ lấy trực tiếp từ mã kế hoạch và sổ tệp. Lọc theo phiên bản, người phụ trách, lỗi, lý do chờ, nguồn và bằng chứng. Hiện số thiếu, nháp, thử, đã ghép và đã duyệt từng bộ. Không tính ô trống là đã xong. So mẫu với A03 và K06. [Kiểm bảng](../TEST_REPORT.md#043101--26122026)
- [ ] X04 · Trình quản lý nhân vật nối hồ sơ, biệt danh, làng, trang phục, tuổi, biểu cảm, lớp vũ khí và bộ động tác. Xem hai hướng ở cỡ chơi, báo sai tên, trùng tệp, viền đục và lệch chân. Thử 08 và 46 cùng năm mẫu chuẩn.
- [ ] X05 · Trình quản lý thuật nối điều kiện học, cấp, kết ấn, chakra, nhịp, vùng trúng, động tác, hiệu ứng, âm, trạng thái và đối sách. Chạy lại một ca trúng, hụt, bị ngắt và đổi biến thể. So với luật và phòng nghe.
- [ ] X06 · Trình tạo bản đồ đặt lớp nền, va chạm, cổng, điểm hồi, NPC, quái và vật tương tác. Lưu, mở lại và xuất bản thử. Báo cổng cụt, điểm hồi nằm trong tường và mã hình không tồn tại trước khi ghép.
- [ ] X07 · Trình tạo nhiệm vụ cho phép sửa thoại, điều kiện, nhánh sai, thưởng và lối làm lại bằng dữ liệu. Tạo một bài mẫu, kiểm vòng khóa, người giao bị thiếu và trả hai lần theo M06.
- [ ] X08 · Công cụ cân bằng chạy cùng đầu vào theo làng, tộc, cấp, đồ, thuật và đội hình. Ghi sát thương, thời gian thắng, thời gian luyện và tiền tiêu. So PvE, PvP, người miễn phí và người có đồ mua. Kiểm người không nạp vẫn có đường đạt sức mạnh tối đa, rà cả vòng quay và xác suất trước khi mở.
- [ ] X09 · Trước N06, mô tả máy chủ, làng, bản đồ, khu, chỗ trống và bàn giao quyền khi chuyển khu. Đo từ hai máy tới nhiều khu. Tách chi phí máy, lưu trữ, băng thông, nhật ký và sao lưu ở tải thường và giờ cao điểm. Ghi trần, cảnh báo và cách dừng theo N02, R03.
- [ ] X10 · Công cụ quản trị dùng dữ liệu giả để tra giao dịch, xử lý yêu cầu hỗ trợ, sự kiện và phục hồi. Phân vai xem, sửa và duyệt. Thử quyền bị từ chối, truy lại ai thay đổi gì và đối soát trước sau khi khôi phục. Che dữ liệu cá nhân theo Q16.

## Nhân vật, chiến đấu và trải nghiệm

- [ ] X11 · Theo dòng thời gian, ghi tuổi, ngoại hình, quan hệ gia đình, đồng đội, thầy trò, đối thủ và thời điểm đổi dạng. Thử hồi tưởng rồi về hiện tại, đúng ngoại hình và không mang năng lực tương lai về quá khứ. Quan hệ cốt truyện tách khỏi G01–G06.
- [ ] X12 · So thiên phú, tính chất chakra, giới hạn cơ thể, độ thành thạo, thức tỉnh và các hướng y thuật, thể thuật, ảo thuật. Tách điểm cơ bản, trang bị, sức mượn và trạng thái tạm. Đổi hai bộ đồ khi hết hiệu lực, đăng nhập lại và so từng thành phần.
- [ ] X13 · Thử đánh ở độ cao khác nhau, trên không, trên cây, chạy tường, mặt nước và dưới nước. Kiểm tầm, vật cản, va chạm, chuyển địa hình giữa đòn và điểm hồi. Ghi riêng các chuyển động còn thiếu.
- [ ] X14 · Kiểm ngắt kết ấn, khắc chế hệ, giải ảo thuật, cảm nhận chakra, ẩn thân, truy dấu, trúng độc, choáng và khóa chiêu tạm thời. Mỗi trạng thái cần dấu hiệu khi tắt tiếng, thời hạn, cách giải và kết quả khi vào lại.
- [ ] X15 · Thử đòn phối hợp hai rồi ba người. Với tình huống nước và điện, ghi vùng tác động, thứ tự, cách né, người chịu sát thương và đóng góp. Thử một người rời giữa đòn. Dùng ví dụ này làm ca thiết kế, chưa ấn định hệ số.
- [ ] X16 · Kiểm đối thủ biết né, phối hợp, cứu đồng đội hoặc rút lui theo vai. Thử khi mất mục tiêu, đường bị chặn hoặc không còn đồng đội. Mỗi loại có tín hiệu và hành vi phân biệt được khi che tên.
- [ ] X17 · Cho đổi vị trí nút, mức đồ họa thấp, vừa, cao và ẩn bớt hiệu ứng người khác. Lưu thiết lập rồi đổi màn hình. Luôn đọc được đòn nguy hiểm, nhân vật chính và mục tiêu. Đo lại với đông người và phân thân.
- [ ] X18 · Hướng dẫn lần đầu và tóm tắt khi quay lại sau thời gian nghỉ. Thử thư, thông báo nhiệm vụ, vật phẩm, sự kiện, mất mạng và tự lưu. Khi mất mạng chỉ báo đã lưu sau xác nhận, vào lại từ mốc bền gần nhất. Không tặng lại quà đã nhận.

## Đời sống, thế giới và nội dung dài hạn

- [ ] X19 · Mỗi làng có học viện, bệnh viện, cửa hàng, nhà dân, trụ sở, khu luyện và lối đi. Lập lịch NPC theo giờ thật. Kiểm ngày đêm, thời tiết, lối ẩn, thay đổi địa hình, cây đổ, đá vỡ và tái thiết sau tấn công. Không để hỏng đường nhiệm vụ.
- [ ] X20 · Thử cứu người, hộ tống, do thám, xâm nhập, phòng thủ, nhiệm vụ tộc, bí cảnh và việc phát sinh theo tình hình thế giới. Ghi điều kiện cá nhân hoặc tổ, lối thoát khi thiếu người và cách tìm manh mối cho nhiệm vụ bí mật.
- [ ] X21 · Kiểm quan hệ liên làng, ngoại giao, danh vọng, truy nã, phản làng và bảo vệ người mới. Thử hai làng chênh dân số, kiểm cơ hội làm nhiệm vụ của làng ít người. Giữ quyền chọn làng. Trưởng làng do bầu theo mùa, không tự lên theo sức mạnh.
- [ ] X22 · Thử nghề phụ, thu thập, chế tạo, nấu ăn, nhà riêng và trang trí. Kiểm đổi bộ đồ, mất nguyên liệu, túi đầy, cất rương, ký gửi và thu hồi. Đo tiền sinh ra và tiêu đi, phát hiện nguồn tạo tiền lặp.
- [ ] X23 · Phân loại thú thường, hoang, đồng hành, triệu hồi, đưa tin, linh thú, vĩ thú và sinh vật đặc biệt. Ghi nơi sống, hành vi, giao ước, nuôi dưỡng, tiến hóa, hợp sức và phong ấn ở nhóm phù hợp. Thử người giữ sức mạnh nghỉ dài, hết hạn khi ngoại tuyến và trả quyền đúng một lần.
- [ ] X24 · Hoàn thiện sổ tay thế giới, quan hệ bạn bè và đối thủ, bộ sưu tập, danh hiệu, thành tựu cá nhân, tổ, làng và lịch sử chiến thắng đầu tiên. Thử hòa cùng thời điểm, đổi tên và ẩn thông tin cá nhân.
- [ ] X25 · Kiểm đại hội, xếp hạng theo lĩnh vực, xem trận và phát lại, tổ chức, săn chung, chiến tranh lãnh thổ, sự kiện theo tiến trình máy chủ và mục tiêu hậu truyện. Thử người chơi đơn, tổ đội, mùa mới và người quay lại. Không để người xem tác động trận đấu.
- [ ] X26 · Lập phiếu từng bộ theo [quy trình sản xuất](../../tai-lieu/ra-soat/SAN-XUAT.md). Kiểm biểu cảm, sinh hoạt, cõng và cứu người, truyền chakra, phối hợp, thời tiết, nội thất, vật nhiệm vụ, âm bước chân từng nền, trạng thái, màn phụ và hồi sinh. Ghi kích thước, số khung, nhịp, điểm neo, dung lượng, nguồn, quyền và cảnh sử dụng. Chỉ bổ sung sau khi tra bộ dùng chung.

## Sáu rủi ro phát hiện khi rà thêm

Các mục này là ca kiểm đề xuất. Không tự chọn ngân sách, nhà cung cấp, thời hạn dữ liệu hay chính sách tiền thật.

- [ ] X27 · Trước chia sẻ web, dựng từ mã Git sạch và thử trên địa chỉ thử với bộ nhớ có và không được phép. Giả lập trình duyệt giữ mã cũ nhưng nhận tệp dữ liệu mới. Phải phát hiện bản lệch, tải lại an toàn, không ghi đè hồ sơ.
- [ ] X28 · Trước N04, thử khách chơi trên máy dùng chung rồi liên kết nhầm tài khoản đã có nhân vật. Cho hủy và khôi phục. Không tự gộp, ghi đè, lộ hồ sơ hoặc nhân đôi đồ. Chốt cách giải quyết xung đột trước mở tài khoản thật.
- [ ] X29 · Trước N19, thử đồng hồ thiết bị sai, đổi múi giờ, dừng máy đúng giao ngày và chạy lại tác vụ theo lịch. Máy chủ quyết định mốc thưởng, tự luyện, bầu cử và hết hạn. Mỗi kỳ chỉ ghi một kết quả.
- [ ] X30 · Trước R05, ghi mục tiêu thời gian phục hồi và mức mất dữ liệu tối đa được duyệt. Thử khôi phục trên môi trường tách biệt khi bản sao gần nhất hỏng. Đối soát cả tài khoản, nhiệm vụ, vật độc bản và giao dịch trước khi cho vào lại.
- [ ] X31 · Nếu bật thanh toán, thử môi trường giả lập với giao dịch chờ, báo thành công lặp, hoàn tiền sau khi đã tiêu và mất mạng lúc nhận. Đối soát sổ tiền, đồ và hỗ trợ khiếu nại. Chưa mở thu tiền thật.
- [ ] X32 · Trước R06, kiểm gói xuất chỉ chứa tệp đủ quyền, loại tài liệu nghiên cứu, công cụ nội bộ, khóa và hồ sơ thử. So danh sách gói với R01, chạy lại trên máy sạch không có thư mục nguồn. Một tài sản chưa rõ quyền phải được báo trước khi công bố.

## Cách ra quyết định khi kiểm

Giữ tám câu hỏi [nghiệm thu](TU-CO-BAN-DEN-NANG-CAO.md). Khi xem đề xuất mới, ghi thêm mức phù hợp với thế giới ninja và nhập vai chung, trải nghiệm quan sát được, chi phí bảo trì, cách mở rộng và tác động tới phần đã đạt. Một ý tưởng được duyệt vẫn cần phép thử. Tính năng ảnh hưởng tài khoản, tài sản, chi phí hay phát hành cần kiểm đúng điều kiện quản lý hiện hành.
