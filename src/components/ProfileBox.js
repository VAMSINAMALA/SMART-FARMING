import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/ProfileBox.css';

const ProfileBox = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const username = localStorage.getItem('username');

  const handleLogout = () => {
    localStorage.removeItem('username');
    navigate('/');
  };

  const handleCustomize = () => {
    navigate('/user-info'); // Navigate to user info form for editing
  };

  return (
    <div className="profile-box">
      <button className="profile-btn" onClick={() => setOpen(!open)}>
        {username?.charAt(0).toUpperCase() || 'U'}
      </button>
      {open && (
        <div className="profile-dropdown">
          <p className="profile-user">Hello, {username}</p>
          <hr />
          <button onClick={handleCustomize}>Customize Your Info</button>
          <button onClick={handleLogout}>Logout</button>
        </div>
      )}
    </div>
  );
};

export default ProfileBox;
