import React, { useState } from 'react';
import { User, Mail, Phone, Calendar, Lock } from 'lucide-react';
import './Auth.css';
import { registerUser } from '../../api';

function Register({ onSwitchToLogin }) {
    const [formData, setFormData] = useState({
        email: "",
        phone: "",
        password: ""
    });

    const [confirmPassword, setConfirmPassword] = useState("");

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async () => {
        if (!formData.email || !formData.phone || !formData.password) {
            alert("Please fill in all fields");
            return;
        }

        if (formData.password !== confirmPassword) {
            alert("Passwords do not match");
            return;
        }

        try {
            const res = await registerUser(formData);

            console.log("REGISTER SUCCESS:", res.data);

            alert("Account created successfully!");
            onSwitchToLogin();
        } catch (err) {
            alert(err.response?.data?.message || "Registration failed");
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-header">
                    <h1>Create Account</h1>
                    <p>Register to access our medical services</p>
                </div>

                <div className="auth-body">

                   
                    <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <div className="input-wrapper">
                            <Mail className="input-icon" size={20} />
                            <input
                                type="email"
                                name="email"
                                className="form-input"
                                placeholder="Enter your email"
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                   
                    <div className="form-group">
                        <label className="form-label">Phone Number</label>
                        <div className="input-wrapper">
                            <Phone className="input-icon" size={20} />
                            <input
                                type="tel"
                                name="phone"
                                className="form-input"
                                placeholder="Phone Number"
                                value={formData.phone}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    
                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <div className="input-wrapper">
                            <Lock className="input-icon" size={20} />
                            <input
                                type="password"
                                name="password"
                                className="form-input"
                                placeholder="Create password"
                                value={formData.password}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    
                    <div className="form-group">
                        <label className="form-label">Confirm Password</label>
                        <div className="input-wrapper">
                            <Lock className="input-icon" size={20} />
                            <input
                                type="password"
                                className="form-input"
                                placeholder="Confirm password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                            />
                        </div>
                    </div>

                    <button onClick={handleSubmit} className="btn btn-primary">
                        Create Account
                    </button>

                    <div className="auth-footer">
                        Already have an account?{' '}
                        <span className="auth-link" onClick={onSwitchToLogin}>
                            Login here
                        </span>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default Register;