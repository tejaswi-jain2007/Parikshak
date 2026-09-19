import sqlite3

conn = sqlite3.connect('backend/data/parikshak.db')
cur = conn.cursor()
for r in cur.execute("SELECT name FROM sqlite_master WHERE type='table'").fetchall():
    cols = [c[1] for c in cur.execute(f"PRAGMA table_info({r[0]})").fetchall()]
    print(r[0], ':', cols)
