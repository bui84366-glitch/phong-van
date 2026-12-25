# Điều phối ba AI

## Quy trình áp dụng 25/12/2026

Đọc [bộ nhớ](../memory/handoff.md) trước. Dùng ngay sân Godot Phong Vân làm phép thử nhỏ. Không thêm máy chủ hoặc ứng dụng quản lý. Các mẫu bên dưới là lựa chọn của chủ dự án. Kiểm tra lại tên mẫu và hạn mức trên máy mỗi phiên.

1. Codex kiểm kho riêng tư, quyền ghi và đầu main. Chốt danh sách tệp trước khi giao. Dùng Git worktree tách riêng từ cùng mã, để thư mục có thay đổi dở nguyên trạng. Google đọc bản riêng. Giữ một bản triển khai duy nhất cho mỗi tệp.
2. Claude ở lam giữ luật, cảnh, hình và tiếng. Claude ở thư mục kiểm chỉ viết thu_hop_den.gd, kiem-godot.ps1, Choi.cmd. Google dùng Antigravity ở chế độ lập kế hoạch, đọc luật để ra đề trước khi xem kết quả. Codex ghi bộ nhớ và sáu báo cáo, chạy kiểm, duyệt, ghép và đẩy. Không yêu cầu AI khác đẩy.
3. Trước khi ghép, kiểm lại lệnh gọi, mã thoát, tệp thay đổi, nội dung và kết quả thực. Đề kiểm, câu trả lời không rỗng và bài kiểm đã chạy là ba mức khác nhau. Nếu hết hạn mức, lưu phần dở, dừng lượt trùng và bàn giao đúng tệp.
4. Chạy từ bản sạch, so mã GitHub, giải nén kiểm lại. Mở bản chơi thử ở thư mục khác. Khi cần quay lại, lấy bản đã kiểm theo mã Git vào thư mục trống, không đặt lại thư mục người khác đang dùng.

Đối chiếu ngày 25/12/2026 với [Git worktree](https://git-scm.com/docs/git-worktree), [GitHub REST](https://docs.github.com/en/rest/repos/repos#get-a-repository), [Claude Code](https://code.claude.com/docs/en/cli-reference), [Antigravity](https://antigravity.google/docs/cli) và [Godot](https://docs.godotengine.org/en/stable/tutorials/editor/command_line_tutorial.html). Xác minh trên máy bằng trạng thái Git, quyền kho, phiên Claude, danh sách mẫu và hạn mức Google. Không chuyển dịch vụ hoặc đặt mua. Tệp goi.ps1 bên dưới dành cho các lượt tham vấn. Khi Codex đang chỉ huy trực tiếp, không gọi thêm Codex.

## Cách gọi tham vấn

| AI | Vai | Mẫu chủ dự án chọn | Chạy bằng |
|---|---|---|---|
| ChatGPT | **Tổng chỉ huy**, chia việc, duyệt mã, nghiệm thu | Astra 6.3 mức cao | ứng dụng ChatGPT trên máy, hoặc `codex exec` ở chế độ chỉ đọc |
| Claude Code | Triển khai theo lệnh tổng chỉ huy | theo phiên đang mở | phiên đang mở |
| Google AI | Nghiên cứu, phản biện, ra đề kiểm | Neon | `agy -p`, bản thay cho Gemini CLI với tài khoản cá nhân |

```powershell
.\goi.ps1 codex  de-bai.md tra-loi.md
.\goi.ps1 google de-bai.md tra-loi.md
```

- Trong lượt tham vấn, hai AI chỉ đọc kho rồi trả lời ra tệp ngoài kho. Claude Code là bên viết mã.
- Tổng chỉ huy quyết cách làm, thứ tự, người làm và điều kiện đạt. Không đổi [điều chủ dự án đã chọn](../game/QUYET-DINH.md), không tự mua, phát hành, xoá dữ liệu.
- Câu trả lời rỗng tính là hỏng, câu trả lời cũ vẫn được giữ. Google AI trả rỗng khi nó thử chạy lệnh mà không được phép, nên đề bài luôn dặn không chạy lệnh.
- Không dùng cờ bỏ qua hỏi quyền của bất kỳ AI nào. Không đưa khoá, mật khẩu, thư điện tử vào đề bài.
- Đề bài và câu trả lời thô để ngoài kho. Kết luận ghi vào tài liệu của phần việc, ví dụ [phân thân](../godot/PHAN-THAN.md).
