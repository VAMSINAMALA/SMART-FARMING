// src/components/PredictCrop.js

import React, { useState } from 'react';
import axios from 'axios';
import '../styles/PredictCrop.css';

const PredictCrop = () => {
  const [formData, setFormData] = useState({
    temperature: '',
    humidity: '',
    ph: '',
    rainfall: ''
  });

  const [prediction, setPrediction] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateInputs = () => {
    const { temperature, humidity, ph, rainfall } = formData;
    if (temperature < 8 || temperature > 43) return "Temperature must be between 8°C and 43°C.";
    if (humidity < 14 || humidity > 100) return "Humidity must be between 14% and 100%.";
    if (ph < 3.5 || ph > 9.5) return "Soil pH must be between 3.5 and 9.5.";
    if (rainfall < 20 || rainfall > 300) return "Rainfall must be between 20mm and 300mm.";
    return null;
  };

  const predictCrop = async () => {
    setLoading(true);
    const username = localStorage.getItem('username');

    if (!username) {
      setPrediction("❗ Please login first.");
      setLoading(false);
      return;
    }

    const error = validateInputs();
    if (error) {
      setPrediction(`❗ ${error}`);
      setLoading(false);
      return;
    }

    try {
      const res = await axios.post('http://127.0.0.1:5000/crop', {
        ...formData,
        username
      });

      if (res.data.recommended_crop) {
        setPrediction(res.data.recommended_crop);
      } else {
        setPrediction("❗ Unable to fetch recommendation.");
      }
    } catch (err) {
      console.error("Error predicting crop:", err);
      setPrediction("❗ Server error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="predict-crop-container">
      <form className="overlay-form">
        <input
          type="number"
          name="temperature"
          value={formData.temperature}
          onChange={handleChange}
          placeholder="Temperature "
          className="input temp"
          min="8"
          max="43"
          required
        />
        <input
          type="number"
          name="humidity"
          value={formData.humidity}
          onChange={handleChange}
          placeholder="Humidity"
          className="input humidity"
          min="14"
          max="100"
          required
        />
        <input
          type="number"
          name="ph"
          value={formData.ph}
          onChange={handleChange}
          placeholder="pH"
          className="input ph"
          step="0.1"
          min="3.5"
          max="9.5"
          required
        />
        <input
          type="number"
          name="rainfall"
          value={formData.rainfall}
          onChange={handleChange}
          placeholder="Rainfall"
          className="input rainfall"
          min="20"
          max="300"
          required
        />
      </form>

      <button className="predict-btn" onClick={predictCrop} disabled={loading}>
        {loading ? 'Predicting...' : 'Predict Crop'}
      </button>

      {prediction && (
        <div className="result">
          Recommended Crop: <span>{prediction.toUpperCase()}</span>
        </div>
      )}
    </div>
  );
};

export default PredictCrop;
