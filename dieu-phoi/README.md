# Điều phối ba AI

| AI | Vai | Mẫu chủ dự án chọn | Chạy bằng |
|---|---|---|---|
| ChatGPT | **Tổng chỉ huy**, chia việc, duyệt mã, nghiệm thu | Astra 6.3 mức cao | ứng dụng ChatGPT trên máy, hoặc `codex exec` ở chế độ chỉ đọc |
| Claude Code | Triển khai theo lệnh tổng chỉ huy | theo phiên đang mở | phiên đang mở |
| Google AI | Nghiên cứu, phản biện, ra đề kiểm | Neon | `agy -p`, bản thay cho Gemini CLI với tài khoản cá nhân |

```powershell
.\goi.ps1 codex  de-bai.md tra-loi.md
.\goi.ps1 google de-bai.md tra-loi.md
```

- Hai AI chỉ đọc kho rồi trả lời ra tệp. Chỉ Claude Code ghi tệp, nên không có hai bên sửa cùng một chỗ.
- Tổng chỉ huy quyết cách làm, thứ tự, người làm và điều kiện đạt. Không đổi [điều chủ dự án đã chọn](../game/QUYET-DINH.md), không tự mua, phát hành, xoá dữ liệu.
- Câu trả lời rỗng tính là hỏng, câu trả lời cũ vẫn được giữ. Google AI trả rỗng khi nó thử chạy lệnh mà không được phép, nên đề bài luôn dặn không chạy lệnh.
- Không dùng cờ bỏ qua hỏi quyền của bất kỳ AI nào. Không đưa khoá, mật khẩu, thư điện tử vào đề bài.
- Đề bài và câu trả lời thô để ngoài kho. Kết luận ghi vào tài liệu của phần việc, ví dụ [phân thân](../godot/PHAN-THAN.md).
