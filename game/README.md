# Thư mục game

**[Kế hoạch đang dùng](../quan-ly/ke-hoach/README.md)** · [Bảng kiểm 38 mốc](../quan-ly/ke-hoach/04-HANH-TRINH.md)

[Chín bài học](COT-TRUYEN.md) · [38 chặng](HANH-TRINH.md) · [Thi học thuật](he-thong/THI-HOC-THUAT.md) · [Phân loại thuật](he-thong/THUAT-VA-TRANG-BI.md) · [Bản đồ lỗi](../quan-ly/BAN-DO.md)

[Giao diện chức năng và thứ tự triển khai](GIAO-DIEN-CHUC-NANG.md)

**[Sân thử chiến đấu](san-thu/)** · [Lộ trình](LO-TRINH.md) · [Bản cũ](../ban-thu/). Công cụ web độc lập để so hình và thử luật. Bản chính nằm trong [Godot](../godot/).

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
| [tran.js](luat/tran.js) | Trận đấu 60 bước/giây, sát thương, trạng thái, gục và hồi phục |

## Kiểm

```sh
node --test --test-isolation=none "game/kiem-thu/*.test.js"
node game/kiem-thu/bang.js
```

Dùng Node.js 24 từ gốc kho. Lệnh đầu liệt kê từng ca. Kiểm cả dòng skipped. Thiếu tệp trận đấu sẽ báo lỗi. Lệnh sau ghi lại các bảng trong tài liệu theo luật, chạy khi đổi luật.
