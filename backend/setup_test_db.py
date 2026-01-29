import sqlite3

conn = sqlite3.connect('test.db')
cursor = conn.cursor()

cursor.execute('CREATE TABLE IF NOT EXISTS sample_data (id INTEGER, name TEXT, email TEXT)')

cursor.execute('DELETE FROM sample_data')

data = [
    (1, 'Alice', 'alice@example.com'),
    (2, 'Bob', None),  # Null email
    (3, None, 'charlie@example.com'), # Null name
    (4, 'David', 'david@example.com')
]

cursor.executemany('INSERT INTO sample_data VALUES (?, ?, ?)', data)

conn.commit()
conn.close()
print("✅ test.db created successfully with table 'sample_data'!")