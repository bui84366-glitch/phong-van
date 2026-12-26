"""Kiểm tra cấu trúc gói Phong Vân đã giải nén, không cần Git hay mạng."""

import argparse
import hashlib
import json
import subprocess
from pathlib import Path, PurePosixPath
import re
import struct
from urllib.parse import unquote, urlsplit


ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "tai-lieu"


def require(condition, message):
    if not condition:
        raise ValueError(message)


def required(path):
    require(path.is_file() and path.stat().st_size, f"Thiếu tệp hoặc tệp rỗng {path}")
    return path


def read(path):
    return required(path).read_text(encoding="utf-8")


def check_files():
    for name in "AGENTS README".split():
        required(ROOT / (name + ".md"))
    required(DOCS / "YEU-CAU.md")
    for name in "PROJECT_STATUS TODO BUGS CHANGELOG TEST_REPORT HANDOFF".split():
        required(ROOT / "quan-ly" / (name + ".md"))
    game = ROOT / "ban-thu"
    for name in "index.html game.css audio.js data.js enemies.js game.js icons.js tick.js ui.js world.js".split():
        required(game / name)
    for name in "Bold.ttf Medium.ttf OFL.txt hero.png village.png land.png moon.png".split():
        required(game / "assets" / name)
    for name in ("nhan-vat", "rung-dem", "lang", "bieu-tuong"):
        path = required(DOCS / "anh-dung-lai" / (name + ".png"))
        with path.open("rb") as f:
            header = f.read(24)
        expected = (1672, 941) if name == "lang" else (1254, 1254)
        require(header[:16] == b"\x89PNG\r\n\x1a\n\x00\x00\x00\x0dIHDR", f"Sai đầu PNG {path}")
        require(struct.unpack(">II", header[16:]) == expected, f"Sai kích thước {path}")


def check_links():
    count = 0
    for page in ROOT.rglob("*.md"):
        if ".git" in page.parts:
            continue
        text = read(page)
        hrefs = re.findall(r"\]\(([^)\n]+)\)", text)
        # Bảng nhân vật dùng thẻ ảnh HTML để giới hạn bề rộng trên GitHub.
        hrefs += re.findall(r"""<(?:img|a)\b[^>]*?\s(?:src|href)=["']([^"']+)["']""", text, re.I)
        for href in hrefs:
            url = urlsplit(href.strip("<>"))
            if url.scheme or url.netloc or not url.path:
                continue
            dest = (page.parent / unquote(url.path)).resolve()
            require(ROOT in dest.parents or dest == ROOT, f"Liên kết ra ngoài gói {page} → {href}")
            if not dest.is_dir():
                required(dest)
            count += 1
    return count


def check_skills():
    table = read(DOCS / "BO-KY-NANG.md")
    rows = re.findall(r"^\| (\d+) \| \[([^\]]+)\]\(([^)]+)\)", table, re.M)
    require(sorted(n for n, _, _ in rows) == [f"{i:02}" for i in range(1, 33)],
            "Bảng kỹ năng phải có đủ 01–32, mỗi số một lần")
    skills = set((ROOT / ".agents" / "skills").rglob("SKILL.md"))
    require(len(skills) == 32, f"Tìm thấy {len(skills)}/32 tệp SKILL.md")
    for number, name, href in rows:
        path = (DOCS / href).resolve()
        require(path in skills, f"Đường dẫn kỹ năng sai hoặc trùng {number} {href}")
        skills.remove(path)
        require(f"# {number} · {name}" in read(path).splitlines(), f"Sai số hoặc tên {path}")


def check_series():
    series = json.loads(read(DOCS / "arcs.json"))["series"]
    index = json.loads(read(DOCS / "tap-phim.json"))["series"]
    expected = (("Naruto", 9, 220, 0), ("Naruto Shippuden", 29, 500, 220))
    require(len(series) == len(index) == 2, "Cần đúng hai loạt phim trong arcs.json và tap-phim.json")
    urls = set()
    for item, listing, (title, count, episodes, offset) in zip(series, index, expected):
        require(item["title"] == title and item["episode_count"] == episodes
                and item["arc_count"] == len(item["arcs"]) == count, f"Sai mục lục {title}")
        start = 1
        for i, arc in enumerate(item["arcs"], 1):
            end = arc["end"]
            require(type(end) is int and arc["start"] == start <= end and arc["source_start"] == start + offset
                    and arc["source_end"] == end + offset, f"Sai khoảng tập {title} phần {i}")
            start = end + 1
        require(start == episodes + 1, f"Sai tập kết thúc {title}")
        require(listing["title"] == title and len(listing["episodes"]) == episodes,
                f"Sai tên loạt hoặc số tập {title}")
        for i, episode in enumerate(listing["episodes"], 1):
            require(episode["episode"] == i and episode["title"].strip(), f"Sai số hoặc tên trống {title} tập {i}")
            url = episode["url"].strip()
            require(url.startswith(item["source_en"] + "/list/") and url not in urls,
                    f"Sai nguồn hoặc trùng URL {title} tập {i}")
            urls.add(url)


def check_plan():
    """Ràng buộc số việc, mã truyện và liên kết bằng chứng với kế hoạch đang dùng."""
    folder = ROOT / 'quan-ly/ke-hoach'
    intro = read(folder / 'README.md')
    listed = re.findall(r'^\| \[[^\]]+\]\((\d\d-[^)]+\.md)\) \| (\d+) \|', intro, re.M)
    pages = {f.name for f in folder.glob('[0-9][0-9]-*.md')}
    require(pages and len(listed) == len(pages) and {n for n, _ in listed} == pages,
            'Danh sách phần việc khác các trang trong quan-ly/ke-hoach')
    seen = set()
    reports = read(folder.parent / 'TEST_REPORT.md')
    anchors = {re.sub(r'[^\w -]', '', h.lower()).replace(' ', '-')
               for h in re.findall(r'^## (.+)$', reports, re.M)}
    for name, count in listed:
        lines = [line for line in read(folder / name).splitlines() if line.startswith('- [')]
        require(len(lines) == int(count), f'{name} có {len(lines)} mục, bảng ghi {count}')
        for line in lines:
            found = re.fullmatch(r'- \[([ xX])\] ([A-Z]\d{2}) · (.+)', line)
            require(found, f'Sai định dạng mục trong {name} · {line}')
            state, code, detail = found.groups()
            require(code not in seen, f'Trùng mã {code} ở {name}')
            seen.add(code)
            if state != ' ':
                evidence = re.findall(r'\[([^\]]+)\]\(([^)]+)\)', detail)
                require(any('TEST_REPORT.md#' in link or 'bang-chung/' in link
                            or 'bằng chứng' in label.lower() for label, link in evidence),
                        f'{code} đã đánh dấu nhưng thiếu liên kết bằng chứng')
                for _, link in evidence:
                    if 'TEST_REPORT.md#' in link:
                        require(unquote(urlsplit(link).fragment) in anchors,
                                f'{code} trỏ sai mục báo cáo {link}')
    require(f'{len(seen)} mục để theo dõi' in intro, 'Cần cập nhật tổng số mục kế hoạch')
    for prefix in {code[0] for code in seen}:
        actual = {code for code in seen if code[0] == prefix}
        expected = {f'{prefix}{i:02}' for i in range(1, len(actual) + 1)}
        require(actual == expected, f'Mã {prefix} không liên tục, thiếu {sorted(expected - actual)}')
    for group, ref in [('P', 'tai-nguyen/am-thanh/38-CHANG.md'), ('DB', 'game/NGOAI-TRUYEN.md')]:
        codes = re.findall(r'^\| ([' + group + r']\d\d) ', read(ROOT / ref), re.M)
        planned = {code for code in seen if code[0] in group}
        require(len(codes) == len(planned) and set(codes) == planned, f'Mã {group} lệch với {ref}')
    check_product_plan(read(folder / 'TU-CO-BAN-DEN-NANG-CAO.md'), seen)
    return len(seen)


def check_product_plan(text, expected):
    stages = re.findall(r'^\| (\d\d) · [^|]+\| ([^|]+) \|', text, re.M)
    require([n for n, _ in stages] == [f'{i:02}' for i in range(1, 13)],
            'Thiếu hoặc sai thứ tự 12 giai đoạn')
    assigned = set()
    for stage, group in stages:
        for part in group.split(', '):
            m = re.fullmatch(r'([A-Z])(\d{2})(?:–\1(\d{2}))?', part)
            require(m, f'Giai đoạn {stage} sai mã {part}')
            start, end = int(m[2]), int(m[3] or m[2])
            require(start <= end, f'Khoảng mã ngược {part}')
            for i in range(start, end + 1):
                key = f'{m[1]}{i:02}'
                require(key not in assigned, f'Mã {key} có hai nhóm chính')
                assigned.add(key)
    require(assigned == expected, f'Mã lệch giữa hai bảng {sorted(assigned ^ expected)}')
    versions = re.findall(r'^\| (V\d+\.\d+) \|', text, re.M)
    require(versions == [f'V0.{i}' for i in range(1, 10)] + ['V1.0'],
            'Kiểm lại các phiên bản V0.1 đến V1.0')


def check_questions():
    log = read(DOCS / "NHAT-KY-CAU-HOI.md")
    sections = re.split(r"^## (\d+) · [^\n]+$", log, flags=re.M)
    numbers = sections[1::2]
    require(len(numbers) >= 10 and numbers == [f"{i:02}" for i in range(1, len(numbers) + 1)],
            f"Thiếu, trùng hoặc sai thứ tự câu hỏi {numbers}")
    for number, body in zip(numbers, sections[2::2]):
        fields = ("Câu hỏi", "Trả lời", "Trạng thái", "Căn cứ")
        parts = re.split(r"\*\*(" + "|".join(fields) + r")\*\*", body)
        for field in fields:
            require(parts[1::2].count(field) == 1, f"Câu {number} thiếu hoặc trùng mục {field}")
        for field, value in zip(parts[1::2], parts[2::2]):
            require(value.strip(" \t\n:·—-*"), f"Câu {number} trống mục {field}")
    return len(numbers)


def check_inventory(update):
    manifest = ROOT / "kiem-thu" / "danh-muc.sha256"

    def digest(name):
        path = (ROOT / name).resolve()
        require(ROOT in path.parents, f"Đường dẫn ra ngoài dự án {name}")
        with required(path).open("rb") as stream:
            result = hashlib.sha256()
            for block in iter(lambda: stream.read(1 << 20), b""):
                result.update(block)
            return result.hexdigest()

    if update:
        require((ROOT / ".git").exists(), "Chỉ lập danh mục trong kho đã rà soát")
        files = subprocess.check_output(["git", "ls-files", "-z"], cwd=ROOT).decode().split("\0")
        names = [n for n in files if n and n != manifest.relative_to(ROOT).as_posix()]
        require("quan-ly/HANDOFF.md" in names and all("\n" not in n and "\r" not in n for n in names),
                "Kiểm tra lại danh sách tệp Git")
        subprocess.run(["git", "diff", "--exit-code", "--quiet", "--", ".", ":(exclude)kiem-thu/danh-muc.sha256"],
                       cwd=ROOT, check=True)
        data = "".join(f"{digest(n)}  {n}\n" for n in names)
        manifest.write_bytes((f"# Phong Van · {len(names)} files\n" + data).encode("utf-8"))

    seen = set()
    header, *entries = read(manifest).splitlines()
    require(header == f"# Phong Van · {len(entries)} files", "Sai số lượng tệp trong danh mục")
    for line in entries:
        expected, name = line.split("  ", 1)
        require(name not in seen and PurePosixPath(name).as_posix() == name, f"Sai tên {name}")
        require(digest(name) == expected, f"Nội dung thay đổi {name}")
        seen.add(name)
    require("quan-ly/HANDOFF.md" in seen and "tai-lieu/NHAT-KY-CAU-HOI.md" in seen, "Danh mục không đủ")
    if (ROOT / ".git").exists():
        tracked = set(subprocess.check_output(["git", "ls-files", "-z"], cwd=ROOT).decode().split("\0"))
        tracked.discard("")
        tracked.discard(manifest.relative_to(ROOT).as_posix())
        require(seen == tracked, "Danh mục và danh sách tệp Git khác nhau")
    return len(seen)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--lap-danh-muc", action="store_true", help="Lập lại sau khi git add đúng phạm vi")
    args = parser.parse_args()
    try:
        check_files()
        check_skills()
        check_series()
        tasks = check_plan()
        questions = check_questions()
        links = check_links()
        count = check_inventory(args.lap_danh_muc)
    except (subprocess.CalledProcessError, OSError, ValueError, TypeError, KeyError, AttributeError, struct.error) as error:
        raise SystemExit(f"FAIL — {error}")
    print(f"PASS — 6 báo cáo, 17 tệp bản thử, 4 ảnh dựng lại, 32 kỹ năng, "
          f"{tasks} mục kế hoạch, 38 phần truyện, 720 tập, {questions} câu hỏi, {links} liên kết nội bộ, {count} mã SHA-256")
