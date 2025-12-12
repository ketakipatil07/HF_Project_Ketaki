import React, { useState } from 'react';
import { Mail, Lock } from 'lucide-react';
import './Auth.css';

function Login({ onLogin, onSwitchToRegister }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = () => {
    if (!email || !password) {
      alert('Please fill in all fields');
      return;
    }
    onLogin(email, password);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleSubmit();
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1>Welcome Back</h1>
          <p>Login to access your medical records</p>
        </div>
        <div className="auth-body">
          <div className="form-group">
            <label className="form-label">Email / Username</label>
            <div className="input-wrapper">
              <Mail className="input-icon" size={20} />
              <input
                type="text"
                className="form-input"
                placeholder="Enter your email or username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyPress={handleKeyPress}
              />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <div className="input-wrapper">
              <Lock className="input-icon" size={20} />
              <input
                type="password"
                className="form-input"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={handleKeyPress}
              />
            </div>
          </div>
          <button onClick={handleSubmit} className="btn btn-primary">
            Login to Dashboard
          </button>
          <div className="auth-footer">
            Don't have an account?{' '}
            <span className="auth-link" onClick={onSwitchToRegister}>
              Register here
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;