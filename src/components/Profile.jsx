import React from 'react';
import { apiClient } from '../api';
import "../styles/Profile.css";


const Profile = ({ user, onLogout }) => {
  const handleLogout = async () => {
    await apiClient("/logout", "POST");
    localStorage.removeItem("accessToken");
    onLogout();
  };
return (
  <div className="profile-container">
    <div className="profile-card">
      
      <h1 className="profile-title">Profile</h1>

      <h2 className="profile-welcome">
        Welcome, {user.username}!
      </h2>

      <p className="profile-email">{user.email}</p>

      <div className="profile-info">
        <p><strong>Role:</strong> {user.role}</p>
        <p><strong>ID:</strong> {user._id}</p>
      </div>

      <button onClick={handleLogout} className="logout-button">
        Logout
      </button>

    </div>
  </div>
);
};

export default Profile;