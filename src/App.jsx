import React, { useState, useEffect } from 'react';
import AuthForm from './components/AuthForm';
import Profile from './components/Profile';
import { apiClient } from './api';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if user is already logged in when the app starts
  useEffect(() => {
    const checkUser = async () => {
      const token = localStorage.getItem("accessToken");
      if (token) {
        const data = await apiClient("/current-user");
        if (data.success) setUser(data.data);
        else localStorage.removeItem("accessToken");
      }
      setLoading(false);
    };
    checkUser();
  }, []);

  if (loading) return <div className="text-center mt-20">Loading App...</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <h1 className="text-center text-3xl font-bold text-gray-800 mb-8">
        FreeAPI Auth Project
      </h1>
      {user ? (
        <Profile user={user} onLogout={() => setUser(null)} />
      ) : (
        <AuthForm onAuthSuccess={(userData) => setUser(userData)} />
      )}
    </div>
  );
}

export default App;