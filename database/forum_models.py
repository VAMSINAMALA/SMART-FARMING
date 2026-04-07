import mysql.connector
from database.db_connection import get_db_connection

def create_post(username, content):
    conn = get_db_connection()
    cursor = conn.cursor()
    query = "INSERT INTO forum_posts (username, content) VALUES (%s, %s)"
    cursor.execute(query, (username, content))
    conn.commit()
    post_id = cursor.lastrowid
    conn.close()
    return post_id

def get_all_posts():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM forum_posts ORDER BY timestamp DESC")
    posts = cursor.fetchall()
    conn.close()
    return posts

def create_reply(post_id, username, reply):
    conn = get_db_connection()
    cursor = conn.cursor()
    query = "INSERT INTO forum_replies (post_id, username, reply) VALUES (%s, %s, %s)"
    cursor.execute(query, (post_id, username, reply))
    conn.commit()
    conn.close()

def get_replies_for_post(post_id):
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    query = "SELECT * FROM forum_replies WHERE post_id = %s ORDER BY timestamp ASC"
    cursor.execute(query, (post_id,))
    replies = cursor.fetchall()
    conn.close()
    return replies

def delete_post_by_user(post_id, username):
    conn = get_db_connection()
    cursor = conn.cursor()
    # Only delete if the username matches the creator of the post
    cursor.execute("DELETE FROM forum_posts WHERE id = %s AND username = %s", (post_id, username))
    conn.commit()
    rows_affected = cursor.rowcount
    conn.close()
    return rows_affected > 0
