import React, { useState, useEffect } from 'react';
import API from '../../api/axios';
import './Admin.css';

const PatientList = () => {
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPatients = async () => {
            try {
                // Fetching from your MongoDB 'users' collection
                const res = await API.get('/admin/users');
                setPatients(res.data);
            } catch (err) {
                console.error("Failed to fetch patients", err);
            } finally {
                setLoading(false);
            }
        };
        fetchPatients();
    }, []);

    return (
        <div className="admin-content-inner">
            <h2 className="section-title">Registered Patients</h2>
            <p className="section-subtitle">Total Members: {patients.length}</p>

            <div className="table-container">
                {loading ? (
                    <p>Loading patient records...</p>
                ) : (
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Role</th>
                                <th>Joined Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {patients.map((patient) => (
                                <tr key={patient._id}>
                                    <td className="font-bold">{patient.name}</td>
                                    <td>{patient.email}</td>
                                    <td>{patient.phone || 'N/A'}</td>
                                    <td>
                                        <span className={`badge role-${patient.role}`}>
                                            {patient.role}
                                        </span>
                                    </td>
                                    <td>{new Date(patient.createdAt).toLocaleDateString()}</td>
                                </tr>
                            ))} {/* FIXED: Loop ends here */}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

export default PatientList;