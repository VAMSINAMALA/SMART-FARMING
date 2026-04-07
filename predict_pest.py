import pickle
import os
from keras.models import load_model
from keras.preprocessing.image import load_img, img_to_array
import numpy as np

# Define paths
MODEL_PATH = r"C:\Users\sanis\Downloads\CropRecommendation\backend\models\pest_rec\Advanced_models\AlexNet.h5"
ENCODER_PATH = r"C:\Users\sanis\Downloads\CropRecommendation\backend\models\pest_rec\Advanced_models\label_encoder.pkl"
IMG_SIZE = (64, 64)

# Load the model and label encoder
model = load_model(MODEL_PATH)
with open(ENCODER_PATH, "rb") as f:
    label_encoder = pickle.load(f)

# Function to predict the pest from the image
def predict_pest(image):
    img = load_img(image, target_size=IMG_SIZE)
    img_array = img_to_array(img) / 255.0
    img_array = np.expand_dims(img_array, axis=0)  # Add batch dimension
    prediction = model.predict(img_array)
    predicted_class_idx = np.argmax(prediction)
    predicted_class_name = label_encoder[predicted_class_idx]
    return predicted_class_name
