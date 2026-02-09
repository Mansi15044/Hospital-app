const express = require('express');
const router = express.Router();
const Doctor = require('../models/Doctor');
const { protect, authorize } = require('../middleware/authMiddleware');

// Route: Get all doctors (Accessible by everyone) [cite: 117]
router.get('/', async (req, res) => {
    const doctors = await Doctor.find();
    res.json(doctors);
});

// Route: Add a doctor (Admin only) 
router.post('/add', protect, authorize('admin'), async (req, res) => {
    try {
        const newDoctor = new Doctor(req.body);
        await newDoctor.save();
        res.status(201).json({ message: "Doctor added successfully!" });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

module.exports = router;