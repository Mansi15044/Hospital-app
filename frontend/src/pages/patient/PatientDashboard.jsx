import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import logo from '../../assets/Logo.png'; 
import './Dashboard.css';

const PatientDashboard = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="dashboard-wrapper">
            <aside className="sidebar">
                <div className="sidebar-logo">
                    <img src={logo} alt="Medical Mission Matters" />
                </div>
                <nav className="nav-menu">
                    <button className="nav-item active">🏠 Dashboard</button>
                    <button className="nav-item">📅 My Appointments</button>
                    <button className="nav-item">📄 Health Records</button>
                </nav>
                <button onClick={handleLogout} className="logout-btn">🚪 Sign Out</button>
            </aside>

            <main className="main-content">
                <header className="dashboard-header">
                    <div className="welcome-text">
                        <h1>Hello, {user?.name || 'Valued Patient'}</h1>
                        <p>Welcome to your Medical Mission portal.</p>
                    </div>
                    <button className="primary-action-btn">+ New Appointment</button>
                </header>

                <div className="stats-grid">
                    <div className="stat-card">
                        <h3>Status</h3>
                        <p className="stat-value" style={{color: '#00acc1'}}>Active</p>
                    </div>
                    <div className="stat-card">
                        <h3>Upcoming</h3>
                        <p className="stat-value">None</p>
                    </div>
                </div>
            </main>
        </div>
    );
};

// THIS LINE FIXES YOUR ERROR
export default PatientDashboard;