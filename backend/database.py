import sqlite3

def init_db():
    conn = sqlite3.connect("backend/user_data.db")
    curr = conn.cursor()
    curr.execute("""
        CREATE TABLE IF NOT EXISTS users(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT NOT NULL UNIQUE,
            password TEXT NOT NULL
        )
        """)

    conn.commit()
    conn.close()