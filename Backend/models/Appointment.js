const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
    date: { type: Date, required: true },
    timeSlot: { type: String, required: true }, // e.g., "10:00 AM - 10:30 AM"
    status: { 
        type: String, 
        enum: ['pending', 'approved', 'rescheduled', 'completed', 'cancelled'], 
        default: 'pending' 
    },
    
    symptoms: { type: String },
    rescheduleReason: { type: String }, // [cite: 55]
    cancellationReason: { type: String }, // [cite: 56]
    internalNotes: { type: String } // 
}, { timestamps: true });

module.exports = mongoose.model('Appointment', appointmentSchema);