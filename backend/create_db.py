from sqlalchemy import create_engine, text

engine = create_engine("sqlite:///test.db")

with engine.connect() as conn:
    conn.execute(text("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY,
            name TEXT,
            email TEXT,
            age INTEGER
        );
    """))

    conn.execute(text("""
        INSERT INTO users (name, email, age) VALUES
        ('Alice', 'alice@example.com', 25),
        ('Bob', NULL, 30),
        ('Charlie', 'charlie@example.com', NULL),
        ('Diana', 'diana@example.com', 28);
    """))

    conn.commit()

print("Database and users table created successfully")
