from flask import Blueprint, jsonify
from database.db_connection import get_db_connection

history_bp = Blueprint('history', __name__)

@history_bp.route('/history', methods=['GET'])
def get_history():
    try:
        db = get_db_connection()
        cursor = db.cursor(dictionary=True)
        cursor.execute("SELECT username, path, method, status, response_data, timestamp FROM api_history ORDER BY timestamp DESC")
        logs = cursor.fetchall()
        return jsonify({"logs": logs}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500
