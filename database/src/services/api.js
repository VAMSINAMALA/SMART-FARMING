 
// C:\Users\sanis\Downloads\CropRecommendation\frontend\src\services\api.js

import axios from 'axios';

const API_BASE = 'http://localhost:5000';

export const loginUser = async (data) => {
  try {
    const res = await axios.post(`${API_BASE}/auth/login`, data);
    return res.data;
  } catch (err) {
    return { success: false };
  }
};

export const sendOTP = async (data) => {
  try {
    const url = data.verify ? `${API_BASE}/auth/verify-otp` : `${API_BASE}/auth/send-otp`;
    const res = await axios.post(url, data);
    return res.data;
  } catch (err) {
    return { success: false };
  }
};

export const saveUserInfo = async (data) => {
  try {
    const res = await axios.post(`${API_BASE}/user/save-info`, data);
    return res.data;
  } catch (err) {
    return { success: false };
  }
};
