from flask import Blueprint, request, jsonify
from database.user_models import save_user_info

user_info_bp = Blueprint('user_info', __name__)

@user_info_bp.route('/user-info', methods=['POST'])
def save_user_data():
    data = request.json
    try:
        save_user_info(data)
        return jsonify({"message": "User info saved successfully!"}), 200
    except Exception as e:
        print("Error saving user info:", e)
        return jsonify({"error": "Failed to save user info"}), 500
