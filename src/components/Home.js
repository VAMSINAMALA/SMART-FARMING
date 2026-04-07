// src/components/Home.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FaSeedling, FaFlask, FaBug, FaLeaf,
  FaMoneyBill, FaChartLine, FaUsers,FaHistory
} from 'react-icons/fa';

import '../styles/Home.css';

const buttonData = [
  { label: 'Predict Crop', icon: <FaSeedling />, path: '/crop' },
  { label: 'Fertilizer Prediction', icon: <FaFlask />, path: '/fertilizer-predict' },
  { label: 'Pest Detection', icon: <FaBug />, path: '/pest-detect' },
  { label: 'Weed Detection', icon: <FaLeaf />, path: '/weed-detect' },
  { label: 'View Loans', icon: <FaMoneyBill />, path: '/loan' },
  { label: 'Predict Earnings', icon: <FaChartLine />, path: '/earnings' },
  { label: 'Community Forum', icon: <FaUsers />, path: '/forum' },
  { label: 'API History', icon: <FaHistory />, path: '/History' }
];

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="home-grid-fixed">
        {buttonData.map((btn, index) => (
          <button
            key={index}
            className="home-button"
            onClick={() => navigate(btn.path)}
          >
            <div className="icon">{btn.icon}</div>
            <div className="label">{btn.label}</div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Home;
