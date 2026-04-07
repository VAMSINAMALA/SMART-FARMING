import React, { useState } from 'react';
import axios from 'axios';
import '../styles/FertilizerPrediction.css';

const FertilizerPrediction = () => {
  const [formData, setFormData] = useState({
    temperature: '',
    humidity: '',
    moisture: '',
    soil_type: ''
  });

  const [fertilizer, setFertilizer] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const soilTypes = [
    "All soil types",
    "Loamy/Clayey",
    "Acidic/Neutral",
    "Loamy/Sandy",
    "Neutral/Acidic",
    "Avoid acidic soils",
    "Neutral/Alkaline",
    "Neutral/Slightly Acidic"
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const validateInput = () => {
    const { temperature, humidity, moisture } = formData;
    if (
      temperature < 10 || temperature > 50 ||
      humidity < 10 || humidity > 90 ||
      moisture < 10 || moisture > 60
    ) {
      setError('Please enter valid values:\nTemperature (10–50°C), Humidity (10–90%), Moisture (10–60%)');
      return false;
    }
    return true;
  };

  const predictFertilizer = async () => {
    if (!validateInput()) return;

    setLoading(true);
    try {
      const username = localStorage.getItem('username');
      const response = await axios.post('http://127.0.0.1:5000/predict-fertilizer', {
        ...formData,
        username
      });

      setFertilizer(response.data.recommended_fertilizer);
    } catch (error) {
      console.error("Fertilizer prediction error:", error);
      setFertilizer("Error predicting fertilizer.");
    }
    setLoading(false);
  };

  return (
    <div className="fertilizer-prediction-container">
      <div className="overlay-form">
        {Object.keys(formData).map((field) => (
          <div key={field}>
            {field === 'soil_type' ? (
              <select
                name="soil_type"
                value={formData.soil_type}
                onChange={handleChange}
                className="input soil"
              >
                <option value="">Select Soil Type</option>
                {soilTypes.map((soil) => (
                  <option key={soil} value={soil}>{soil}</option>
                ))}
              </select>
            ) : (
              <input
                type="number"
                name={field}
                value={formData[field]}
                onChange={handleChange}
                className={`input ${field}`}
                placeholder={field.replace(/_/g, ' ').toUpperCase()}
              />
            )}
          </div>
        ))}
      </div>

      {error && <p className="error-msg">{error}</p>}

      <button onClick={predictFertilizer} disabled={loading} className="predict-btn">
        {loading ? 'Predicting...' : 'Get Fertilizer'}
      </button>

      {fertilizer && (
        <div className="result">
          <h3>Recommended Fertilizer: <span>{fertilizer}</span></h3>
        </div>
      )}
    </div>
  );
};

export default FertilizerPrediction;
