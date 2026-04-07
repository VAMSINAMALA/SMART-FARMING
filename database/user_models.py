import mysql.connector
from database.db_connection import db_config
from auth.auth_utils import verify_password

def save_user_credentials(username, hashed_password):
    conn = mysql.connector.connect(**db_config)
    cursor = conn.cursor()
    cursor.execute("INSERT INTO users (username, password) VALUES (%s, %s)", (username, hashed_password))
    conn.commit()
    cursor.close()
    conn.close()

def check_user_exists(username):
    conn = mysql.connector.connect(**db_config)
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM users WHERE username = %s", (username,))
    exists = cursor.fetchone() is not None
    cursor.close()
    conn.close()
    return exists

def validate_user(username, password):
    conn = mysql.connector.connect(**db_config)
    cursor = conn.cursor()
    
    print(f"Trying to find user: {username}")
    
    cursor.execute("SELECT password FROM users WHERE username = %s", (username,))
    result = cursor.fetchone()
    
    print(f"Fetched result from DB: {result}")
    
    cursor.close()
    conn.close()

    if result:
        return verify_password(password, result[0])
    return False


def save_user_info(data):
    conn = mysql.connector.connect(**db_config)
    cursor = conn.cursor()
    cursor.execute("""
        INSERT INTO user_info 
        (username, name, age, gender, contact, nitrogen, phosphorous, potassium, state, district, area)
        VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
        ON DUPLICATE KEY UPDATE
            name = VALUES(name),
            age = VALUES(age),
            gender = VALUES(gender),
            contact = VALUES(contact),
            nitrogen = VALUES(nitrogen),
            phosphorous = VALUES(phosphorous),
            potassium = VALUES(potassium),
            state = VALUES(state),
            district = VALUES(district),
            area = VALUES(area)
    """, (
        data['username'], data['name'], data['age'], data['gender'], data['contact'],
        data['N'], data['P'], data['K'], data['state'], data['district'], data['area']
    ))
    conn.commit()
    cursor.close()
    conn.close()

def get_user_soil_info(username):
    conn = mysql.connector.connect(**db_config)
    cursor = conn.cursor(dictionary=True, buffered=True)
    cursor.execute("SELECT nitrogen, phosphorous, potassium FROM user_info WHERE username = %s", (username,))
    result = cursor.fetchone()
    cursor.close()
    conn.close()
    return result


def get_user_land_info(username):
    conn = mysql.connector.connect(**db_config)
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT state, district, area FROM user_info WHERE username = %s", (username,))
    result = cursor.fetchone()
    cursor.close()
    conn.close()
    return result
