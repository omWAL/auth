import React, { useState } from 'react';
import "../styles/AuthForm.css";
import { apiClient } from '../api';



const AuthForm = ({ onAuthSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ username: '', email: '', password: '', role: 'ADMIN' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const endpoint = isLogin ? "/login" : "/register";
    const data = await apiClient(endpoint, "POST", formData);

    if (data.success) {
      if (isLogin) {
        localStorage.setItem("accessToken", data.data.accessToken);
        onAuthSuccess(data.data.user);
      } else {
        alert("Registered! Now please login.");
        setIsLogin(true);
      }
    } else {
      alert(data.message || "Something went wrong");
    }
    setLoading(false);
  };

  return (
  <div className="auth-container">
    <div className="auth-card">
      
      <h1 className="auth-title">Auth Form</h1>

      <h2 className="auth-subtitle">
        {isLogin ? "Login to your account" : "Create a new account"}
      </h2>

      <form onSubmit={handleSubmit} className="auth-form">
        
        <input
          type="text"
          placeholder="Username"
          className="auth-input"
          onChange={(e) =>
            setFormData({ ...formData, username: e.target.value })
          }
        />

        {!isLogin && (
          <input
            type="email"
            placeholder="Email"
            className="auth-input"
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />
        )}

        <input
          type="password"
          placeholder="Password"
          className="auth-input"
          onChange={(e) =>
            setFormData({ ...formData, password: e.target.value })
          }
        />

        <button className="auth-button">
          {loading ? "Processing..." : isLogin ? "Login" : "Register"}
        </button>
      </form>

      <p className="auth-switch-text">
        {isLogin ? "Don't have an account?" : "Already have an account?"}
      </p>

      <button
        onClick={() => setIsLogin(!isLogin)}
        className="auth-switch-btn"
      >
        {isLogin ? "Register" : "Login"}
      </button>
    </div>
  </div>
);
};

export default AuthForm;