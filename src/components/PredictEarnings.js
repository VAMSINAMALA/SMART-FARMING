import React, { useState } from 'react';
import axios from 'axios';
import '../styles/PredictEarnings.css';

const cropOptions = [
  "rice", "maize", "cotton", "coconut", "papaya", "orange", "apple",
  "muskmelon", "watermelon", "grapes", "mango", "banana", "pomegranate",
  "lentil", "blackgram", "mungbean", "mothbeans", "pigeonpeas",
  "kidneybeans", "chickpea", "coffee"
];

const PredictEarnings = () => {
  const [selectedCrop, setSelectedCrop] = useState('');
  const [earnings, setEarnings] = useState(null);
  const [error, setError] = useState(null);

  const handleEstimate = () => {
    if (!selectedCrop) {
      setError('Please select a crop.');
      return;
    }

    axios.post('http://127.0.0.1:5000/cost/estimate', {
      username: localStorage.getItem('username'),
      crop: selectedCrop
    })
    .then(response => {
      setEarnings(response.data);
      setError(null);
    })
    .catch(error => {
      setError('Error fetching earnings');
      setEarnings(null);
    });
  };

  return (
    <div className="earnings-container">
      <h2>Predict Your Earnings</h2>
      
      <select
        value={selectedCrop}
        onChange={(e) => setSelectedCrop(e.target.value)}
        className="crop-dropdown"
      >
        <option value="">-- Select Crop --</option>
        {cropOptions.map((crop, index) => (
          <option key={index} value={crop}>
            {crop.charAt(0).toUpperCase() + crop.slice(1)}
          </option>
        ))}
      </select>

      <button onClick={handleEstimate}>Estimate Earnings</button>

      {error && <p className="error">{error}</p>}

      {earnings ? (
        <div className="earnings-details">
          <p><strong>Yield per Acre:</strong> {earnings.yield_per_acre} kg</p>
          <p><strong>Market Price:</strong> ₹{earnings.market_price} /kg</p>
          <p><strong>Total Estimated Income:</strong> ₹{earnings.estimated_income}</p>
        </div>
      ) : (
        <p>Please select a crop and click "Estimate Earnings".</p>
      )}
    </div>
  );
};

export default PredictEarnings;
