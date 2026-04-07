from flask import Flask, jsonify
from flask_cors import CORS
from flask import request

# Database Initialization
from database.db_connection import init_db, get_db_connection  # Ensure get_db is properly imported

# Route Blueprints
from auth.auth_routes import auth_bp
from routes.crop_routes import crop_bp
from routes.fert_routes import fert_bp
from routes.pest_routes import pest_bp
from routes.weed_routes import weed_bp
from routes.cost_routes import cost_bp
from routes.loan_routes import loan_bp
from routes.forum_routes import forum_bp
from routes.user_routes import user_info_bp
from routes.history_routes import history_bp
app = Flask(__name__)
CORS(app)

# Initialize the MySQL database and create necessary tables
init_db()

# Register all blueprints with appropriate URL prefixes
app.register_blueprint(auth_bp, url_prefix='/auth')
app.register_blueprint(user_info_bp)
app.register_blueprint(crop_bp, url_prefix='/crop')
app.register_blueprint(fert_bp, url_prefix='/')
app.register_blueprint(pest_bp, url_prefix='/pest')
app.register_blueprint(weed_bp, url_prefix='/weed')
app.register_blueprint(cost_bp, url_prefix='/cost')
app.register_blueprint(loan_bp, url_prefix='/loan')
app.register_blueprint(forum_bp, url_prefix='/forum')
app.register_blueprint(history_bp)


# Create api_history table if it doesn't exist during the DB initialization
def create_api_history_table():
    db = get_db_connection()
    cursor = db.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS api_history (
            id INT AUTO_INCREMENT PRIMARY KEY,
            username VARCHAR(100),
            path VARCHAR(255),
            method VARCHAR(10),
            status INT,
            response_data TEXT,
            timestamp DATETIME
        )
    """)
    db.commit()

create_api_history_table()

# All blueprints registered above...
@app.route("/")
def home():
    return jsonify({"message": "Welcome to Crop Recommendation Backend!"})

@app.before_first_request
def show_routes():
    print("\n📍 Available routes:")
    for rule in app.url_map.iter_rules():
        print(f"{rule.methods} {rule.rule}")

@app.after_request
def log_response(response):
    try:
        import datetime
        db = get_db_connection()
        cursor = db.cursor()

        # 🚀 Extract and log details
        path = request.path
        method = request.method
        status = response.status_code
        timestamp = datetime.datetime.utcnow()
        username = request.headers.get('username') or 'anonymous'
        response_data = response.get_data(as_text=True)

        cursor.execute("""
            INSERT INTO api_history (username, path, method, status, response_data, timestamp)
            VALUES (%s, %s, %s, %s, %s, %s)
        """, (username, path, method, status, response_data, timestamp))

        db.commit()
    except Exception as e:
        print(f"Logging error: {e}")

    return response

if __name__ == "__main__":
    app.run(debug=True)
