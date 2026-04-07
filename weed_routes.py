# weed_routes.py
from flask import Blueprint, request, jsonify
import os
import pandas as pd
from routes.predict_weed import predict_weed

weed_bp = Blueprint('weed', __name__)

CSV_PATH = r"C:\Users\sanis\Downloads\CropRecommendation\backend\data\herbicides.csv"
TEMP_DIR = 'temp'

# Load herbicide recommendation data
herbicide_df = pd.read_csv(CSV_PATH)
herbicide_df.columns = herbicide_df.columns.str.strip()  # Clean column names

# Ensure the temp directory exists
if not os.path.exists(TEMP_DIR):
    os.makedirs(TEMP_DIR)

@weed_bp.route('/weed-detect', methods=['POST'])
def detect_weed():
    try:
        # Get uploaded image
        img_file = request.files.get('image')
        if not img_file or img_file.filename == '':
            return jsonify({"error": "No image provided"}), 400

        # Save temporarily
        temp_img_path = os.path.join(TEMP_DIR, img_file.filename)
        img_file.save(temp_img_path)

        # Predict weed name
        predicted_weed = predict_weed(temp_img_path)
        print(f"Predicted weed: {predicted_weed}")
        

        # Match with herbicide recommendation
        if 'Weed Name' not in herbicide_df.columns:
            return jsonify({"error": "'Weed Name' column not found in herbicide data."}), 500

        weed_row = herbicide_df[herbicide_df['Weed Name'].str.lower() == predicted_weed.lower()]
        if weed_row.empty:
            return jsonify({
                "predicted_weed": predicted_weed,
                "recommended_herbicide": "No herbicide recommendation found."
            })

        herbicide = weed_row['Most Used Herbicide'].values[0]

        return jsonify({
            "predicted_weed": predicted_weed,
            "recommended_herbicide": herbicide
        })

    except Exception as e:
        print(f"⚠️ Prediction error: {str(e)}")
        return jsonify({"error": f"Prediction failed: {str(e)}"}), 500
