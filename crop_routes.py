from flask import Blueprint, request, jsonify
import numpy as np
import pickle
from database.user_models import get_user_soil_info
from sklearn.preprocessing import LabelEncoder  # <-- Import LabelEncoder

crop_bp = Blueprint('crop', __name__)

# Load model, scaler, and label encoder
MODEL_PATH = r"C:\Users\sanis\Downloads\CropRecommendation\backend\models\crp_rec\Proposed_models\FinalModel.pkl"
SCALER_PATH = r"C:\Users\sanis\Downloads\CropRecommendation\backend\models\crp_rec\Basic_models\scaler.pkl"
ENCODER_PATH = r"C:\Users\sanis\Downloads\CropRecommendation\backend\models\crp_rec\Basic_models\label_encoder.pkl"

try:
    crop_model = pickle.load(open(MODEL_PATH, "rb"))
    crop_scaler = pickle.load(open(SCALER_PATH, "rb"))
    label_encoder = pickle.load(open(ENCODER_PATH, "rb"))  # <-- Load LabelEncoder
except Exception as e:
    print(f"Error loading model, scaler, or encoder: {e}")
    crop_model = None
    crop_scaler = None
    label_encoder = None

@crop_bp.route('', methods=['POST'])  # or use @crop_bp.route('/', methods=['POST']) if needed
def recommend_crop():
    if crop_model is None or crop_scaler is None or label_encoder is None:
        print("❌ Model, scaler, or encoder not loaded properly")
        return jsonify({"error": "Model, scaler, or encoder not loaded properly"}), 500

    try:
        data = request.json
        print("📥 Incoming request data:", data)

        username = data.get('username')
        if not username:
            print("❗ No username provided in request.")
            return jsonify({"error": "Username is required"}), 400

        # Fetch user’s soil info
        soil = get_user_soil_info(username)
        print(f"🌱 Soil info fetched for user '{username}':", soil)

        if not soil:
            print("❌ No soil data found for user.")
            return jsonify({"error": "User soil data not found"}), 404

        temperature = float(data['temperature'])
        humidity = float(data['humidity'])
        ph = float(data['ph'])
        rainfall = float(data['rainfall'])

        print(f"🌡️ Input values - Temperature: {temperature}, Humidity: {humidity}, pH: {ph}, Rainfall: {rainfall}")

        features = np.array([[soil['nitrogen'], soil['phosphorous'], soil['potassium'],
                              temperature, humidity, ph, rainfall]])
        print("📊 Raw features:", features)

        scaled = crop_scaler.transform(features)
        print("📈 Scaled features:", scaled)

        prediction = crop_model.predict(scaled)[0]
        print("✅ Raw prediction (encoded label):", prediction)

        decoded_crop = label_encoder.inverse_transform([int(prediction)])[0]
        print("🌾 Decoded crop name:", decoded_crop)

        return jsonify({"recommended_crop": decoded_crop})

    except Exception as e:
        print("🔥 Exception occurred:", str(e))
        return jsonify({"error": str(e)}), 500
