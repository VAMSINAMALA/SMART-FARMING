// src/components/CropInfo.js
import React from 'react';
import '../styles/CropInfo.css';

const CropInfo = () => {
  return (
    <div className="crop-info-container">
      <h1>About Our Crop Recommendation System</h1>
      <p>
        Our intelligent crop recommendation system leverages advanced machine learning and real-time agricultural data to suggest the most suitable crop for your land.
      </p>
      <p>
        By analyzing soil nutrients (N, P, K), temperature, humidity, pH level, and rainfall, the system ensures precision farming and optimized yield.
      </p>
      <p>
        Designed for both small and large-scale farmers, this platform enhances productivity, minimizes resource usage, and provides integrated suggestions for fertilizers and pest control.
      </p>
      <p>
        All your inputs are securely stored and used to provide insights into future earnings, possible government loan schemes, and community discussions.
      </p>
    </div>
  );
};

export default CropInfo;
