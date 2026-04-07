// src/components/weeddet.js
import React, { useState } from 'react';
import axios from 'axios';
import '../styles/weeddet.css';

const WeedDetection = () => {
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
      const res = await axios.post('http://127.0.0.1:5000//weed/weed-detect', formData);
      setResult(res.data);
    } catch (error) {
      console.error('Prediction failed:', error);
      setResult({ error: 'Prediction failed. Try again.' });
    }
    setLoading(false);
  };

  return (
    <div className="weed-detection-container">
      <h2>Weed Detection & Herbicide Recommendation</h2>

      <label htmlFor="imageUpload" className="custom-upload-button">
        Upload Image
      </label>
      <input
        type="file"
        id="imageUpload"
        accept="image/*"
        onChange={handleImageChange}
        style={{ display: 'none' }} // <--- hide the actual input
      />
      {preview && <img src={preview} alt="Preview" className="image-preview" />}

      <button onClick={handleSubmit} disabled={loading}>
        {loading ? 'Detecting...' : 'Identify Weed'}
      </button>

      {result && (
        <div className="result-box">
          {result.error ? (
            <p className="error">{result.error}</p>
          ) : (
            <>
              <h3>Predicted Weed: <span>{result.predicted_weed}</span></h3>
              <h3>Recommended Herbicide: <span>{result.recommended_herbicide}</span></h3>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default WeedDetection;
