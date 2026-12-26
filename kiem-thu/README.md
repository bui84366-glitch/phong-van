# Kiểm tra Phong Vân tại máy

[Luồng lưu thưởng X01, mô hình X02 và cách tái hiện LH01](DU-LIEU-BUOI-DAU.md)

## Đối chiếu nhân vật A01

Chạy từ gốc dự án với Node.js và Python 3 có Pillow. Các lệnh này chỉ đọc dữ liệu.

```sh
node kiem-thu/doi-chieu-vai.cjs
python3 kiem-thu/kiem-nhan-vat.py
python3 kiem-thu/kiem-khung.py
```

1. Kiểm tên, mã, nơi, tên thầy và bạn của năm làng, 50 tên sân HTML và Godot với [bảng 117 mẫu](../tai-nguyen/nhan-vat/README.md). Khi đổi luật có chủ ý, so nguồn rồi chạy `node kiem-thu/doi-chieu-vai.cjs --ghi` để cập nhật cột mã. Xem lại thay đổi trong Git, đặc biệt tên có nhiều vai.
2. Kiểm bộ B18 đã lưu, hồ sơ, kích thước nguồn, PNG liên kết, khung đứng, hàng chân và trùng điểm ảnh. Mẫu 51–60 đang dùng nguồn nền đục. Khi duyệt bản tách nền mới, cập nhật [sổ kiểm](../tai-nguyen/nhan-vat/KIEM-01-117.md) và điều kiện kiểm cùng lần.
3. So từng ô trong ba bảng ảnh sân luyện với các khung rời. Các phép kiểm này không xét độ đẹp, quyền phát hành hay chuyển động trong trận.

## Kiểm sân B18 và năm mẫu chuẩn A02

Chạy `python3 kiem-thu/test-b18.py` với Playwright và Chromium như ở phần kiểm tài nguyên bên dưới. Dùng biến môi trường `CHROMIUM_PATH` nếu cần chọn tệp chạy. Lệnh dùng cổng tạm trên 127.0.0.1 và không thay đổi thư mục game. Muốn lưu sáu ảnh màu và đơn sắc thì thêm `--anh` và đường dẫn thư mục mới ngoài kho.

Phép kiểm mở đủ 12 nhóm ảnh, so 50 tên và đường dẫn gốc, kiểm ẩn tên, bỏ màu, chiều ngang, lớp che mộc nhân và dấu chọn khi về chế độ tập. Mở [ảnh màu](bang-chung/b18-093-mau.png) và [ảnh nhỏ bỏ màu](bang-chung/b18-093-don-sac.png) để kiểm bằng mắt. Xem [kết quả và giới hạn](../quan-ly/TEST_REPORT.md#04393--26122026).

## Lưu giữa buổi trên 36 hồ sơ thử

Dùng Godot 4.7.2. Từ thư mục gốc trên Linux, chạy hai lệnh sau. Chỉ chạy dòng thứ hai khi nhập dự án không có lỗi.

```sh
godot --headless --path godot --import
godot --headless --path godot --script "$PWD/kiem-thu/kiem-luu.gd"
```

Trên PowerShell, nếu lệnh Godot đã có trong PATH, thay đường dẫn tệp ở lệnh thứ hai bằng `(Resolve-Path .\kiem-thu\kiem-luu.gd).Path`. Chưa kiểm trên Windows.

[Bài thử](kiem-luu.gd) dùng thư mục tạm riêng. Với mỗi tộc và lựa chọn nam, nữ, ghi rồi đọc lại sau hai bạn, báo thầy, chín đòn và hai lượt lưu sau khi cộng điểm. Kiểm khách không tính, nhận thưởng một lần, giới hạn mười đòn và không chi quá số dư. Kết quả mong đợi là 36 hồ sơ, 0 lỗi. Đây là kiểm tầng dữ liệu. [K04–K07](../quan-ly/ke-hoach/01-BUOI-HOC.md) còn cần người thao tác thật, thoát hẳn ứng dụng và thử lại.

## Kiểm kế hoạch khi bàn giao

Lệnh kiểm bàn giao bên dưới so bảng số lượng với các trang trong [kế hoạch](../quan-ly/ke-hoach/README.md). Kiểm mã liên tục, không trùng và khớp nguồn 38 mốc P cùng 19 mục D/B. Mục đã đánh dấu cần có liên kết tới mục báo cáo, ảnh kiểm hoặc đường dẫn ghi rõ “Bằng chứng”. Kiểm cả ảnh nhúng bằng thẻ HTML trong Markdown. Đối chiếu bằng mắt và trên thiết bị thật vẫn cần ghi riêng.

## Cập nhật mục lục GitHub trước khi lập danh mục bảo toàn

Từ gốc kho, đưa đúng các tệp mới và thay đổi đã rà vào Git bằng git add. Chạy lần lượt các lệnh sau. Dừng nếu có lỗi.

```sh
python3 kiem-thu/muc-luc.py --ghi
git add quan-ly/tra-cuu
python3 kiem-thu/muc-luc.py
python3 kiem-thu/kiem-tra-ban-giao.py --lap-danh-muc
git add kiem-thu/danh-muc.sha256
git diff --cached --check
python3 kiem-thu/kiem-tra-ban-giao.py
```

Trên ZIP đã giải nén, chỉ chạy hai lệnh Python không có tùy chọn. Mục lục đọc tên từ Git hoặc danh mục SHA-256 trong ZIP. Tiêu đề và chú thích đầu tệp giúp tra cứu, không xác nhận tính năng đã chạy. Khi đổi liên hệ giữa các phần, cập nhật [bản đồ](../quan-ly/BAN-DO.md) bằng tay.

## Kiểm bản web cũ

[Lưu từng mốc và khôi phục](LUU-GIT.md) · [Kết quả theo phiên bản](../quan-ly/TEST_REPORT.md)

Chạy từ gốc dự án. Các lệnh mô phỏng đã được thử với Node.js 24.22.3. Không cần tải thư viện npm.

```sh
node kiem-thu/test-battle.js
node kiem-thu/test-battle-edges.js
git diff --exit-code 45ad900 -- ban-thu
```

Bài thứ nhất in 25 lượt đạt bảng thưởng và dừng bằng lỗi nếu một lượt không đạt. Bài thứ hai kiểm tra các tình huống biên và in PASS khi vượt qua. Bản sao hai bài thử có sẵn chỉ đổi đường dẫn đọc tệp sang `ban-thu/`. Chúng nạp trực tiếp ba tệp cục bộ data, game và tick để mô phỏng. Chỉ chạy trên mã đã tin cậy. Đặt lại trạng thái bằng cách chạy tiến trình mới.

## Ba bài kiểm tra tài nguyên

[test-assets.py](test-assets.py) viết lại ba phép kiểm từng nằm ngoài kho. Cần Python 3, Playwright và Chromium. Nếu chưa có, có thể cài trong môi trường Python riêng. Bỏ qua lệnh cài Chromium nếu đã có lệnh `chromium` trên máy.

```sh
python3 -m pip install playwright
python3 -m playwright install chromium
python3 kiem-thu/test-assets.py
```

Bài thử tự mở máy chủ tạm chỉ trên `127.0.0.1`, dùng hồ sơ Chromium mới ở 1366×768 rồi đóng. Khi đạt, cả ba dòng đều có PASS và lệnh trả mã 0. Lỗi trang, tài nguyên tải thất bại hoặc HTTP từ 400 trở lên cũng khiến bài thử thất bại.

| Mã | Phép kiểm | Giới hạn |
|---|---|---|
| ICON | Giải mã 32 PNG do pixelIcon tạo, kiểm kích thước 32×32, có điểm ảnh hiển thị và không trùng nhau. | Danh sách tên cố định theo bản chơi đơn. Chưa đánh giá mức dễ nhận biết. |
| ENEMY | Vẽ 7 loại × 5 trạng thái × 8 thời điểm ở chiều cao 55 trên canvas 200×200. Mỗi lượt cần ít nhất 500 điểm ảnh có alpha khác 0, đặt thấp hơn mức tối thiểu 565 đã đo ở mốc 0.13. | Trạng thái gục dùng một tư thế cố định. 280 lượt vẽ có thể có khung lặp. |
| AUDIO | Đo tín hiệu Web Audio ở nhánh song song với đầu ra. Thử bật, giả lập ẩn rồi hiện trang, tải lại khi bật và sau khi tắt. | Chỉ kiểm tra tín hiệu và trạng thái trình duyệt. Chưa đánh giá chất lượng âm thanh, loa hay chế độ chạy nền trên điện thoại. |

## Kiểm tra âm thanh, biểu tượng và quái

Ba bài dưới đây mở Chromium riêng, không cần khởi động máy chủ. Môi trường đã kiểm chứng trên Linux gồm Python 3.12.14 với gói `playwright` 1.62.0, Node.js 24.22.3 với gói npm `playwright` 1.62.1 và Chromium 156.0.8078.79. Hai gói Playwright là hai thư viện riêng. Cần có cả hai để chạy đủ ba bài. Không chạy Python với tùy chọn `-O` vì sẽ bỏ qua các lệnh kiểm tra `assert`.

Chương trình mặc định dùng `/usr/bin/chromium`. Nếu trình duyệt nằm ở nơi khác, đặt biến môi trường `CHROMIUM_PATH` thành đường dẫn đến tệp thực thi. Ví dụ trong Bash trên máy đã có các thư viện và trình duyệt, chạy lần lượt

```sh
export CHROMIUM_PATH=/usr/bin/chromium
python3 kiem-thu/test_audio.py
python3 kiem-thu/icons.py
node kiem-thu/check-enemies.js
```

| Bài | Cách đọc kết quả |
|---|---|
| [Âm thanh](test_audio.py) | Kiểm tra trạng thái trước tương tác, bật, tắt, bật lại và giả lập ẩn, hiện trang. Gọi lần lượt 17 hiệu ứng. Đỉnh tín hiệu hỗn hợp lúc đo phải lớn hơn 0 và nhỏ hơn 1, danh sách lỗi trang phải trống. Bài thử in thêm đỉnh và mức hiệu dụng RMS của hai đoạn nhạc dựng ngoại tuyến. Các số này dùng để đối chiếu, chưa đánh giá chất lượng nghe của từng âm thanh. |
| [Biểu tượng](icons.py) | Mong đợi 27 ảnh PNG khác nhau, cùng tên cho cùng dữ liệu, kích thước gốc 32 × 32. Từng ảnh được giải mã khi đặt chiều rộng 96, 48, 32, 24 và 20 pixel. Cần xem ảnh nếu muốn đánh giá độ rõ. |
| [Quái và mộc nhân](check-enemies.js) | Mong đợi `All frames pass`. Kiểm tra 7 đối tượng × 5 trạng thái × 8 thời điểm. Mỗi mẫu cần ít nhất 150 điểm ảnh có độ đục khác 0. Thời gian vẽ thêm 28.000 lượt phụ thuộc vào máy. Muốn đánh giá tốc độ khung hình của trò chơi phải đo khi chơi thực tế. |

Hai bài đồ họa mặc định chỉ in kết quả. Để lưu ảnh xem trước, thêm đường dẫn PNG mới làm tham số đầu tiên, ví dụ `python3 kiem-thu/icons.py ../icons.png` hoặc `node kiem-thu/check-enemies.js ../enemy-walk.png`. Thư mục đích cần có sẵn. Nếu tệp đã tồn tại, lệnh báo lỗi và giữ nguyên tệp đó. Ảnh quái chỉ minh họa trạng thái di chuyển.

Bài biểu tượng cũ đo 27 mục. Dùng thêm [bài tổng hợp](test-assets.py) để kiểm đủ 32. Hai công cụ cũ [run.py](luu-tru/run.py) và [enemy-preview.js](luu-tru/enemy-preview.js) lưu nguyên bản để tra cách chụp. Chúng giả định cấu trúc thư mục, cổng máy và tên tệp đầu ra cũ, có thể ghi đè ảnh. Không dùng hai tệp lưu trữ này trong bộ kiểm mặc định.

## Kiểm tra tự động buổi đầu của bản cũ

Chạy `python3 kiem-thu/test-buoi-dau.py` với Python 3, Playwright và Chromium như trên. Mỗi kích thước dùng hồ sơ mới. Ca thử mở túi và hồ sơ, kiểm tràn ngang, đi theo nhiệm vụ, chọn Thủy, chờ đánh đủ 5/5, tải lại trước khi nhận thưởng và hai lần sau đó. Cần đủ ba dòng PASS. Hai khung nhỏ giả lập chạm, chưa đo thao tác trên máy thật. Các con số và cách nhận băng trán chỉ áp dụng cho bản cũ.

Để kiểm riêng bộ luật **mới**, xem [lệnh Node 24](../game/README.md).

## Kiểm tra trình duyệt bằng tay

Dùng hồ sơ trình duyệt thử riêng, tránh thay đổi tiến độ đang chơi. Từ thư mục gốc, mở máy chủ nội bộ với `python3 -m http.server 4173 --bind 127.0.0.1 --directory ban-thu`, vào `http://127.0.0.1:4173/`. Dừng máy chủ bằng Ctrl+C sau khi thử. Có thể dùng cổng trống khác.

1. Đặt khung 1366×768. Mở sổ nhiệm vụ, tới gặp thầy, chọn Thủy, nhận băng trán, hoàn thành Buổi tập đầu tiên.
2. Khi hiển thị kết quả 5/5, tải lại trang. Kiểm tra bảng thưởng còn mở, nhận thưởng, đóng bảng kế tiếp và tải lại. Đối chiếu hệ, bước truyện, vàng, ngọc và kinh nghiệm.
3. Bật giả lập cảm ứng. Ở 390×844 rồi 844×390, mở và đóng túi, hồ sơ. Kiểm tra khả năng cuộn, tránh tràn ngang và theo dõi lỗi trang.
4. Ghi nhận đây là luồng cũ. Trước khi nghiệm thu sản phẩm mới, dùng riêng [các ca Q01–Q06](../tai-lieu/LUONG-CHOI.md).

## Ghi nhận kết quả

Mỗi mục của [bản ghi](ket-qua-0.12.json) đối chiếu với [khuôn dữ liệu](game-test-record.schema.json). Sáu trường gồm mã ca, phiên bản, phạm vi, kết quả, bằng chứng và giới hạn. Dùng pass cho đạt, fail cho không đạt, blocked cho bị chặn, not_run cho chưa chạy. Báo cáo đọc bằng tiếng Việt ở [TEST_REPORT](../quan-ly/TEST_REPORT.md). Khuôn chỉ kiểm tra cấu trúc, không chứng minh ca đã chạy.

## Kiểm tra gói bàn giao ngoại tuyến

Sau khi tải nhánh làm việc hoặc giải nén ZIP, kiểm tra thư mục ẩn `.agents/skills/` vẫn nằm trong gói. Từ gốc dự án, chạy lệnh này với Python 3.8 trở lên. Khi dùng ZIP chỉ cần thư viện chuẩn, không cần Git hay kết nối mạng.

```sh
python3 kiem-thu/kiem-tra-ban-giao.py
```

Lệnh trả mã 0 và in PASS khi có đủ sáu báo cáo, ba tài liệu gốc, 17 tệp bản thử và bốn PNG dựng lại đúng kích thước. Lệnh còn đối chiếu 32 kỹ năng với bảng phân công, kiểm tra các đường dẫn Markdown trực tiếp trong kho, [38 phần truyện](../tai-lieu/arcs.json) phủ liên tục 220 và 500 tập, [720 tập](../tai-lieu/tap-phim.json) có số thứ tự và URL nguồn không trùng, cùng [nhật ký câu hỏi](../tai-lieu/NHAT-KY-CAU-HOI.md). Nhật ký cần các mục đánh số liên tiếp từ 01, ít nhất tới 10, mỗi mục có câu hỏi, trả lời, trạng thái và căn cứ. Khi chưa có quyết định, ghi rõ đang chờ trong trường tương ứng.

Nếu thấy FAIL, kiểm tra mục được báo rồi chạy lại. Bài này chỉ đọc đầu tệp PNG và đích tệp hoặc thư mục trong liên kết. Chưa kiểm tra điểm ảnh, neo trong trang, nguồn mạng, tính đúng của câu trả lời hay khả năng chạy game.

### Kiểm kê tệp mỗi lần bàn giao

Tệp `kiem-thu/danh-muc.sha256` ghi từng tệp Git, trừ chính danh mục. Kiểm tra mặc định ở trên so từng tệp với mã đã lưu. Trong bản ZIP đã giải nén chỉ cần Python. Nếu ở trong kho có thư mục .git, lệnh dùng thêm Git để so danh sách theo dõi. Thay đổi xuống dòng cũng có thể làm khác mã. Dùng bản ZIP từ commit để đối chiếu trước khi kết luận mất tệp.

**Khi nhận bản sao** — Luôn chạy kiểm tra mặc định trước. Nếu thiếu hoặc sai tệp, đối chiếu với commit bàn giao và khôi phục đúng bản. Không lập lại danh mục để che lỗi.

**Khi đóng mốc mới** — Rà tệp chưa theo dõi và bị bỏ qua, lưu riêng bản gốc được phép cùng nguồn gốc, ghi rõ phần thiếu. Dùng `git add` cho từng đường dẫn cần bàn giao, kiểm tra danh sách và nội dung đã chọn. Từ gốc kho, sau khi không còn thay đổi ngoài phần đã chọn trên tệp đang được Git theo dõi, chạy các lệnh sau.

```sh
python3 kiem-thu/kiem-tra-ban-giao.py --lap-danh-muc
git add kiem-thu/danh-muc.sha256
git diff --cached --check
python3 kiem-thu/kiem-tra-ban-giao.py
```

Lập ZIP bằng `git archive` từ đúng commit, giữ thư mục ẩn .agents. Thử lại lệnh mặc định sau khi giải nén và so với bản Git. Danh mục giúp nhận biết thiếu hoặc đổi nội dung kể từ lúc lập. Không chứng minh nguồn gốc, không phát hiện điều chưa từng được ghi và không thay thế bản sao lưu.

## Bảng tiến độ X03

[Xem bản đã lưu](../quan-ly/ke-hoach/TIEN-DO.md). Chạy ở gốc kho, dùng Python 3. Mỗi bộ lọc tìm chuỗi con, có thể dùng nhiều bộ lọc cùng lúc. Lọc việc không làm đổi tổng kho hình.

```sh
python3 kiem-thu/tien-do.py --ma A03
python3 kiem-thu/tien-do.py --phien-ban V0.1 --nguoi Claude --loi LH01
python3 kiem-thu/tien-do.py --cho Windows --nguon 01-BUOI --trang-thai Mở
python3 kiem-thu/tien-do.py --bang-chung TEST_REPORT
python3 kiem-thu/tien-do.py > quan-ly/ke-hoach/TIEN-DO.md
```

Chạy dòng cuối sau khi cập nhật danh sách và báo cáo, trước khi lập mục lục. Dữ liệu trạng thái lấy từ tám trang kế hoạch. Người phụ trách và lý do chờ dùng phân công nhóm cùng ghi chú trong tien-do.py, cập nhật khi đổi người hoặc xử lý lỗi. Chưa gán là chưa ghi thông tin riêng. Dùng kiểm-nguồn qua lệnh `python3 kiem-thu/kiem-nguon.py` để so sổ hình với tệp.
