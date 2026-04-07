from flask import Blueprint, request, jsonify
import numpy as np
import pickle
from database.user_models import get_user_soil_info
from tensorflow.keras.models import load_model, Sequential

fert_bp = Blueprint('fertilizer', __name__)

# Paths to model & encoders
MODEL_DIR = r"C:\Users\sanis\Downloads\CropRecommendation\backend\models\fert_rec\Proposed_models"
MODEL_PATH = f"{MODEL_DIR}\\hybrid_model.pkl"
SCALER_PATH = f"{MODEL_DIR}\\scaler.pkl"
SOIL_ENCODER_PATH = f"{MODEL_DIR}\\Soil Type_encoder.pkl"
FERT_ENCODER_PATH = f"{MODEL_DIR}\\Fertilizer_encoder.pkl"
CNN_MODEL_PATH = f"{MODEL_DIR}\\cnn_model.h5"
MLP_MODEL_PATH = f"{MODEL_DIR}\\mlp_model.h5"

# Load models and encoders
try:
    fert_model = pickle.load(open(MODEL_PATH, "rb"))
    fert_scaler = pickle.load(open(SCALER_PATH, "rb"))
    soil_encoder = pickle.load(open(SOIL_ENCODER_PATH, "rb"))
    fert_encoder = pickle.load(open(FERT_ENCODER_PATH, "rb"))
    cnn_model = load_model(CNN_MODEL_PATH)
    mlp_model = load_model(MLP_MODEL_PATH)
    cnn_feature_extractor = Sequential(cnn_model.layers[:-1])
    mlp_feature_extractor = Sequential(mlp_model.layers[:-1])
except Exception as e:
    print(f"❌ Error loading fertilizer model or encoders: {e}")
    fert_model = None
    fert_scaler = None
    soil_encoder = None
    fert_encoder = None
    cnn_model = None
    mlp_model = None
    cnn_feature_extractor = None
    mlp_feature_extractor = None

# Endpoint: /predict-fertilizer
@fert_bp.route('/predict-fertilizer', methods=['POST'])
def recommend_fertilizer():
    if None in (fert_model, fert_scaler, soil_encoder, fert_encoder, cnn_feature_extractor, mlp_feature_extractor):
        return jsonify({"error": "Model or encoders not loaded properly"}), 500

    try:
        data = request.json
        print("📥 Fertilizer request data:", data)

        username = data.get('username')
        if not username:
            return jsonify({"error": "Username is required"}), 400

        # Get soil info from DB
        soil = get_user_soil_info(username)
        if not soil:
            return jsonify({"error": "User soil data not found"}), 404

        # Parse input
        temperature = float(data['temperature'])
        humidity = float(data['humidity'])
        moisture = float(data['moisture'])
        soil_type = data['soil_type']

        if not soil_type:
            return jsonify({"error": "Soil type is required"}), 400

        encoded_soil = soil_encoder.transform([soil_type])[0]

        # Raw features
        features = np.array([[temperature, humidity, moisture,
                              encoded_soil,
                              soil['nitrogen'], soil['potassium'], soil['phosphorous']]])
        print("📊 Raw features:", features)

        # Scale features
        scaled_features = fert_scaler.transform(features)
        print("📈 Scaled features:", scaled_features)

        # CNN input requires 3D
        cnn_input = scaled_features.reshape((scaled_features.shape[0], scaled_features.shape[1], 1))
        cnn_features = cnn_feature_extractor.predict(cnn_input)

        # MLP features
        mlp_features = mlp_feature_extractor.predict(scaled_features)

        # Combine features
        combined_features = np.hstack((cnn_features, mlp_features))

        # Predict
        prediction = fert_model.predict(combined_features)[0]
        fertilizer = fert_encoder.inverse_transform([prediction])[0]

        print("✅ Recommended fertilizer:", fertilizer)
        return jsonify({"recommended_fertilizer": fertilizer})

    except Exception as e:
        print("🔥 Fertilizer prediction exception:", str(e))
        return jsonify({"error": str(e)}), 500
