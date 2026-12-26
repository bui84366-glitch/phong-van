"""Bảng tiến độ X03. Chạy từ gốc kho, không cần mạng hoặc thư viện ngoài."""
import argparse
import csv
import re
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PLAN = ROOT / 'quan-ly/ke-hoach'
# Ghi chú điều phối. Trạng thái đạt chỉ lấy từ các ô trong kế hoạch.
NOTES = {
    'A03': ('Chờ duyệt băng cổ tay 08', '', '../../tai-nguyen/nhan-vat/KIEM-01-117.md'),
    'A04': ('Chờ duyệt râu 46', '', '../../tai-nguyen/nhan-vat/KIEM-01-117.md'),
    'K06': ('Cần thao tác Windows', '', '../../kiem-thu/DU-LIEU-BUOI-DAU.md'),
    'K07': ('Chờ sửa ghi thưởng', 'LH01', '../BUGS.md#043100--26122026'),
}


def tasks():
    reports = (PLAN.parent / 'TEST_REPORT.md').read_text()
    versions = {v.replace('.', ''): v for v in re.findall(r'^## ([0-9.]+) ·', reports, re.M)}
    seen = set()
    for page in sorted(PLAN.glob('[0-9][0-9]-*.md')):
        for line in page.read_text().splitlines():
            if not line.startswith('- ['):
                continue
            done, key, detail = re.fullmatch(r'- \[([ xX])\] ([A-Z]\d\d) · (.+)', line).groups()
            if key in seen:
                raise ValueError('Trùng ' + key)
            seen.add(key)
            reason, error, proof = NOTES.get(key, ('', '', ''))
            match = re.search(r'(\.\./TEST_REPORT.md#(\d+)--\d+)', detail)
            if match:
                proof = match[1]
            owner = {'A': 'Codex', 'K': 'Kiểm thử'}.get(key[0], 'Chưa gán')
            if key in ('X01','X02','X03'):
                owner = 'Codex'
            if error:
                owner = 'Claude + Kiểm thử'
            status = 'Đạt' if done.lower() == 'x' else 'Mở'
            if status == 'Đạt':
                reason = error = ''
            elif key.startswith('G'):
                reason = 'Hoãn TH-16'
            elif key.startswith('D') or (key.startswith('X') and int(key[1:]) >= 27):
                reason = 'Đề xuất'
            elif key.startswith('K') and not reason:
                reason = 'Cần thử Windows'
            version = versions.get(match[2], '') if match else ''
            if not version and (key.startswith('K') or key in ('M01','M02','M03','M04')):
                version = 'V0.1'
            yield dict(ma=key, trang_thai=status, phien_ban=version or 'Chưa gán',
                       nguoi=owner, loi=error or '—', cho=reason or '—',
                       nguon=page.name, bang_chung=proof or '—', viec=detail)


def assets():
    counts = defaultdict(Counter)
    with (ROOT / 'tai-lieu/ra-soat/hinh.csv').open(encoding='utf-8-sig', newline='') as f:
        rows = csv.reader(f)
        next(rows)
        for code, number, labels, draft, trial, paths, verdict in rows:
            c = counts[code.split('/')[0]]
            c['ma'] += 1
            c['nhap'] += int(draft)
            c['thu'] += int(trial)
            if int(number) != int(draft) + int(trial):
                raise ValueError('Kiểm lại trạng thái ô ' + code)
            if not paths or not all((ROOT / p).is_file() for p in paths.split(' | ')):
                c['thieu'] += 1
            if verdict in ('Đã ghép', 'Đã duyệt'):
                c['ghep'] += 1
            if verdict == 'Đã duyệt':
                c['duyet'] += 1
            if verdict not in ('Đã ghép', 'Đã duyệt'):
                c['cho'] += 1
    return counts


def show(rows):
    print('# Tiến độ Phong Vân\n')
    print('[Kế hoạch](README.md) · [Sổ hình](../../tai-lieu/ra-soat/hinh.csv) · [Cách lọc](../../kiem-thu/README.md#bảng-tiến-độ-x03)\n')
    print(f"**{len(rows)} việc trong bộ lọc · {sum(r['trang_thai']=='Đạt' for r in rows)} đã có dấu đạt.** "
          'Phiên bản ghi bản có bằng chứng hoặc đích V0.1. Liên kết ở việc mở chỉ là căn cứ một phần.\n')
    print('## Toàn bộ năm nhóm trong sổ hình\n')
    print('Thiếu tệp tính theo mã có đường dẫn thiếu. Nháp và thử đếm theo ô. '
          'Ghép và duyệt chỉ đếm xác nhận ghi trong sổ. Chưa rõ gồm cả ô trống.\n')
    print('| Nhóm | Mã | Thiếu tệp | Ô nháp | Ô thử | Đã ghép | Đã duyệt | Chưa rõ ghép |')
    print('|---|---:|---:|---:|---:|---:|---:|---:|')
    for group, c in sorted(assets().items()):
        print('|', group, '|', ' | '.join(str(c[k]) for k in 'ma thieu nhap thu ghep duyet cho'.split()), '|')
    print('\n## Theo việc\n')
    print('| Mã và nguồn | Trạng thái | Bản | Phụ trách | Lỗi | Lý do chờ | Căn cứ | Việc |')
    print('|---|---|---|---|---|---|---|---|')
    for r in rows:
        link = r['bang_chung']
        evidence = f'[Xem]({link})' if link != '—' else '—'
        detail = re.sub(r'\[([^]]+)\]\([^)]+\)', r'\1', r['viec']).replace('|', ' / ')
        print('| [{ma}]({nguon}) | {trang_thai} | {phien_ban} | {nguoi} | {loi} | {cho} |'.format(**r),
              evidence, '|', detail, '|')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    fields = ('ma','trang_thai','phien_ban','nguoi','loi','cho','nguon','bang_chung')
    for field in fields:
        parser.add_argument('--' + field.replace('_','-'))
    filters = vars(parser.parse_args())
    show([r for r in tasks() if all(not v or v.casefold() in r[k].casefold() for k,v in filters.items())])
