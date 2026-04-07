import mysql.connector

db_config = {
    'host': '127.0.0.1',
    'user': 'root',
    'password': 'xeexo',
    'database': 'crop_recommendation'
}

def init_db():
    try:
        conn = mysql.connector.connect(
            host=db_config['host'],
            user=db_config['user'],
            password=db_config['password']
        )
        cursor = conn.cursor()
        cursor.execute("CREATE DATABASE IF NOT EXISTS crop_recommendation")
        cursor.close()
        conn.close()

        conn = mysql.connector.connect(**db_config)
        cursor = conn.cursor()
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                username VARCHAR(100) UNIQUE NOT NULL,
                password VARCHAR(255) NOT NULL
            )
        """)
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS user_info (
                id INT AUTO_INCREMENT PRIMARY KEY,
                username VARCHAR(100),
                name VARCHAR(100),
                age INT,
                gender VARCHAR(20),
                contact VARCHAR(100),
                nitrogen FLOAT,
                phosphorous FLOAT,
                potassium FLOAT,
                state VARCHAR(100),
                district VARCHAR(100),
                area FLOAT,
                FOREIGN KEY (username) REFERENCES users(username)
            )
        """)
        cursor.close()
        conn.close()
    except Exception as e:
        print("Error initializing database:", e)

def get_db_connection():
    return mysql.connector.connect(**db_config)
