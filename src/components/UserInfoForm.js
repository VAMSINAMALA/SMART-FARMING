// src/components/UserInfoForm.js

import React, { useState, useEffect } from 'react';
import '../styles/UserInfoForm.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const UserInfoForm = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '',
    contact: '',
    state: '',
    district: '',
    area: '',
    nitrogen: '',
    phosphorus: '',
    potassium: ''
  });

  const [statesData, setStatesData] = useState([]);
  const [districts, setDistricts] = useState([]);

  useEffect(() => {
    fetch('/states-and-districts.json')
      .then((res) => res.json())
      .then((data) => {
        setStatesData(data.states);
      })
      .catch((err) => {
        console.error('Failed to load states:', err);
      });
  }, []);

  useEffect(() => {
    const selected = statesData.find(s => s.state === formData.state);
    setDistricts(selected ? selected.districts : []);
  }, [formData.state, statesData]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const {
      nitrogen, phosphorus, potassium, area
    } = formData;

    if (nitrogen < 0 || nitrogen > 140) return alert("Nitrogen must be between 0 and 140 kg/ha.");
    if (phosphorus < 5 || phosphorus > 145) return alert("Phosphorus must be between 5 and 145 kg/ha.");
    if (potassium < 5 || potassium > 205) return alert("Potassium must be between 5 and 205 kg/ha.");
    if (area <= 0) return alert("Area must be a positive number.");

    const payload = {
      username: localStorage.getItem('username'),
      name: formData.name,
      age: formData.age,
      gender: formData.gender,
      contact: formData.contact,
      state: formData.state,
      district: formData.district,
      area: formData.area,
      N: formData.nitrogen,
      P: formData.phosphorus,
      K: formData.potassium
    };

    try {
      await axios.post('http://127.0.0.1:5000/user-info', payload);
      alert('User information saved successfully!');
      navigate('/home');
    } catch (error) {
      console.error(error);
      alert('Error saving information.');
    }
  };

  return (
    <div className="user-info-container">
      <form onSubmit={handleSubmit} className="user-info-form">
        <h2>User & Land Information</h2>

        <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
        <input type="number" name="age" placeholder="Age" value={formData.age} onChange={handleChange} required />
        
        <select name="gender" value={formData.gender} onChange={handleChange} required>
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>

        <input type="tel" name="contact" placeholder="Contact Number" value={formData.contact} onChange={handleChange} required />
        
        <select name="state" value={formData.state} onChange={handleChange} required>
          <option value="">Select State</option>
          {statesData.map((s, i) => (
            <option key={i} value={s.state}>{s.state}</option>
          ))}
        </select>

        <select name="district" value={formData.district} onChange={handleChange} required>
          <option value="">Select District</option>
          {districts.map((d, i) => (
            <option key={i} value={d}>{d}</option>
          ))}
        </select>

        <input type="number" name="area" placeholder="Area in Acres" value={formData.area} onChange={handleChange} />
        <input type="number" name="nitrogen" placeholder="Nitrogen (N)" value={formData.nitrogen} onChange={handleChange} min="0" max="140" required />
        <input type="number" name="phosphorus" placeholder="Phosphorus (P)" value={formData.phosphorus} onChange={handleChange} min="5" max="145" required />
        <input type="number" name="potassium" placeholder="Potassium (K)" value={formData.potassium} onChange={handleChange} min="5" max="205" required />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default UserInfoForm;
