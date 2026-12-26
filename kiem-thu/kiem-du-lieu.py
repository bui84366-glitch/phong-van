"""Mô hình X02 trong RAM. Không mở cơ sở dữ liệu thật."""
import json
import sqlite3
from pathlib import Path

SCHEMA = """
CREATE TABLE account(id TEXT PRIMARY KEY NOT NULL);
CREATE TABLE village(id TEXT PRIMARY KEY NOT NULL);
CREATE TABLE clan(id TEXT PRIMARY KEY NOT NULL, village TEXT NOT NULL REFERENCES village,
                  UNIQUE(id,village));
CREATE TABLE party(id TEXT PRIMARY KEY NOT NULL);
CREATE TABLE hero(id TEXT PRIMARY KEY NOT NULL, account TEXT NOT NULL REFERENCES account,
    village TEXT NOT NULL, clan TEXT NOT NULL, party TEXT REFERENCES party,
    version INTEGER NOT NULL DEFAULT 1 CHECK(version=1),
    FOREIGN KEY(clan,village) REFERENCES clan(id,village));
CREATE TABLE quest(hero TEXT NOT NULL REFERENCES hero, code TEXT NOT NULL,
    hits INTEGER NOT NULL DEFAULT 0 CHECK(hits BETWEEN 0 AND 10), PRIMARY KEY(hero,code));
CREATE TABLE skill(code TEXT PRIMARY KEY NOT NULL);
CREATE TABLE learned(hero TEXT NOT NULL REFERENCES hero, skill TEXT NOT NULL REFERENCES skill,
    level INTEGER NOT NULL DEFAULT 1 CHECK(level BETWEEN 1 AND 7), PRIMARY KEY(hero,skill));
CREATE TABLE bag(hero TEXT PRIMARY KEY NOT NULL REFERENCES hero);
CREATE TABLE relic(server TEXT NOT NULL, code TEXT NOT NULL, owner TEXT NOT NULL REFERENCES bag,
    PRIMARY KEY(server,code));
CREATE TABLE reward(event TEXT PRIMARY KEY NOT NULL, hero TEXT NOT NULL, quest TEXT NOT NULL,
    amount INTEGER NOT NULL CHECK(amount>0), UNIQUE(hero,quest),
    FOREIGN KEY(hero,quest) REFERENCES quest(hero,code));
CREATE TABLE transfer(event TEXT PRIMARY KEY NOT NULL, server TEXT NOT NULL, code TEXT NOT NULL,
    sender TEXT NOT NULL REFERENCES hero, recipient TEXT NOT NULL REFERENCES hero,
    CHECK(sender<>recipient), FOREIGN KEY(server,code) REFERENCES relic(server,code));
PRAGMA user_version=1;
"""


def database():
    db = sqlite3.connect(':memory:')
    db.execute('PRAGMA foreign_keys=ON')
    return db


def require(ok, message):
    if not ok:
        raise RuntimeError(message)


def reject(db, query):
    try:
        with db:
            db.execute(query)
    except sqlite3.IntegrityError:
        return
    raise RuntimeError('Không chặn được ' + query)


def test():
    root = Path(__file__).resolve().parents[1]
    data = json.loads((root / 'godot/du-lieu/lang.json').read_text())
    db = database()
    db.executescript(SCHEMA)
    db.executemany("INSERT INTO village VALUES(?)", [(k,) for k in data['lang']])
    db.executemany("INSERT INTO clan VALUES(?,?)", [(k,v['lang']) for k,v in data['toc'].items()])
    db.executescript("""
    INSERT INTO account VALUES('a'),('b');
    INSERT INTO party VALUES('p');
    INSERT INTO hero(id,account,village,clan,party)
        VALUES('h1','a','la','hyuga','p'),('h2','b','la','hyuga','p');
    INSERT INTO quest VALUES('h1','bai-2',10),('h2','bai-2',9);
    INSERT INTO skill VALUES('phan-than');
    INSERT INTO learned(hero,skill) VALUES('h1','phan-than');
    INSERT INTO bag VALUES('h1'),('h2');
    INSERT INTO relic VALUES('s','kiem','h1');
    """)
    # Ghi xong nhưng mất phản hồi. Phát lại cả cùng mã lẫn mã khác.
    pay = "INSERT INTO reward VALUES('e1','h1','bai-2',475)"
    with db:
        db.execute(pay)
    copy = database()
    db.backup(copy)
    for bad in (pay, pay.replace('e1','e2'),
                "INSERT INTO relic VALUES('s','ao',NULL)",
                "INSERT INTO relic VALUES('s','kiem','h2')",
                "UPDATE hero SET village='cat' WHERE id='h1'",
                "UPDATE hero SET version=2",
                "INSERT INTO learned(hero,skill) VALUES('h2','thieu')",
                "UPDATE quest SET hits=11"):
        reject(copy, bad)
    # Lỗi ghi sổ sau khi đã chuyển chủ phải hủy toàn giao dịch.
    try:
        with copy:
            copy.execute("UPDATE relic SET owner='h2' WHERE server='s' AND code='kiem'")
            copy.execute("INSERT INTO transfer VALUES('t','s','kiem','h1','thieu')")
    except sqlite3.IntegrityError:
        pass
    else:
        raise RuntimeError('Giao dịch sai vẫn hoàn tất')
    require(not copy.execute("PRAGMA foreign_key_check").fetchall(), 'Tham chiếu hỏng')
    require(copy.execute("SELECT sum(amount) FROM reward").fetchone() == (475,), 'Sai thưởng')
    require(copy.execute("SELECT owner FROM relic").fetchone() == ('h1',), 'Mất đồ')
    require(list(copy.iterdump()) == list(db.iterdump()), 'Dữ liệu sau khôi phục bị lệch')
    print('X02 · 8 ca bị từ chối, 1 giao dịch hoàn tác, bản khôi phục khớp')
    db.close()
    copy.close()


if __name__ == '__main__':
    test()
