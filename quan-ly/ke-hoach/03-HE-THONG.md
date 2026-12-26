# 03 · Từ sân tập tới thế giới có nhiệm vụ

[Tra vai, thuật và thú theo tập](../../tai-lieu/ra-soat/README.md) · [Bộ tài nguyên còn thiếu](../../tai-lieu/ra-soat/SAN-XUAT.md)

[Kế hoạch](README.md) · [Học viện](02-HOC-VIEN.md) · [14 hệ thống](../../game/KE-HOACH.md#mười-bốn-hệ-thống) · [Luật đã chọn](../../game/QUYET-DINH.md) · [Tiếp theo, truyện](04-HANH-TRINH.md)

Chín tệp [mô phỏng JavaScript](../../game/luat/) cho kết quả để đối chiếu. Claude kiểm ca mẫu trên cả mô phỏng lẫn Godot rồi giải thích chênh lệch. Đồ, chế độ theo giờ, bản đồ và nhiệm vụ còn có phần mới nằm trên giấy. Hội nhóm và luật dùng chung kiểm tiếp ở [phần mạng](05-CHOI-CHUNG.md).

**Cách làm** · Bắt đầu bằng một tuyến đi và về, một chiến đấu và một phần thưởng. Chỉ mở rộng sang các mã khác khi đã lưu và tải lại được. Số lượng và tỉ lệ trong bản đề xuất vẫn cần kiểm chứng. Mỗi mục nhiều mã làm lần lượt từng nhóm, ghi mã còn thiếu trong TODO.

## Đi, đánh và tiến bộ

- [ ] S01 · Tạo bộ ca cùng đầu vào, cấp, trang bị và mục tiêu cho hai bản. Ghi tọa độ, máu, chakra, thưởng mong đợi và kết quả thực tế. Chọn mốc chuẩn khi hai bản khác nhau.
- [ ] S02 · Kiểm đi, nhảy thấp và cao, thả phím, xuyên bậc từ dưới, tụt bậc, bám mép và né sát vách. Không rơi ra ngoài hoặc bị kẹt khi đổi cảnh.
- [ ] S03 · Thử leo cây, chạy tường và đi trên nước trước khi học, sau khi học và khi hết chakra. Trở lại chỗ an toàn sau khi rơi.
- [ ] S04 · Chạy đánh thường, chọn mục tiêu, đỡ, né, trúng và ngã. Hết tầm hoặc mục tiêu đã ngã thì đòn không trừ máu. Một lần hạ chỉ ghi công một lần.
- [ ] S05 · So [phân thân bóng](../../godot/PHAN-THAN.md) từ hai tới tám bóng. Thử tự đánh, tan khi trúng, đổi chỗ và gọi đòn chung. Người thật tự di chuyển, J mới lao theo. Chỉ mình thấy dấu riêng.
- [ ] S06 · Kiểm từng vai 31–40 theo [thiết kế đòn riêng](../../game/CHIEN-DAU-TUNG-NHAN-VAT.md). So tín hiệu ra đòn, khoảng trúng và hồi chiêu giữa sân HTML và Godot.
- [ ] S07 · Lập bảng cho 128 thuật, bảy cấp mỗi thuật. Thử cấp đầu, tối đa, nâng thiếu điểm, thời gian hồi, tốn chakra và đổi ô khi đang dùng. Ghi thuật chưa có chuyển động riêng.
- [ ] S08 · Với [TH-01](../../game/he-thong/THUAT-VA-TRANG-BI.md), thử thuật dạy được, bí thuật, huyết kế, tuyệt kỹ cá nhân, thuật gắn vũ khí và đồ nguyên bản. Mua quyển không tạo huyết kế. Mất quyền giữ vũ khí thì mất quyền kích hoạt liên quan.
- [ ] S09 · Kiểm cả năm làng và 18 gia tộc. Ghi kỹ năng, điều kiện và cái giá của từng tộc. So nhân vật trùng vai, khác nguồn gốc.
- [ ] S10 · So 22 nấc sức mạnh với 38 mốc truyện. Ghi thời gian luyện, lần thua và nguồn điểm từng nấc. Thử đường chơi miễn phí qua mỗi cửa.
- [ ] S11 · Chạy thử lên hạng, thi Trung nhẫn, nhận hệ thứ hai, biến hình và cứu người. Tách phần thưởng thăng hạng khỏi HV-03. Không mở khóa chỉ bằng xem lại cảnh.
- [ ] S12 · Kiểm nhánh rời làng, quay về, truy đuổi, điều kiện năng lực mắt và ấn nguyền theo luật đã chốt. Thử khi không đủ điều kiện và sau khi bị hạ. Không mất nhầm hồ sơ.

## Đi tới nơi, làm việc, quay về

- [ ] S13 · Vẽ bảng nối cổng làng → đường đi → nơi làm việc → cổng về. Ghi địa hình, ngày đêm, vùng an toàn, điểm hồi sinh và yêu cầu mở khóa. Không có lối đi một chiều ngoài dự kiến.
- [ ] S14 · Chuyển qua lại hai khu, thoát đúng lúc qua cổng và quay về. Lưu đúng khu, tọa độ hợp lệ và mục tiêu đang làm. Thử đường bị khóa và hủy tự đi.
- [ ] S15 · Giao một nhiệm vụ có người giao, mục tiêu, thu thập và trả bài. Nhận lại, làm sai nơi, túi đầy và gửi lại kết quả đều không nhân đôi quà.
- [ ] S16 · Thử một nhiệm vụ trong làng và một nhiệm vụ liên làng với điều kiện cử đi. Sai cấp, sai làng hoặc thiếu đồng đội hiện rõ cách tiếp tục.
- [ ] S17 · Lập từng dòng cho 22 chặng nhiệm vụ, ghi mã P liên quan, điều kiện, bước nhận, trả, thất bại và lối đi ít người. Đánh giá đề xuất tám bước mỗi chặng, tránh ép truyện phụ thành bắt buộc.
- [ ] S18 · Đối chiếu Nội Lực, Cảm nhận và Chakra chung trong truyện với luật hiện có. Có nguồn nhận, nơi tiêu và bài thử trước khi dùng để khóa đường.
- [ ] S19 · Thử một quái thường, một đầu đàn rồi rà đủ 132 mã quái theo nơi xuất hiện. Kiểm khoảng đuổi, quay về, hồi sinh, rơi đồ, chênh lệch ngày đêm.
- [ ] S20 · Thử một trùm có dấu báo, thời cơ phản công và đường thua. Rà từng mã trong 43 trùm với nơi ra, mánh riêng, hồi sinh bất ngờ và ghi công.
- [ ] S21 · Rà tám loài triệu hồi theo giao ước, gọi, hết lượt, rời trận và mở lại. Tránh tính thú triệu hồi là người chơi thật.
- [ ] S22 · Rà chín vĩ thú. Mô phỏng nhận, giữ, bị săn và hết hạn ba ngày. Phải kiểm lại quyền mang duy nhất trên máy chủ ở N14.

## Đồ, kinh tế và lịch hoạt động

- [ ] S23 · Thử nhặt, chia, gộp, dùng, cất rương, lấy lại và hủy với túi gần đầy. Đếm tổng trước và sau. Thử mất kết nối khi đang chuyển đồ.
- [ ] S24 · Mặc và tháo băng trán, áo, quần, găng, giày, túi nhẫn cụ và bùa. Mỗi món đổi đúng lớp hình và chỉ số, giữ lại sau khi tải.
- [ ] S25 · Hiện tỉ lệ và cảnh báo trước nâng. Dùng đồ thử để ép thành công, thất bại dưới cấp 5 và nguy cơ vỡ từ cấp 5. Hủy xác nhận không trừ đá. Chốt cách tính cấp ở ranh giới trước khi dùng tài sản thật.
- [ ] S26 · Kiểm khảm đá, giới hạn lỗ, tháo và lời thề Nhẫn Đạo. Không cộng hiệu ứng hai lần sau khi đổi đồ hoặc khởi động.
- [ ] S27 · Thử nhà riêng, nấu cơm, mì, hồi phục và rương. Lưu đúng số lượng, không dùng được món đã hết. Gắn với nút cơm trên sân.
- [ ] S28 · Ghi sổ từng khoản tiền, ngọc, nguồn miễn phí và nơi tiêu. Giao dịch thiếu số dư phải thất bại trọn vẹn. Chưa bật nạp tiền hoặc quay thưởng.
- [ ] S29 · Thử ký gửi, mua, hủy và hết hạn bằng dữ liệu mẫu. Cấm bán món bị hạn chế theo nguồn gốc. Khi hai người mua cùng lúc, kiểm lại trên máy chủ.
- [ ] S30 · Đối chiếu từng bộ báu vật, điều kiện đủ bộ và quyền lựa chọn. Thử thiếu một món, dùng đủ bộ và gửi lại yêu cầu. Ghi quà đúng một lần.
- [ ] S31 · Dùng đồng hồ thử qua ngày, tuần và tháng. Kiểm giao việc hằng ngày, tuần, cảnh đêm, lịch thi và sự kiện chồng giờ. Đổi giờ máy người chơi không phát lại quà.
- [ ] S32 · Kiểm đăng ký tự luyện với thầy. So thời gian rời game dưới, đúng và trên 30 phút, trường hợp chưa đăng ký và đăng nhập lại liên tiếp.
- [ ] S33 · Mở thử từng hoạt động theo lịch đã duyệt, gồm luyện với thầy, xếp hạng, đại hội, tranh báu, hang, doanh trại, tranh đất, gọi trùm cũ, đại chiến và đêm trăng. Ghi giờ, điều kiện, lối thoát và thưởng từng hoạt động.
- [ ] S34 · Chạy một vòng từ nhận việc → qua khu → dùng thuật → hạ quái → nhặt và mặc đồ → về trả. Khởi động lại giữa từng bước. Hồ sơ, túi, điểm và thế giới phải khớp trước khi mở rộng.
