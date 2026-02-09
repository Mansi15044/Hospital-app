import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../../context/AuthContext';
import API from '../../api/axios';
import logo from '../../assets/Logo.png';
import './Admin.css';
import DoctorManage from './DoctorManage'; 
import PatientList from './PatientList'; // Integrated the new component

const AdminDashboard = () => {
    const { user, logout } = useContext(AuthContext);
    const [stats, setStats] = useState({ totalPatients: 0, totalDoctors: 0 });
    const [activeTab, setActiveTab] = useState('overview'); 

    useEffect(() => {
        const fetchStats = async () => {
            try {
                // Fetching real-time stats from your MongoDB collections
                const res = await API.get('/admin/stats');
                setStats(res.data);
            } catch (err) {
                console.error("Error fetching admin stats", err);
            }
        };
        fetchStats();
    }, [activeTab]); // Refresh stats when switching tabs to stay updated

    return (
        <div className="admin-wrapper">
            <aside className="admin-sidebar">
                <img src={logo} alt="Branding" className="admin-logo-img" />
                <nav className="admin-nav">
                    <button 
                        className={`admin-nav-item ${activeTab === 'overview' ? 'active' : ''}`}
                        onClick={() => setActiveTab('overview')}
                    >📊 Overview</button>
                    
                    <button 
                        className={`admin-nav-item ${activeTab === 'doctors' ? 'active' : ''}`}
                        onClick={() => setActiveTab('doctors')}
                    >👨‍⚕️ Manage Doctors</button>
                    
                    <button 
                        className={`admin-nav-item ${activeTab === 'patients' ? 'active' : ''}`}
                        onClick={() => setActiveTab('patients')}
                    >👥 Patient List</button>
                    
                    <button 
                        className={`admin-nav-item ${activeTab === 'billing' ? 'active' : ''}`}
                        onClick={() => setActiveTab('billing')}
                    >💳 Billing</button>
                </nav>
                <button onClick={logout} className="admin-logout">Sign Out</button>
            </aside>

            <main className="admin-main">
                <header className="admin-header">
                    <h1>Administrator Command Center</h1>
                    <p>Welcome, {user?.name}. System status: <span className="status-online">Operational</span></p>
                </header>

                {/* --- DYNAMIC CONTENT RENDERING --- */}
                {activeTab === 'overview' && (
                    <>
                        <div className="admin-stats-container">
                            <div className="admin-stat-box">
                                <h3>Registered Patients</h3>
                                <p className="admin-stat-num">{stats.totalPatients}</p>
                            </div>
                            <div className="admin-stat-box">
                                <h3>Active Doctors</h3>
                                <p className="admin-stat-num">{stats.totalDoctors}</p>
                            </div>
                            <div className="admin-stat-box" style={{borderLeft: '4px solid #fbc02d'}}>
                                <h3>Pending Appointments</h3>
                                <p className="admin-stat-num">5</p>
                            </div>
                        </div>

                        <div className="admin-action-section">
                            <h2>Recent Activities</h2>
                            <div className="activity-list">
                                <div className="activity-item">New doctor registered recently</div>
                                <div className="activity-item">Database synchronized with MongoDB</div>
                            </div>
                        </div>
                    </>
                )}

                {activeTab === 'doctors' && <DoctorManage />}
                
                {/* Now rendering your actual PatientList component */}
                {activeTab === 'patients' && <PatientList />}

                {activeTab === 'billing' && (
                    <div className="admin-action-section">
                        <h2>Billing & Finance</h2>
                        <p>This module is currently being optimized for hospital use.</p>
                    </div>
                )}
            </main>
        </div>
    );
};

export default AdminDashboard;