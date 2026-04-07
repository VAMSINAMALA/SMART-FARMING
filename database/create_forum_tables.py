import mysql.connector
from db_connection import get_db_connection

def create_forum_tables():
    try:
        conn = get_db_connection()
        cursor = conn.cursor()

        # Create forum_posts table
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS forum_posts (
            id INT AUTO_INCREMENT PRIMARY KEY,
            username VARCHAR(100),
            content TEXT,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        """)

        # Create forum_replies table
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS forum_replies (
                id INT AUTO_INCREMENT PRIMARY KEY,
                post_id INT,
                username VARCHAR(100),
                reply TEXT,
                timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (post_id) REFERENCES forum_posts(id) ON DELETE CASCADE
            )
        """)

        conn.commit()
        print("✅ Forum tables created successfully.")
    except mysql.connector.Error as err:
        print(f"❌ Error: {err}")
    finally:
        conn.close()

if __name__ == "__main__":
    create_forum_tables()
