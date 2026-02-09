const User = require('../models/user');
const Doctor = require('../models/Doctor');
const Appointment = require('../models/Appointment');
const Bill = require('../models/Bill');

exports.getSystemStats = async (req, res) => {
    try {
        // 1. Count users by their roles [cite: 18-20]
        const totalAdmins = await User.countDocuments({ role: 'admin' });
        const totalPatients = await User.countDocuments({ role: 'patient' });
        const totalDoctors = await Doctor.countDocuments(); // [cite: 19]

        // 2. Appointment stats [cite: 21, 23]
        const totalAppointments = await Appointment.countDocuments();
        const pendingAppointments = await Appointment.countDocuments({ status: 'pending' });

        // 3. Revenue calculations [cite: 22, 38-40]
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const revenueData = await Bill.aggregate([
            { $match: { paymentStatus: 'paid' } },
            { $group: { _id: null, totalRevenue: { $sum: "$totalAmount" } } }
        ]);

        const todayRevenueData = await Bill.aggregate([
            { 
                $match: { 
                    paymentStatus: 'paid', 
                    createdAt: { $gte: today } 
                } 
            },
            { $group: { _id: null, dailyRevenue: { $sum: "$totalAmount" } } }
        ]);

        res.json({
            stats: {
                totalAdmins,
                totalDoctors,
                totalPatients,
                totalAppointments,
                pendingAppointments,
                totalRevenue: revenueData[0]?.totalRevenue || 0,
                todayRevenue: todayRevenueData[0]?.dailyRevenue || 0
            }
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};