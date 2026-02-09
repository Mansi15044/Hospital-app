import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';

const PatientDashboard = () => {
    const { user } = useContext(AuthContext);

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold">Welcome, {user?.name}! 👋</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                {/* Book Appointment Card [cite: 102] */}
                <div className="card bg-blue-100 p-4 rounded shadow">
                    <h3>Book Appointment</h3>
                    <p>Schedule a visit with our specialists.</p>
                    <button className="btn-primary mt-2">Book Now</button>
                </div>

                {/* View History Card [cite: 128, 181] */}
                <div className="card bg-green-100 p-4 rounded shadow">
                    <h3>Appointment History</h3>
                    <p>Check your previous consultations.</p>
                </div>

                {/* View Bills Card [cite: 159, 182] */}
                <div className="card bg-yellow-100 p-4 rounded shadow">
                    <h3>My Bills</h3>
                    <p>View and download your invoices.</p>
                </div>
            </div>
        </div>
    );
};

export default PatientDashboard;