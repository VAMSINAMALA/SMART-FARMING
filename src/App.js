import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

import LoginSignup from './components/LoginSignup';
import UserInfoForm from './components/UserInfoForm';
import Home from './components/Home';
import CropInfo from './components/CropInfo';
import PredictCrop from './components/PredictCrop';
import FertilizerPrediction from './components/FertilizerPrediction';
import PesticideDetection from './components/PesticideDetection';
import WeedDet from './components/weeddet';
import DisplayLoan from './components/displayLoan';
import PredictEarnings from './components/PredictEarnings';
import CommunityForum from './components/CommunityForum';
import Navbar from './components/Navbar';
import History from './components/History';
import PrivateRoute from './components/PrivateRoute';

const App = () => {
  const location = useLocation();

  const handleLoginSuccess = (username) => {
    localStorage.setItem('username', username);
  };

  const isLoggedIn = !!localStorage.getItem('username');
  const showNavbar = isLoggedIn && location.pathname !== '/';

  return (
    <>
      {showNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<LoginSignup onLoginSuccess={handleLoginSuccess} />} />
        <Route path="/user-info" element={<UserInfoForm />} />
        <Route path="/home" element={<PrivateRoute><Home /></PrivateRoute>} />
        <Route path="/crop-info" element={<PrivateRoute><CropInfo /></PrivateRoute>} />
        <Route path="/crop" element={<PrivateRoute><PredictCrop /></PrivateRoute>} />
        <Route path="/fertilizer-predict" element={<PrivateRoute><FertilizerPrediction /></PrivateRoute>} />
        <Route path="/pest-detect" element={<PrivateRoute><PesticideDetection /></PrivateRoute>} />
        <Route path="/weed-detect" element={<PrivateRoute><WeedDet /></PrivateRoute>} />
        <Route path="/loan" element={<PrivateRoute><DisplayLoan /></PrivateRoute>} />
        <Route path="/earnings" element={<PrivateRoute><PredictEarnings /></PrivateRoute>} />
        <Route path="/forum" element={<PrivateRoute><CommunityForum /></PrivateRoute>} />
        <Route path="/history" element={<PrivateRoute><History /></PrivateRoute>} />
      </Routes>
    </>
  );
};

export default App;
