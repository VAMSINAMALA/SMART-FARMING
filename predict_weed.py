# predict_weed.py
import pickle
import os
from keras.models import load_model
from keras.preprocessing.image import load_img, img_to_array
import numpy as np

# Paths
model_path = r"C:\Users\sanis\Downloads\CropRecommendation\backend\models\Weed\Advanced_models\cnn_model.h5"
encoder_path = r"C:\Users\sanis\Downloads\CropRecommendation\backend\models\Weed\Advanced_models\label_encoder.pkl"

# Image size used during training
img_size = (64, 64)

# Load model and label encoder
model = load_model(model_path)

# Prediction function
def predict_weed(image_path):
    # Load label mapping (assuming it's a dictionary)
    with open(encoder_path, "rb") as f:
        label_dict = pickle.load(f)  # Load as dictionary

    # Convert dictionary to class list
    class_names = [k for k, v in sorted(label_dict.items(), key=lambda item: item[1])]

    # Rest of your prediction code
    img = load_img(image_path, target_size=img_size)
    img_array = img_to_array(img) / 255.0
    img_array = np.expand_dims(img_array, axis=0)
    prediction = model.predict(img_array)
    predicted_idx = np.argmax(prediction)
    predicted_weed = class_names[predicted_idx]  
    weed = predicted_weed.replace('_', ' ').strip().lower()
    return weed
