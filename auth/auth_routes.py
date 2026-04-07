from flask import Blueprint, request, jsonify
from auth.auth_utils import send_otp, verify_otp, hash_password
from database.user_models import save_user_credentials, check_user_exists,save_user_info

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/send-otp', methods=['POST'])
def send_otp_route():
    data = request.json
    contact = data.get('email') or data.get('phone')
    otp = send_otp(contact)
    return jsonify({'message': 'OTP sent', 'otp': otp})

@auth_bp.route('/verify-otp', methods=['POST'])
def verify_otp_route():
    data = request.json
    contact = data.get('email') or data.get('phone')
    entered_otp = data.get('otp')

    if verify_otp(contact, entered_otp):
        return jsonify({'verified': True})
    return jsonify({'verified': False})

@auth_bp.route('/signup', methods=['POST'])
def register_user():
    data = request.json
    username = data['username']
    password = data['password']

    if check_user_exists(username):
        return jsonify({'success': False, 'message': 'User already exists'})
    
    save_user_credentials(username, password)
    return jsonify({'success': True, 'message': 'User registered successfully'})

@auth_bp.route('/login', methods=['POST'])
def login_user():
    from database.user_models import validate_user
    data = request.json
    username = data['username']
    password = data['password']

    print(f"Login attempt: username={username}, password={password}")

    if validate_user(username, password):
        print("✅ Login successful")
        return jsonify({'login': True})
    
    print("❌ Login failed")
    return jsonify({'login': False})