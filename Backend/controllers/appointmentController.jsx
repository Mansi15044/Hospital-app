const Appointment = require('../models/Appointment');

exports.getUpcomingAppointment = async (req, res) => {
    try {
        // Find the next appointment for this specific patient
        const appointment = await Appointment.findOne({ 
            patient: req.user.id, 
            date: { $gte: new Date() } 
        }).sort({ date: 1 });

        res.status(200).json(appointment);
    } catch (err) {
        res.status(500).json({ message: "Error fetching appointment" });
    }
};