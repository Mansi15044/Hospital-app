import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../../api/axios';
import logo from '../../assets/Logo.png'; 
import './Login.css';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '', 
        email: '', 
        password: '', 
        phone: '', 
        age: '', 
        gender: 'Male', 
        role: 'patient' 
    });
    const [agreed, setAgreed] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        if (!agreed) return alert("Please agree to the Terms & Privacy Policy. ⚠️");

        try {
            // FIX: Map the UI display label to the exact schema enum values
            const finalData = { 
                ...formData, 
                age: Number(formData.age), // Required numeric conversion
                // Ensures "Patient / User" becomes "patient" for the database
                role: formData.role === "patient" ? "patient" : formData.role.toLowerCase() 
            };

            console.log("SENDING DATA:", finalData); // Debug log

            await API.post('/auth/register', finalData);
            setShowSuccess(true); 
        } catch (err) {
            // Displays specific backend validation errors (e.g., Duplicate Email)
            console.error("MISSION ERROR:", err.response?.data);
            alert(err.response?.data?.message || "Registration failed. Check browser console.");
        }
    };

    return (
        <div className="login-container">
            {showSuccess && (
                <div className="success-overlay">
                    <div className="success-modal">
                        <div className="modal-icon">🎉</div>
                        <h3>Welcome to the Mission!</h3>
                        <p>Your {formData.role} account is ready.</p>
                        <button onClick={() => navigate('/login')} className="btn-login">Go to Login</button>
                    </div>
                </div>
            )}

            <div className="login-box register-box">
                <div className="login-left">
                    <div className="login-welcome">
                        <h2 style={{ color: '#00acc1' }}>Create Account</h2>
                        <p>Join the medical mission today.</p>
                    </div>

                    <form onSubmit={handleRegister} className="login-form">
                        <div className="form-row">
                            <div className="form-group">
                                <label>Full Name</label>
                                <input type="text" placeholder="Mansi Mehta" required
                                    onChange={(e) => setFormData({...formData, name: e.target.value})} />
                            </div>
                            <div className="form-group">
                                <label>Email Address</label>
                                <input type="email" placeholder="mansi@gmail.com" required
                                    onChange={(e) => setFormData({...formData, email: e.target.value})} />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group password-field">
                                <label>Password</label>
                                <div className="input-with-icon">
                                    <input 
                                        type={showPassword ? "text" : "password"} 
                                        placeholder="••••••••" required
                                        onChange={(e) => setFormData({...formData, password: e.target.value})} 
                                    />
                                    <span className="eye-icon" onClick={() => setShowPassword(!showPassword)}>
                                        {showPassword ? "👁️" : "👁️‍🗨️"}
                                    </span>
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Phone Number</label>
                                <input type="text" placeholder="123456789" required
                                    onChange={(e) => setFormData({...formData, phone: e.target.value})} />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>Age</label>
                                <input type="number" placeholder="25" required
                                    onChange={(e) => setFormData({...formData, age: e.target.value})} />
                            </div>
                            <div className="form-group">
                                <label>Gender</label>
                                <select className="role-select" style={{ marginBottom: 0 }}
                                    onChange={(e) => setFormData({...formData, gender: e.target.value})}>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Register as a:</label>
                            <select className="role-select" 
                                value={formData.role}
                                onChange={(e) => setFormData({...formData, role: e.target.value})}>
                                <option value="patient">Patient / User</option>
                                <option value="admin">Administrator</option>
                            </select>
                        </div>

                        <div className="terms-container">
                            <label className="custom-checkbox">
                                <input type="checkbox" checked={agreed} onChange={() => setAgreed(!agreed)} />
                                <span className="checkmark-box"></span>
                                I agree to the <span className="terms-link">Terms & Privacy Policy</span>
                            </label>
                        </div>

                        <button type="submit" className="btn-login">Register Now</button>
                    </form>
                    <p className="forgot-pass" style={{ marginTop: '15px' }}>
                        Already have an account? <Link to="/login" style={{color: '#00acc1', fontWeight: 'bold'}}>Login</Link>
                    </p>
                </div>

                <div className="login-right">
                    <div className="logo-section">
                        <img src={logo} alt="Medical Mission Matters Logo" className="main-logo" />
                        <div className="branding-text">
                            <h3 style={{ color: '#0d47a1', marginTop: '15px', letterSpacing: '2px' }}>JOIN US</h3>
                            <p style={{ fontSize: '11px', color: '#666' }}>Changing Lives Together</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;