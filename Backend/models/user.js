const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: [true, "Name is required"] 
    },
    email: { 
        type: String, 
        required: [true, "Email is required"], 
        unique: true,
        lowercase: true // Ensures 'Mansi@gmail.com' and 'mansi@gmail.com' are treated the same
    },
    password: { 
        type: String, 
        required: [true, "Password is required"] 
    },
    
    // Roles: Super Admin, Admin, or Patient
    role: { 
        type: String, 
        enum: ['superadmin', 'admin', 'patient'], 
        default: 'patient' 
    },

    // Patient specific fields
    age: { 
        type: Number, 
        required: [true, "Age is required"] // Ensures frontend sends Number(formData.age)
    }, 
    gender: { 
        type: String, 
        enum: ['Male', 'Female', 'Other'],
        required: [true, "Gender is required"]
    }, 
    phone: { 
        type: String,
        required: [true, "Phone number is required"]
    }, 
    address: { 
        type: String,
        default: "Not Provided" // Optional field
    },
    
    // Admin/Super Admin Control
    isBlocked: { 
        type: Boolean, 
        default: false 
    } 
}, { timestamps: true }); // auto-adds createdAt and updatedAt

module.exports = mongoose.models.User || mongoose.model('User', userSchema);