"""Đối chiếu sổ nghiên cứu với dữ liệu cục bộ. Không tải nguồn hay ghi đè kết quả thủ công."""
import csv
import json
import re
import subprocess
from collections import Counter
from pathlib import Path
from struct import unpack

ROOT = Path(__file__).resolve().parents[1]
BOOK = ROOT / 'tai-lieu/ra-soat'


def read(path):
    with path.open(encoding='utf-8-sig', newline='') as file:
        header, *rows = csv.reader(file)
    for line, row in enumerate(rows, 2):
        if len(row) != len(header) or any(re.search(r'^[=+@]|^-[^ ]|<|https?://(?!naruto-official.com/)', v) for v in row):
            raise ValueError(f'{path.name} dòng {line}')
    return rows


def index(name):
    rows = read(BOOK / (name + '.csv'))
    table = {r[0]: r[1:] for r in rows}
    if len(table) != len(rows) or '' in table:
        raise ValueError('Trùng hoặc thiếu khóa ' + name)
    return table


def data(name):
    return json.loads((ROOT / 'tai-nguyen' / (name + '.json')).read_text())


def rules(name, key):
    js = f"console.log(JSON.stringify(require('./game/luat/{name}.js').{key}))"
    return json.loads(subprocess.check_output(['node', '-e', js], cwd=ROOT))


def check(ok, key):
    if not ok:
        raise ValueError(key)


def inventory(frames):
    groups = {}
    for key, item in frames.items():
        group, name, *action = key.split('/')
        if group not in {'quai', 'trum', 'dan', 'canh', 'dao-cu'}:
            continue
        code = group + '/' + name
        groups.setdefault(code, []).append(('/'.join(action) or 'ảnh', item))
    for code, entries in sorted(groups.items()):
        files = sorted({item['tep'] for _, item in entries})
        check(all((ROOT / f).is_file() for f in files), code)
        yield [code, str(len(entries)), ' '.join(a for a, _ in entries),
               str(sum(item['tinhTrang'] == 'nhap' for _, item in entries)),
               str(sum(item['tinhTrang'] == 'thu' for _, item in entries)), ' | '.join(files)]


def main():
    episodes = index('tap')
    people = index('vai')
    animals = index('thu')
    leads = index('thuat-tra')
    with (ROOT / 'tai-lieu/DOI-CHIEU-720.csv').open(encoding='utf-8-sig', newline='') as file:
        source = list(csv.reader(file))[1:]
    # Cập nhật mốc đối chiếu cùng báo cáo nếu phạm vi nguồn thay đổi.
    check((len(people), len(animals), len(leads)) == (953, 93, 1153), 'Số dòng sổ nguồn')
    check(sum(bool(r[-1]) for r in leads.values()) == 48, 'Liên hệ thuật nguồn và game')
    check(len(episodes) == len(source) == 720, 'Số tập')
    reverse = {}
    for row in source:
        n = row[0]
        e = episodes[n]
        check(e[:3] == row[1:4] and e[-1] == row[5], n)
        for key in e[3].split():
            check(key in people and key not in reverse, key)
            reverse[key] = n
    for key, (name, group, title, n, note, link, url) in people.items():
        check(re.fullmatch(r'D[0-9]+', key) and name and 'boruto' not in (name + title).lower(), key)
        if group in ('N', 'S'):
            check(reverse.get(key) == n and episodes[n][-1] == url, key)
            check(title == ('N' if int(n) <= 220 else 'S') + episodes[n][1], key)
        else:
            check(group in ('Phim', 'OVA') and not n and key not in reverse, key)
    for key, row in animals.items():
        check([row[0], row[1], row[-1]] == [people[key][i] for i in (0, 2, -1)], key)
    skills = index('thuat-game')
    for term, (keys, ep, status, match) in leads.items():
        check(not match or match in skills, term)
        check(keys and set(keys.split()) <= people.keys(), term)
        check(status == 'Chờ' or ep, term)
    print('Hồ sơ', len(people), Counter(p[1] for p in people.values()), '· sinh vật', len(animals), '· từ khóa', len(leads))

    effects = data('hieu-ung/thuat')
    sounds = data('am-thanh/thuat')
    icons = data('toan-game/bieu-tuong/muc')
    law = rules('thuat', 'THUAT')
    check(skills.keys() == effects.keys() == sounds.keys() == icons.keys() == law.keys(), 'Bộ mã thuật')
    for k, t in law.items():
        v, s, i = effects[k], sounds[k], icons[k]
        ref = t['phim']
        n = int(ref[1:]) + (220 if ref.startswith('S') else 0)
        audio = ' '.join(s[f] or '-' for f in ('chuanBi', 'chinh', 'cham'))
        check(skills[k][:-1] == [t['ten'], t['mo'], ref, episodes[str(n)][-1],
              f"{i['x']} {i['y']}", v['chinh'], ' '.join(v.get('bienThe', {}).values()), audio, s['kichHoat']], k)
    summons = rules('thu', 'THU')
    labels = Counter(r[4] for r in animals.values())
    check(all(labels[f'V{i}'] == 1 for i in range(1, 11)), 'Thiếu hoặc trùng vĩ thú')
    check({k for k in labels if not k.startswith('V') and k != 'Rà riêng'} == summons.keys(), 'Nhóm loài')
    symbols = effects['trieu-hoi']['bienThe']
    check(summons.keys() == symbols.keys(), 'Dấu gọi')
    expected = [[k, t['ten'], t['phim'], str(i), move, symbols[k]] for k, t in summons.items()
                for i, move in enumerate(t['kyNang'], 1)]
    check([r[:-1] for r in read(BOOK / 'don-thu.csv')] == expected, 'Kỹ năng thú')
    frames = data('mau-2/tra-cuu')
    assets = list(inventory(frames))
    check(assets == [r[:-1] for r in read(BOOK / 'hinh.csv')], 'Sổ hình')
    print(len(assets), 'mã hình có tệp nguồn')
    cells = set()
    for k in summons:
        for action in ('dung', 'di', 'danh', 'do', 'trung'):
            item = frames[f'thu/{k}-{action}']
            path = ROOT / item['tep']
            with path.open('rb') as f:
                header = f.read(24)
            w, h = unpack('>II', header[16:])
            x, y, dx, dy = item['cat']
            check(header[:8] == b'\x89PNG\r\n\x1a\n' and 0 <= x < x + dx <= w and 0 <= y < y + dy <= h, item)
            cells.add((path, x, y))
    check(len(cells) == len(summons) * 5, 'Trùng ô thú')
    print(len(law), 'thuật ·', len(cells), 'ô thú ·', len(expected), 'kỹ năng thú')


if __name__ == '__main__':
    main()
