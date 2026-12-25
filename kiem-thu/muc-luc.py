"""Tạo hoặc kiểm tra mục lục GitHub. Chạy từ gốc kho sau khi thêm tệp mới vào Git."""
import argparse
from collections import defaultdict
from pathlib import Path
import re
import subprocess
from urllib.parse import quote

out = Path('quan-ly/tra-cuu')
groups = {
    'goc': 'Trang chính và quy ước chung',
    'quan-ly': 'Kế hoạch, tiến độ, lỗi và báo cáo',
    'memory': 'Bộ nhớ chung qua các phiên',
    'input': 'Đề bài và tư liệu ban đầu',
    'tai-lieu': 'Yêu cầu, quyết định và nguồn đối chiếu',
    'game': 'Truyện, thiết kế, luật và mô phỏng',
    'godot': 'Bản thử trên máy, cảnh, luật và bài kiểm',
    'tai-nguyen': 'Kho hình, tiếng và các mẫu đang duyệt',
    'bo-tai-nguyen': 'Bộ tư liệu đầu vào để đối chiếu',
    'ban-thu': 'Bản web cũ để so sánh',
    'kiem-thu': 'Công cụ kiểm tra và danh mục bảo toàn',
    'dieu-phoi': 'Phân công giữa các bên',
    '.agents': 'Hướng dẫn theo vai trò',
    '.github': 'Chỉ dẫn cho trợ lý trên GitHub',
}
kinds = dict(png='Ảnh', jpg='Ảnh', svg='Hình vector', gif='Ảnh động', wav='Âm thanh',
             ogg='Âm thanh', mp4='Video', ttf='Phông chữ', md='Tài liệu', js='Mã JavaScript',
             cjs='Mã JavaScript', py='Công cụ Python', gd='Mã Godot', tscn='Cảnh Godot',
             uid='Mã nhận diện Godot', tres='Tài nguyên Godot', godot='Cấu hình dự án',
             html='Trang web', css='Kiểu hiển thị', json='Dữ liệu', csv='Bảng dữ liệu',
             cmd='Lối mở Windows', ps1='Lệnh Windows', zip='Gói lưu trữ', sha256='Mã đối chiếu')
kinds['import'] = 'Thiết lập nhập tài nguyên'


def link(path):
    return f'[{path.name.replace("|", "&#124;")}](../../{quote(str(path))})'


def describe(path):
    ext = path.suffix[1:]
    if ext in ('md', 'gd') and path.parent != out:
        for line in path.read_text(encoding='utf-8-sig').splitlines()[:12]:
            if line.startswith('# ' if ext == 'md' else '## '):
                return re.sub(r'\[([^]]+)\]\([^)]+\)', r'\1', line.lstrip('# ')).replace('|', '·')
    return kinds.get(ext, 'Tệp dự án')


def build(files):
    keys = list(groups)
    for path in sorted(files):
        if len(path.parts) > 1 and path.parts[0] not in keys:
            keys.append(path.parts[0])
    pages = {key: out / (key.lstrip('.') + '.md') for key in keys}
    files.update(pages.values())
    files.add(out / 'README.md')
    buckets = defaultdict(list)
    for path in sorted(files):
        buckets[path.parts[0] if len(path.parts) > 1 else 'goc'].append(path)
    home = ['# Tìm trong toàn bộ Phong Vân', '',
            '[Trang chính](../../README.md) · [Tìm theo việc cần sửa](../BAN-DO.md)', '',
            f'**{len(files)} tệp** kể cả tệp ẩn và mục lục. Chọn một nhóm rồi tìm theo tên trong trang. '
            'Mỗi tên mở đúng bản gốc. Tệp ZIP được tính là một gói. Số tệp không đo tiến độ.',
            '', '| Nhóm | Số tệp | Bên trong |', '|---|---:|---|']
    for key, page in pages.items():
        label = groups.get(key, key)
        home.append(f'| [{key}]({page.name}) | {len(buckets[key])} | {label} |')
        rows = ['# ' + label, '', '[Tất cả nhóm](README.md) · [Theo công việc](../BAN-DO.md)', '',
                'Trang tạo tự động. Sửa ghi chú ở tài liệu gốc rồi lập lại mục lục.']
        parent = None
        for path in buckets[key]:
            if path.parent != parent:
                parent = path.parent
                rows.extend(['', '## ' + ('Thư mục gốc' if str(parent) == '.' else str(parent)),
                             '', '| Mở tệp | Nội dung hoặc loại |', '|---|---|'])
            rows.append(f'| {link(path)} | {describe(path)} |')
        yield page, '\n'.join(rows) + '\n'
    yield out / 'README.md', '\n'.join(home) + '\n'


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--ghi', action='store_true')
    args = parser.parse_args()
    if Path('.git').exists():
        files = {Path(s) for s in subprocess.check_output(['git', 'ls-files', '-z']).decode().split('\0') if s}
    elif not args.ghi and Path('kiem-thu/danh-muc.sha256').exists():
        manifest = Path('kiem-thu/danh-muc.sha256')
        files = {Path(s.split('  ', 1)[1]) for s in manifest.read_text().splitlines()[1:]} | {manifest}
    else:
        raise SystemExit('Chạy tại gốc kho Git hoặc kiểm trên bản giải nén.')
    for page, content in build(files):
        if args.ghi:
            out.mkdir(exist_ok=True)
            page.write_text(content, encoding='utf-8')
        elif not page.exists() or page.read_text(encoding='utf-8') != content:
            raise SystemExit(f'Cần cập nhật {page}')
    print(f'Mục lục gồm {len(files)} tệp')
