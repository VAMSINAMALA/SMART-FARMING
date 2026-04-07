// src/components/Navbar.js
import React from 'react';
import { Link } from 'react-router-dom';
import ProfileBox from './ProfileBox';
import '../styles/Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
  <div className="navbar-left">
    <h2 className="navbar-title">Welcome to Farmify</h2>
    <ul className="nav-links">
      <li><Link to="/home">Home</Link></li>
      <li><Link to="/crop-info">About</Link></li>
      <li><Link to="/crop">Crop Prediction</Link></li>
      <li><Link to="/fertilizer-predict">Fertilizer</Link></li>
      <li><Link to="/pest-detect">Pest Detection</Link></li>
      <li><Link to="/weed-detect">Weed Detection</Link></li>
      <li><Link to="/loan">Loans</Link></li>
      <li><Link to="/earnings">Earnings</Link></li>
      <li><Link to="/forum">Forum</Link></li>
      <li><Link to="/History">API History</Link></li>
    </ul>
  </div>
  <ProfileBox />
</nav>

  );
};

export default Navbar;
