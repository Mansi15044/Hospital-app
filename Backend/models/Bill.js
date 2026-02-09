const mongoose = require('mongoose');

const billSchema = new mongoose.Schema({
    appointmentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Appointment', required: true },
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    consultationFee: { type: Number, required: true }, // [cite: 87]
    labCharges: { type: Number, default: 0 }, // [cite: 88]
    otherCharges: { type: Number, default: 0 }, // [cite: 89]
    discount: { type: Number, default: 0 }, // [cite: 90]
    tax: { type: Number, default: 0 }, // [cite: 91]
    totalAmount: { type: Number, required: true }, // [cite: 92]
    paymentStatus: { 
        type: String, 
        enum: ['paid', 'unpaid'], 
        default: 'unpaid' 
    }, // [cite: 93]
    paymentMethod: { type: String }, // [cite: 94]
    paidDate: { type: Date } // [cite: 95]
}, { timestamps: true });

module.exports = mongoose.model('Bill', billSchema);