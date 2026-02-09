const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: [true, "Name is required"], trim: true },
    email: { 
        type: String, 
        required: [true, "Email is required"], 
        unique: true, 
        lowercase: true, 
        trim: true 
    },
    password: { type: String, required: [true, "Password is required"] },
    role: { 
        type: String, 
        enum: ['superadmin', 'admin', 'patient'], 
        default: 'patient' 
    },
    age: { type: Number, required: [true, "Age is required"] }, 
    gender: { type: String, enum: ['Male', 'Female', 'Other'], required: [true, "Gender is required"] }, 
    phone: { type: String, required: [true, "Phone number is required"] }, 
    address: { type: String, default: "Not Provided" },
    isBlocked: { type: Boolean, default: false } 
}, { timestamps: true });

// FIX: Check if the model exists before exporting it
module.exports = mongoose.models.User || mongoose.model('User', userSchema);