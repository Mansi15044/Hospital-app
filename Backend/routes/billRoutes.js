const express = require('express');
const router = express.Router();
const Bill = require('../models/Bill');
const { protect, authorize } = require('../middleware/authMiddleware');

// 1. Generate a Bill (Admin Only) [cite: 74, 76]
router.post('/generate', protect, authorize('admin'), async (req, res) => {
    try {
        const { appointmentId, patientId, consultationFee, labCharges, otherCharges, discount, tax } = req.body;
        
        // Calculate total: (Fees + Charges + Tax) - Discount [cite: 92]
        const totalAmount = (consultationFee + labCharges + otherCharges + tax) - discount;

        const bill = new Bill({
            appointmentId,
            patientId,
            consultationFee,
            labCharges,
            otherCharges,
            discount,
            tax,
            totalAmount
        });

        await bill.save();
        res.status(201).json({ message: "Bill generated successfully! 💰", bill });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. Get My Bills (Patient Only) [cite: 159, 182]
router.get('/my-bills', protect, authorize('patient'), async (req, res) => {
    try {
        const bills = await Bill.find({ patientId: req.user.id }).populate('appointmentId');
        res.json(bills);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;