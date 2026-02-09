const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');
const { protect, authorize } = require('../middleware/authMiddleware');

// 1. Book an Appointment (Patient Only)
router.post('/book', protect, authorize('patient'), async (req, res) => {
    try {
        const { doctorId, date, timeSlot, symptoms } = req.body;
        
        // Check for double booking [cite: 54, 134]
        const existing = await Appointment.findOne({ doctorId, date, timeSlot, status: { $ne: 'cancelled' } });
        if (existing) return res.status(400).json({ message: "Slot already booked" });

        const appointment = new Appointment({
            patientId: req.user.id,
            doctorId,
            date,
            timeSlot,
            symptoms
        });

        await appointment.save();
        res.status(201).json({ message: "Appointment booked! Waiting for Admin approval. ✅" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. Update Status (Admin Only - Approve/Complete/Cancel)
router.put('/status/:id', protect, authorize('admin'), async (req, res) => {
    try {
        const { status, internalNotes } = req.body;
        const appointment = await Appointment.findByIdAndUpdate(
            req.params.id, 
            { status, internalNotes }, 
            { new: true }
        );
        res.json({ message: `Status updated to ${status}`, appointment });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;