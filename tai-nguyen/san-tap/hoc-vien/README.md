# Sáu đối tượng học viện

Dùng trực tiếp 24 PNG nhóm 05 do chủ dự án cung cấp trong [bộ 25/12](../../anh-phong-van-25-12/README.md). Không cần xuất lại ảnh. Tên khớp nhóm HV trong [quai.js](../../../game/luat/quai.js).

Trong dự án Godot 4, giữ cấu trúc thư mục dưới đây. Chỉ cần chép 05-009 đến 05-028 và 05-041 đến 05-044 vào thư mục ảnh nếu chưa có. Gán tres cho AnimatedSprite2D, tắt centered, đặt offset (-192, -304). Nâng vị trí nút dơi theo độ cao bay.

- res://tai-nguyen/anh-phong-van-25-12/
- res://tai-nguyen/san-tap/hoc-vien/

| Tệp | Trạng thái và chuỗi xem thử |
|---|---|
| [Lợn rừng](lon-rung.tres), [cáo](cao-rung.tres), [lợn nanh dài](lon-nanh.tres), [dơi](doi-dem.tres) | dung, bao-don, danh, trung-don. tan-cong phát báo đòn → đánh → đứng |
| [Mộc nhân](moc-nhan.tres) | dung, rung-phai, rung-trai, vo. rung lắc hai phía rồi đứng |
| [Mộc xoay](moc-xoay.tres) | dung, bao-don, xoay-a, xoay-b. xoay lặp hai khung đến khi đổi trạng thái |

Tốc độ 8 khung/giây chỉ để xem thử. Trong trận hãy chọn từng tư thế theo sự kiện của luật, tránh phát báo đòn hai lần.
