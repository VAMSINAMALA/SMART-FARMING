import React, { useState, useEffect } from 'react';
import '../styles/LoginSignup.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import UserInfoForm from './UserInfoForm';

function LoginSignup({ onLoginSuccess }) {
  const navigate = useNavigate();

  const [isSignup, setIsSignup] = useState(false);
  const [step, setStep] = useState(1);
  const [isLogin, setIsLogin] = useState(true); // show login by default

  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });

  useEffect(() => {
    const storedLogin = localStorage.getItem('isLogin');
    if (storedLogin === 'true') {
      navigate('/home');
    }
  }, [navigate]);

  const toggleMode = () => {
    setIsSignup(prev => !prev);
    setIsLogin(prev => !prev);
    setFormData({ username: '', password: '' });
    setStep(1);
  };

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleLogin = async () => {
    try {
      const res = await axios.post('http://127.0.0.1:5000/auth/login', {
        username: formData.username,
        password: formData.password
      });

      if (res.data?.login) {
        alert('Login successful');
        localStorage.setItem('username', formData.username);
        localStorage.setItem('isLogin', 'true');
        onLoginSuccess(formData.username);
        navigate('/home');
      } else {
        alert('Invalid credentials');
      }
    } catch (err) {
      console.error(err);
      alert('Error during login');
    }
  };

  const handleSignup = async () => {
    try {
      const res = await axios.post('http://127.0.0.1:5000/auth/signup', {
        username: formData.username,
        password: formData.password
      });

      if (res.data?.message === 'User registered successfully') {
        alert('Signup successful');
        localStorage.setItem('username', formData.username);
        setStep(2); // Go to user info step
      } else {
        alert(res.data?.message || 'Signup failed');
      }
    } catch (err) {
      console.error(err);
      alert('Error during signup');
    }
  };

  return (
    <div className="login-background">
      <div className="login-content">
        {isLogin && (
          <>
            <input
              name="username"
              placeholder="Username"
              onChange={handleChange}
              value={formData.username}
            />
            <input
              name="password"
              type="password"
              placeholder="Password"
              onChange={handleChange}
              value={formData.password}
            />
            <button onClick={handleLogin}>Login</button>
            <p onClick={toggleMode}>New user? Sign up</p>
          </>
        )}

        {isSignup && (
          <>
            {step === 1 && (
              <>
                <input
                  name="username"
                  placeholder="Set Username"
                  onChange={handleChange}
                  value={formData.username}
                />
                <input
                  name="password"
                  type="password"
                  placeholder="Set Password"
                  onChange={handleChange}
                  value={formData.password}
                />
                <button onClick={handleSignup}>Sign Up</button>
                <p onClick={toggleMode}>Already a user? Login</p>
              </>
            )}
            {step === 2 && (
              <UserInfoForm
                onComplete={() => {
                  onLoginSuccess(formData.username);
                  localStorage.setItem('isLogin', 'true');
                  navigate('/home');
                }}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default LoginSignup;
