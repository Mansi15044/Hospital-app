import React, { useState, useEffect } from 'react';
import API from '../../api/axios';
import './Admin.css';

const DoctorManage = () => {
    const [doctors, setDoctors] = useState([]);
    const [formData, setFormData] = useState({
        name: '', specialization: '', experience: '',
        consultationFee: '', availableDays: '', 
        startTime: '', endTime: '', email: '' 
    });

    useEffect(() => {
        fetchDoctors();
    }, []);

    const fetchDoctors = async () => {
        try {
            const res = await API.get('/doctors');
            setDoctors(res.data);
        } catch (err) {
            console.error("Failed to fetch doctors", err);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await API.post('/doctors/add', formData);
            alert("Doctor added successfully! ✅");
            setFormData({ name: '', specialization: '', experience: '', consultationFee: '', availableDays: '', startTime: '', endTime: '', email: '' });
            fetchDoctors(); 
        } catch (err) {
            alert("Error: " + (err.response?.data?.message || "Failed to add doctor"));
        }
    };

    const deleteDoctor = async (id) => {
        if (window.confirm("Are you sure you want to remove this doctor from the mission?")) {
            try {
                await API.delete(`/doctors/${id}`);
                fetchDoctors();
            } catch (err) {
                alert("Delete failed");
            }
        }
    };

    return (
        <div className="admin-content-inner">
            <h2 className="section-title">Doctor Management</h2>
            
            <form onSubmit={handleSubmit} className="admin-form-grid">
                <input type="text" placeholder="Doctor Name" value={formData.name} required
                    onChange={(e) => setFormData({...formData, name: e.target.value})} />
                <input type="email" placeholder="Doctor Email" value={formData.email} required
                    onChange={(e) => setFormData({...formData, email: e.target.value})} />
                <input type="text" placeholder="Specialization (e.g. Cardiology)" value={formData.specialization} required
                    onChange={(e) => setFormData({...formData, specialization: e.target.value})} />
                <input type="number" placeholder="Consultation Fee (₹)" value={formData.consultationFee} required
                    onChange={(e) => setFormData({...formData, consultationFee: e.target.value})} />
                <input type="text" placeholder="Available Days" value={formData.availableDays}
                    onChange={(e) => setFormData({...formData, availableDays: e.target.value})} />
                <button type="submit" className="primary-action-btn">Register New Doctor</button>
            </form>

            <div className="table-container">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Specialization</th>
                            <th>Fees</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {doctors.map(doc => (
                            <tr key={doc._id}>
                                <td>{doc.name}</td>
                                <td>{doc.specialization}</td>
                                <td>₹{doc.consultationFee}</td>
                                <td>
                                    <button onClick={() => deleteDoctor(doc._id)} className="delete-btn">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DoctorManage;