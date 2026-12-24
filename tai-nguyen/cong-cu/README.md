# Công cụ làm hình

Chạy từ gốc dự án với Python 3, cần `pillow`, `numpy`, `scipy`. Các công cụ không sửa hay xoá hình gốc.

| Tệp | Việc |
|---|---|
| [cat_bang.py](cat_bang.py) | Cắt bảng nền trắng thành từng hình nền trong, giữ nguyên cỡ, đặt chân vào cùng một điểm. |
| [to_duyet.py](to_duyet.py) | Ghép nhiều hình thành một tờ để xem nhanh. Tham số: tệp ra, số cột, cỡ ô, các ảnh. |
| [tim_trung.py](tim_trung.py) | Tìm tệp trùng trong kho. Kèm tên tệp thì cho biết tệp đó đã có trong kho chưa. Chạy trước khi thêm ảnh mới. |
| [tach_nen_xanh.py](tach_nen_xanh.py) | Bỏ nền xanh lá, cắt từng mảnh rời của nhân vật. |
| [ghep_nhap.py](ghep_nhap.py) | Bản nháp ráp nhân vật từ mảnh rời, thử mười tư thế. Mới chạy với [bản nam ngày 23/12](../tram-gio-23-12/README.md). |

Lệnh đã cắt [16 tư thế học viên](../nhan-vat/hoc-vien/) từ [bảng gốc](../bang-goc/hoc-vien-16.png). Số trong `lo` là các khe hở trắng giữa tay, chân và tóc cần làm trong. Riêng `nem` về sau đã tách phi tiêu ra `phi-tieu.png`.

```sh
python tai-nguyen/cong-cu/cat_bang.py tai-nguyen/bang-goc/hoc-vien-16.png ra dung,chay-a,chay-qua,chay-b,nhay,dam,da,ne,nem,ket-an,ngoi-thien,trung-don,viet-bai,cui-chao,mung,kiet-suc 384 320 192 304 '{"lo":[[142,214,6],[219,233,10],[1072,148,6],[233,451,10],[1137,691,8],[179,1020,8],[581,1079,8]],"loToiDa":160,"baoLo":8,"neo":{"chay-b":"giua","nhay":"giua","mung":"giua"}}'
```
