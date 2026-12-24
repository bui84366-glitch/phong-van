# Lưu từng mốc mà vẫn khôi phục được

**Trước khi sửa** xem `git status -sb`, `git remote -v`, `git log -1 --oneline`. Dùng kho công khai bui84366-glitch/phong-van, nhánh codex/phoi-hop-game. Khi kết nối được, chạy `git fetch origin` và so hai đầu bằng `git log --oneline --left-right origin/codex/phoi-hop-game...HEAD`. Nếu bên trái có mốc riêng, giữ cả hai, đối chiếu trước khi ghép. Không ghi đè nhánh.

| Nên lưu trong kho | Để ngoài kho |
|---|---|
| Đầu vào gốc được phép, nguồn chỉnh sửa, tệp game cần đọc, bảng mô tả ô ảnh, phông kèm giấy phép | Bản xuất ZIP của cả dự án, bản sao thư mục Git, bộ nhớ đệm, thư viện cài lại được |
| Tài liệu quyết định, bằng chứng thử đã bỏ dữ liệu riêng, danh mục SHA-256 | Mật khẩu, khóa ký, cấu hình tài khoản, dữ liệu người chơi, phiên làm việc riêng |
| Tệp có đúng một nơi quản lý, liên kết từ mục lục | Bản ghép từ nhiều tệp đã lưu đủ mà không có phân tích bổ sung |

**Sau một việc nhỏ** rà tệp mới, cập nhật sáu báo cáo theo [quy tắc](../AGENTS.md). Chọn tên tệp cụ thể bằng `git add --`. Kiểm tra cả tệp bị bỏ qua bằng `git status --short --ignored` và `git check-ignore -v`. Quy tắc bỏ qua không che bí mật đã được Git theo dõi. Đọc phần thay đổi, đặc biệt đường dẫn, dữ liệu riêng và quyền phát hành trước khi commit.

```sh
python3 kiem-thu/kiem-tra-ban-giao.py --lap-danh-muc
git add -- kiem-thu/danh-muc.sha256
git diff --cached --stat
git diff --cached --check
python3 kiem-thu/kiem-tra-ban-giao.py
```

Commit có mô tả riêng, thử trên bản sao sạch và ZIP theo [hướng dẫn](README.md), rồi đẩy từng mốc ngay. So mã đầy đủ bằng hai lệnh cuối.

```sh
git push origin HEAD:refs/heads/codex/phoi-hop-game
git rev-parse HEAD
git ls-remote origin refs/heads/codex/phoi-hop-game
```

**Khi mất kết nối** giữ commit ở máy và tạo bản sao lịch sử ngoài kho. Có thể kiểm tra và khôi phục ở thư mục trống như sau.

```sh
git bundle create ../phong-van.bundle refs/heads/codex/phoi-hop-game
git bundle verify ../phong-van.bundle
git clone -b codex/phoi-hop-game ../phong-van.bundle ../phong-van-khoi-phuc
```

Bản sao từ bundle có origin là đường dẫn tệp. Kiểm tra rồi đặt lại bằng `git remote set-url origin https://github.com/bui84366-glitch/phong-van.git` trong bản vừa khôi phục. Khi có mạng, kiểm lại lịch sử hai phía. Chỉ khi đầu GitHub là tổ tiên của HEAD mới đẩy tiếp các commit còn thiếu theo thứ tự cũ đến mới. Nếu cần lưu lại từng mốc, thay HEAD ở lệnh đẩy bằng từng mã đầy đủ và xác nhận sau mỗi lần. Không đẩy main hoặc ép ghi. Giữ bundle trong nơi riêng tư vì có cả lịch sử. ZIP chỉ chứa một mốc.

**Tài nguyên lớn** theo dõi dung lượng, thời gian tải và tốc độ tăng của lịch sử. Đánh giá Git LFS, hạn mức và chi phí khi cần trước khi đổi cách lưu. Hiện dùng Git thường. Không tự chuyển lịch sử hay mua dung lượng. Tệp văn bản dùng LF, định dạng ảnh, âm thanh, ZIP và phông được đánh dấu nhị phân. Nếu có tệp nguồn cần giữ nguyên từng byte, kiểm `git check-attr -a` và mã băm trước và sau khi lấy lại.

Đã tra tài liệu chính thức ngày 24/12/2026 về [cách đặt README và liên kết tương đối](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes), [quy tắc bỏ qua](https://docs.github.com/en/get-started/git-basics/ignoring-files), [tệp lớn](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github) và [git bundle](https://git-scm.com/docs/git-bundle). GitHub cảnh báo khi tệp lớn hơn 50 MiB và chặn tệp thường lớn hơn 100 MiB. Bộ ảnh 05 đã có trong Git với kích thước 63,34 MiB. Giữ nguyên bản gốc này, không đưa thêm ZIP của từng lần bàn giao vào kho. Lưu nguồn thay đổi riêng và tạo gói theo mốc khi cần tải.
