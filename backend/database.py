import sqlite3

def init_db():
    conn = sqlite3.connect('user_data.db')
    curr = conn.cursor()

    curr.execute("""CREATE TABLE IF NOT EXISTS userData(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT NOT NULL UNIQUE,
            password TEXT NOT NULL
        )""")
    
    conn.commit()
    conn.close()