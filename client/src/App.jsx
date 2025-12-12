import React, { useState, useEffect } from 'react';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import PatientDashboard from './components/Dashboard/PatientDashboard';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState(null);


  useEffect(() => {
    const savedUser = localStorage.getItem("userData");
    const loginFlag = localStorage.getItem("isLoggedIn");

    if (savedUser && loginFlag === "true") {
      setUserData(JSON.parse(savedUser));
      setIsLoggedIn(true);
      setCurrentView("dashboard");
    }
  }, []);

  // Login function
  const handleLogin = async (email, password) => {
    try {
      const response = await fetch('https://localhost:7066/api/Users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ UserName: email, Password: password })
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message || 'Login failed');

      const loggedInUser = {
        name: data.Name,
        patientId: data.PatientId,
        role: data.Role
      };

      setUserData(loggedInUser);
      setIsLoggedIn(true);
      setCurrentView('dashboard');

      localStorage.setItem("userData", JSON.stringify(loggedInUser));
      localStorage.setItem("isLoggedIn", "true");

    } catch (error) {
      console.error('Login error:', error);
      alert(error.message);
    }
  };

  
  const handleRegister = (formData) => {
    alert('Registration successful! Please login.');
    setCurrentView('login');
  };


  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserData(null);
    setCurrentView('login');

    localStorage.removeItem("userData");
    localStorage.removeItem("isLoggedIn");
  };

  return (
    <div className="app">
      {!isLoggedIn ? (
        currentView === 'login' ? (
          <Login
            onLogin={handleLogin}
            onSwitchToRegister={() => setCurrentView('register')}
          />
        ) : (
          <Register
            onRegister={handleRegister}
            onSwitchToLogin={() => setCurrentView('login')}
          />
        )
      ) : (
        <PatientDashboard
          userData={userData}
          onLogout={handleLogout}
        />
      )}
    </div>
  );
}

export default App;
