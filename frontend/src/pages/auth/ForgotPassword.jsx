import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../../api/axios';
import logo from '../../assets/Logo.png'; 
import './Login.css';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [showSuccess, setShowSuccess] = useState(false); // State for the professional overlay

    const handleReset = async (e) => {
        e.preventDefault();
        try {
            await API.post('/auth/forgot-password', { email });
            setShowSuccess(true); // Trigger the overlay on success
        } catch (err) {
            alert(err.response?.data?.message || "Request failed. Please check your connection.");
        }
    };

    return (
        <div className="login-container">
            <div className="login-box">
                {/* 1. Success Overlay */}
                {showSuccess && (
                    <div className="success-overlay">
                        <div className="success-content">
                            <div className="checkmark-circle">
                                <div className="checkmark draw"></div>
                            </div>
                            <h3>Email Sent!</h3>
                            <p>We've sent a recovery link to <strong>{email}</strong>. Please check your inbox.</p>
                            <Link to="/login" className="btn-login" style={{textDecoration: 'none', display: 'inline-block', marginTop: '20px'}}>
                                Back to Login
                            </Link>
                        </div>
                    </div>
                )}

                {/* 2. Left side: Recovery Form */}
                <div className="login-left">
                    <div className="login-welcome">
                        <h2 style={{ color: '#00acc1' }}>Recover Password</h2>
                        <p>Enter your email to receive a secure reset link.</p>
                    </div>

                    <form onSubmit={handleReset} className="login-form">
                        <div className="form-group">
                            <label>Registered Email</label>
                            <input 
                                type="email" 
                                placeholder="yourname@medical.com" 
                                onChange={(e) => setEmail(e.target.value)} 
                                required 
                            />
                        </div>
                        <button type="submit" className="btn-login">Send Reset Link</button>
                    </form>
                    
                    <Link to="/login" className="forgot-password-link">
                        ← Back to Login
                    </Link>
                </div>

                {/* 3. Right side: Branding Area */}
                <div className="login-right">
                    <div className="logo-section">
                        <img src={logo} alt="Logo" className="main-logo" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;