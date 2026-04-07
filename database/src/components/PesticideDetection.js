// src/components/PesticideDetection.js
import React, { useState } from 'react';
import axios from 'axios';
import '../styles/PesticideDetection.css';

const PesticideDetection = () => {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async () => {
    if (!image) {
      alert('Please upload an image first.');
      return;
    }

    const formData = new FormData();
    formData.append('image', image);

    setLoading(true);
    try {
      const res = await axios.post('http://127.0.0.1:5000/pest/pest-detect', formData);
      setResult(res.data);
    } catch (error) {
      console.error('Prediction failed:', error);
      setResult({ error: 'Prediction failed. Try again.' });
    }
    setLoading(false);
  };

  return (
    <div className="pest-detection-container">
      <h2>Pest Identification & Pesticide Recommendation</h2>
  
      <label htmlFor="image-upload" className="custom-upload-button">
        Upload Image
      </label>
      <input
        id="image-upload"
        type="file"
        accept="image/*"
        onChange={handleImageChange}
        style={{ display: 'none' }}
      />
  
      {preview && <img src={preview} alt="Preview" className="image-preview" />}
  
      <button onClick={handleSubmit} disabled={loading}>
        {loading ? 'Detecting...' : 'Identify Pest'}
      </button>
  
      {result && (
        <div className="result-box">
          {result.error ? (
            <p className="error">{result.error}</p>
          ) : (
            <>
              <h3>Predicted Pest: <span>{result.predicted_pest}</span></h3>
              <h3>Recommended Pesticide: <span>{result.recommended_pesticide}</span></h3>
            </>
          )}
        </div>
      )}
    </div>
  );  
};

export default PesticideDetection;
