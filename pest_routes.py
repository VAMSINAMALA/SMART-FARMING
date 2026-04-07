from flask import Blueprint, request, jsonify
import os
import pandas as pd
from routes.predict_pest import predict_pest


pest_bp = Blueprint('pest', __name__)

# Paths
CSV_PATH = r"C:\Users\sanis\Downloads\CropRecommendation\backend\data\Pesticides.csv"
TEMP_DIR = 'temp'  # Directory to temporarily store images

# Load pesticide data
pesticide_df = pd.read_csv(CSV_PATH)

# Ensure the 'temp' directory exists
if not os.path.exists(TEMP_DIR):
    os.makedirs(TEMP_DIR)

@pest_bp.route('/pest-detect', methods=['POST'])
def detect_pest():
    try:
        # Read image file
        img_file = request.files.get('image')
        if not img_file or img_file.filename == '':
            return jsonify({"error": "No image provided"}), 400

        # Save the uploaded image temporarily in the 'temp' folder
        temp_img_path = os.path.join(TEMP_DIR, img_file.filename)
        img_file.save(temp_img_path)

        # Predict pest using the imported function
        predicted_pest = predict_pest(temp_img_path)
        print(f"Predicted pest: {predicted_pest}")

        # Get pesticide recommendation
        pest_row = pesticide_df[pesticide_df['Pest Name'].str.lower() == predicted_pest.lower()]
        if pest_row.empty:
            return jsonify({
                "predicted_pest": predicted_pest,
                "recommended_pesticide": "No pesticide recommendation found."
            })

        pesticide = pest_row['Most Commonly Used Pesticides'].values[0]

        return jsonify({
            "predicted_pest": predicted_pest,
            "recommended_pesticide": pesticide
        })

    except Exception as e:
        print(f"⚠️ Prediction error: {str(e)}")
        return jsonify({"error": f"Prediction failed: {str(e)}"}), 500
