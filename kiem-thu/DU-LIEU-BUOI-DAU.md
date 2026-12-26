# V0.1 · Ai ghi tiến độ và khi nào được báo thưởng

[X01 và X02](../quan-ly/ke-hoach/08-CHOT-BO-SUNG.md) · [Cảnh](../godot/canh/buoi_hoc.gd) · [Luật trúng](../godot/luat/tran.gd) · [Hồ sơ](../godot/luat/ho_so.gd) · [Bài thử cảnh](kiem-tra-moc.gd)

## X01 · Từ đòn thứ chín đến lúc trả bài

| Thao tác | Quyết định hiện tại | Dữ liệu bền và phản hồi |
|---|---|---|
| Đánh | Tran.danh_trung phát sự kiện trung. Cảnh gọi _su_kien. Bấm nút hoặc chọn mục tiêu chưa đủ. | Dáng đánh, số sát thương và bụi chỉ để hiển thị. |
| Trúng lần 9 | Khi buoc là danh-moc, HoSo.su tăng danh từ 8 lên 9. Hàm trả false vì chưa đổi bước. | Cảnh vẫn gọi _luu. Mở lại phải là danh-moc, 9, chỉ có bai-1. |
| Trúng lần 10 | Cùng sự kiện chuyển sang tra-moc. Đòn tiếp không tăng nữa. | Cảnh báo đủ đòn trước khi ghi. Mở lại phải chờ thầy, chưa cộng thưởng. |
| Kết thúc thoại | het_thoai gọi su với noi-thay. _thuong thêm bai-2 một lần, tăng sm và tn cùng 475 ở bản thử. | _luu ghi rồi đọc lại bản .moi, giữ bản tốt trước ở .cu. Khi thành công, mở cong-diem và báo thưởng. Lặp thoại không tăng điểm. |
| Cộng chỉ số | cong_diem kiểm số dư và trừ 20 + 10 × số lần đã cộng cùng chỉ số. | Lưu số dư, điểm đã tiêu và bước xong. Mở lại kiểm tổng đã chi cộng số dư bằng tổng thưởng. |

**Lỗi LH01 cần sửa trước V0.1** · Khi đích .moi không ghi được, _luu trả false và báo lỗi. het_thoai bỏ qua kết quả rồi ghi đè thông báo, mở cộng điểm. Trong RAM đã được thưởng, trên đĩa vẫn tra-moc. Chưa có bằng chứng nhân đôi thưởng.

**Bàn giao cho Claude** · Tạo bản ứng viên từ hồ sơ hợp lệ, áp sự kiện, ghi thành công rồi mới thay hồ sơ đang hiển thị và phát phản hồi. Nếu lỗi, giữ bước cũ và cho thử lại, không mở cộng điểm. Kiểm cùng nguyên tắc với mốc chín, đòn mười, làm quen và cộng chỉ số. Khi đã có máy chủ, máy khách chỉ gửi ý định. Máy chủ kiểm phiên, tầm, mục tiêu và bước, ghi tiến độ cùng thưởng trong một giao dịch, trả mã thao tác, phiên bản và số dư. Nếu mất phản hồi, tra lại mã cũ trước khi hiện kết quả. Hai máy không được tự quyết định điểm.

## X02 · Quan hệ thử trước khi chọn cơ sở dữ liệu

[Mô hình chạy trong RAM](kiem-du-lieu.py) dùng SQLite có sẵn trong Python. Đây là phép thử ràng buộc, chưa chọn nền tảng online. Hồ sơ Godot vẫn là JSON ban=1. Trường so đếm lượt ghi, không phải phiên bản cấu trúc.

- account → hero → quest và learned → skill. Một tài khoản có thể chứa nhiều dòng thử. Quyền tạo bao nhiêu nhân vật còn phụ thuộc luật. Khóa nhiệm vụ là người và mã bài. Đòn mặc định 0. Cấp thuật mặc định 1.
- village → clan → hero. Cặp tộc và làng phải có trong dữ liệu. party → hero, được phép chưa có tổ. Phiên bản nhân vật mặc định 1.
- hero → bag → relic. Túi thuộc một nhân vật. Cặp máy chủ và mã độc bản chỉ có một chủ. transfer ghi mã sự kiện, vật, bên giao và nhận. Chỉ đổi chủ cùng lúc với ghi sổ.
- quest → reward. Khóa sự kiện và cặp người với bài một lần đều duy nhất. Nhiệm vụ lặp phải có thêm kỳ trước khi áp dụng. Giá trị 475 chỉ là mẫu. Việc đủ điều kiện trả bài vẫn do luật quyết định.
- Dữ liệu thử tồn tại trong RAM đến hết tiến trình. Tệp của bài Godot đặt trong thư mục tạm. Dữ liệu thật phải chốt thời hạn theo Q16 trước khi thu thập. Khi đổi cấu trúc theo M04, thử nâng trên bản sao, kiểm khóa, hạng, tộc, điểm, đồ và chạy lại lần hai. Chưa kiểm di trú máy chủ thật.

## Chạy lại từ gốc dự án

```sh
python3 kiem-thu/kiem-du-lieu.py
godot --headless --path godot --import
godot --headless --path godot --script "$PWD/kiem-thu/kiem-luu.gd"
godot --headless --path godot --script "$PWD/kiem-thu/kiem-tra-moc.gd"
godot --headless --path godot --script "$PWD/kiem-thu/kiem-tra-moc.gd" -- --loi-ghi
```

Bài cảnh phát sự kiện trúng giả lập từ đòn chín, mở lại cảnh và gọi kết thúc thoại. Dòng cuối cố ý chặn ghi bằng một thư mục tạm. Mã 1 xác nhận LH01 còn tồn tại, mã 2 báo lỗi chuẩn bị hoặc sai tiến độ. Sau sửa, cả hai lần chạy phải đạt mã 0 và chỉ nhận thưởng một lần. Kiểm riêng thao tác thật trên Windows, web và tắt hẳn tiến trình.
