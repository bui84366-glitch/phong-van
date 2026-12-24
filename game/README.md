# Thư mục game

**Chưa có màn chơi để mở.** Hiện có luật chơi viết bằng mã, bài kiểm và tài liệu. Muốn chơi thử thì có [bản cũ chơi đơn](../ban-thu/).

## Muốn biết gì thì mở tệp nào

| Muốn biết | Mở |
|---|---|
| Chủ dự án đã chọn những gì | [QUYET-DINH.md](QUYET-DINH.md), nguyên văn hỏi đáp ở [input](../input/CHAT-2026-12-24-LAM-GAME.md) |
| Đang tới đâu, còn gì | [KE-HOACH.md](KE-HOACH.md) |
| Game này là gì | [THIET-KE-TONG-THE.md](THIET-KE-TONG-THE.md) |
| Màn Học viện và phong cách hình | [THIET-KE.md](THIET-KE.md) |
| Chín bài ở Học viện | [COT-TRUYEN.md](COT-TRUYEN.md) |
| 38 chặng truyện, quái, trùm và thuật từng chặng | [HANH-TRINH.md](HANH-TRINH.md) |
| Nhánh phụ từ phim điện ảnh | [NGOAI-TRUYEN.md](NGOAI-TRUYEN.md) |
| Đi lại, đánh nhau, dùng thuật | [he-thong/DANH-NHAU.md](he-thong/DANH-NHAU.md) |
| Hình cần vẽ | [CAN-HINH.md](CAN-HINH.md) |
| Từng mốc đã làm gì | [NHAT-KY.md](NHAT-KY.md) |

## Luật chơi trong `luat/`

| Tệp | Nói về |
|---|---|
| `suc-manh.js` | Sức mạnh, tiềm năng, nhịp 22 chặng |
| `lang.js`, `nguoi.js` | Năm làng, mười tám gia tộc, nhân vật có tên |
| `thuat.js` | 128 thuật |
| `quai.js`, `thu.js` | Quái, trùm, thú triệu hồi, vĩ thú |
| `hang.js` | Hạng, kỳ thi, phản làng, Sharingan, biến hình, cứu người |
| `di-chuyen.js` | Người, quái, trùm đi lại |

## Kiểm

```sh
node --test game/kiem-thu/
node game/kiem-thu/bang.js
```

Lệnh đầu chạy mọi bài kiểm. Lệnh sau ghi lại các bảng trong tài liệu theo luật, chạy khi đổi luật.
