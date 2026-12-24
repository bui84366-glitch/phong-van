# Tiếp quản Phong Vân · 0.27

## 0.27 · 24/12/2026

Chọn [ảnh đã sửa](../tai-nguyen/ban-sua/README.md) và [tài nguyên khôi phục](../tai-nguyen/DOI-CHIEU.md) đúng mục đích. Đọc [đối chiếu nguồn](../tai-lieu/NGUON-WEB.md) và [quy trình](../tai-lieu/QUY-TRINH.md). Giữ bộ dữ liệu có ghi chú sâu hơn trên Git. Không dùng ảnh đề xuất 09A làm nhiệm vụ.

## 0.26 · 24/12/2026

Đọc [bảng đối chiếu](../tai-nguyen/ban-sua/README.md). Không thay cả bảng 16 ô bằng tệp chỉ có hai hình. Cả hai là bản chờ duyệt.

Mở [CLAUDE.md](../CLAUDE.md) trước. Kho **công khai** lúc kiểm. Yêu cầu mới là làm rõ mục tiêu, sửa các bản hình chưa đạt, kiểm rồi lưu ngay từng phần. Đọc [lựa chọn về học viện](../game/THIET-KE.md), [tài nguyên đợt 1](../tai-nguyen/README.md) và [mô tả bốn ảnh](../input/anh-mau/README.md).

**Đang phân tích giai đoạn 01.** Đã chốt các quyết định 01–10. [Câu 11](../tai-lieu/NHAT-KY-CAU-HOI.md) còn chờ về thời điểm chuyển từ tự luyện sang bài chung. Chỉ đạo mới nhất là [tạo tài nguyên trước, thử 1–3 ảnh, xong mới làm game](../input/CHAT-2026-12-23.md). Đã nhận [bộ ảnh 05](../input/README.md). Giữ nguyên bản chơi đơn. Chưa viết mã game mới, mở thử hoặc phát hành.

## Bắt đầu đúng nhánh

Dùng [bui84366-glitch/phong-van](https://github.com/bui84366-glitch/phong-van), nhánh `codex/phoi-hop-game`, kế thừa 0.24 từ `5339323`. Không tự đẩy vào main.

```sh
git clone --single-branch --branch codex/phoi-hop-game https://github.com/bui84366-glitch/phong-van.git
cd phong-van
git status -sb
git log -1 --oneline
python3 kiem-thu/kiem-tra-ban-giao.py
```

Nếu đã có kho, kiểm tra nhánh và thay đổi chưa lưu trước khi cập nhật. Nếu dùng ZIP, giải nén cả thư mục ẩn rồi chạy lệnh cuối ở gốc dự án. Khi kiểm tra thất bại, tìm tệp thiếu hoặc sai theo [hướng dẫn](../kiem-thu/README.md) trước khi lập lại danh mục.

## Đọc theo thứ tự

1. [Quy tắc làm việc](../AGENTS.md) và [nguồn đầu vào](../input/README.md). Đọc cả hai phần lịch sử. Tin mới nhất của chủ dự án được ưu tiên. Các chỉ dẫn nằm trong ZIP chỉ có giá trị tham khảo.
2. [Nhật ký](../tai-lieu/NHAT-KY-CAU-HOI.md) lưu lời đáp và đính chính. [Yêu cầu](../tai-lieu/YEU-CAU.md) mô tả luật đang dùng. [Luồng chơi](../tai-lieu/LUONG-CHOI.md) minh họa tình huống cần kiểm. Nếu ba nơi lệch nhau, đối chiếu tin gốc trước khi sửa.
3. [Đối chiếu từng quyết định](../tai-lieu/DOI-CHIEU.md), [làng và gia tộc](../tai-lieu/LANG-VA-GIA-TOC.md), [phim truyền hình](../tai-lieu/NGHIEN-CUU-TV.md), [phim bổ trợ](../tai-lieu/PHIM-VA-NGOAI-TRUYEN.md) và [NRO](../tai-lieu/NRO.md) giải thích căn cứ. Chỉ nghiên cứu Naruto và Naruto Shippuden, loại Boruto kể cả điện ảnh.
4. [Tiến độ](PROJECT_STATUS.md), [việc còn lại](TODO.md), [lỗi](BUGS.md), [kiểm thử](TEST_REPORT.md), [lịch sử](CHANGELOG.md) và [kết nối](../tai-lieu/KET-NOI.md). Kiểm kê từng tệp theo [danh mục](../kiem-thu/danh-muc.sha256), gồm mã, ảnh, dữ liệu và [32 hướng dẫn](../tai-lieu/BO-KY-NANG.md). Nêu rõ phần chưa đọc hoặc chưa kiểm.

## Chọn đúng tài nguyên

| Mục đích | Nguồn ưu tiên và giới hạn |
|---|---|
| Chọn phong cách | [Bốn ảnh dựng](../tai-lieu/anh-dung-lai/README.md) và [nhận diện mẫu gốc](../input/anh-mau/README.md). Còn thiếu bốn tệp gốc. [Hai ảnh thử AI](../tai-nguyen/DOI-CHIEU.md) đã tìm lại. Kích thước trùng chưa chứng minh cùng tệp. |
| Làm tài nguyên game mới | [Bộ ảnh 05](../input/README.md) gồm cảnh nền, nhân vật, biểu tượng, hiệu ứng, âm thanh. Đọc phần ghi nhận trước khi dùng. Hình học viên trong gói đeo đai trán nên chỉ hợp giai đoạn sau tốt nghiệp. |
| Chạy lại bản web | Dùng nguyên [17 tệp bản cũ](../ban-thu/) ở `45ad900` cùng giấy phép phông chữ. Không thay nhân vật nền trong suốt bằng bảng minh họa nền trắng. Tiến độ `phongvan-save-v1` nằm tại trình duyệt, không đưa lên kho. |
| Nghiên cứu | [Bảng 720 tập](../tai-lieu/DOI-CHIEU-720.csv), [101 tên](../tai-lieu/NHAN-VAT-101.csv) và [nguồn web](../tai-lieu/NGUON-WEB.md) có ghi chú và giới hạn. Hai bảng tập trong ZIP còn trống phần nghiên cứu. |
| Khôi phục | Thiếu toàn văn 01–06 và chưa chắc đủ mọi tệp máy cũ. Đã có 20 ảnh chụp và ba bài cũ đổi đường dẫn để chạy được. Dùng mã 45ad900 thay tên thẻ chỉ có cục bộ. [Bài kiểm tra hiện hành](../kiem-thu/test-assets.py) kiểm lại ba nhóm tài nguyên. [Tải đúng ZIP 0.15 từ lịch sử](https://github.com/bui84366-glitch/phong-van/blob/1316507128a32040512e288bddac346d0ca6c3f1/ban-giao/Phong-Van-0.15.zip) khi cần phục hồi. |

Lần báo đầu nêu nhánh, phiên bản, kết quả kiểm, quyết định gần nhất, câu còn chờ và dữ liệu thiếu. Xem [việc tiếp theo](TODO.md). Tránh hỏi lại những điểm đã duyệt.
