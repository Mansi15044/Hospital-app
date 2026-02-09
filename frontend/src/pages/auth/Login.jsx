import React, { useState, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import API from '../../api/axios';
import logo from '../../assets/Logo.png'; 
import './Login.css';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('patient');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false); // NEW: State for button spinner
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true); // Start animation
        try {
            const res = await API.post('/auth/login', { email, password, role });
            
            if (res.data.user.role !== role) {
                alert(`Unauthorized: This account is not registered as a ${role}. ⚠️`);
                setLoading(false);
                return;
            }

            login(res.data.user, res.data.token);
            
            // Redirection logic based on database role
            if (res.data.user.role === 'admin') navigate('/admin');
            else if (res.data.user.role === 'patient') navigate('/patient');
            else navigate('/super');
        } catch (err) {
            alert(err.response?.data?.message || "Login failed ❌");
        } finally {
            setLoading(false); // Stop animation
        }
    };

    return (
        <div className="login-container">
            <div className="login-box">
                <div className="login-left">
                    <div className="login-welcome">
                        <h2>Welcome</h2>
                        <p>Sign in/up to continue to your dashboard</p>
                    </div>

                    <form onSubmit={handleLogin} className="login-form">
                        <div className="form-group">
                            <label>Email Address</label>
                            <input 
                                type="email" 
                                placeholder="admin@medical.com" 
                                onChange={(e) => setEmail(e.target.value)} 
                                required 
                            />
                        </div>

                        <div className="form-group password-field">
                            <label>Password</label>
                            <input 
                                type={showPassword ? "text" : "password"} 
                                placeholder="••••••••" 
                                onChange={(e) => setPassword(e.target.value)} 
                                required 
                            />
                            <span 
                                className="password-toggle-icon" 
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? "👁️" : "👁️‍🗨️"}
                            </span>
                        </div>

                        <div className="form-group">
                            <label>Login as:</label>
                            <select 
                                className="role-select"
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                                required
                            >
                                <option value="patient">User</option>
                                <option value="admin">Admin</option>
                            </select>
                        </div>

                        <button type="submit" className="btn-login" disabled={loading}>
                            {loading ? <div className="spinner"></div> : "Login"}
                        </button>
                    </form>
                    
                    <div className="auth-options">
                        <Link to="/forgot-password" intrinsic="none" className="forgot-password-link">
                            Forgot Password?
                        </Link>
                        <p className="register-text">
                            New user? <Link to="/register" className="register-now-link">Register Now</Link>
                        </p>
                    </div>
                </div>

                <div className="login-right">
                    <div className="logo-section">
                        <img src={logo} alt="Medical Mission Matters Logo" className="main-logo" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;