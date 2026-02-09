// Ensure this filename matches your folder: Backend/models/user.js
const User = require('../models/user'); 
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Registration Logic
exports.register = async (req, res) => {
    try {
        const { name, email, password, phone, age, gender, role } = req.body;

        // 1. Precise Role Mapping
        // Matches your frontend dropdown "Patient / User" to schema "patient"
        const dbRole = role === "Patient / User" ? "patient" : role.toLowerCase();

        // 2. Normalize email for lookup
        let user = await User.findOne({ email: email.toLowerCase() });
        if (user) {
            return res.status(400).json({ message: "User already exists with this email. ⚠️" });
        }

        // 3. Hash Password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 4. Save User
        user = new User({
            name,
            email: email.toLowerCase(),
            password: hashedPassword,
            phone,
            age: Number(age), // Critical for Mongoose Number validation
            gender,
            role: dbRole
        });

        await user.save();
        res.status(201).json({ message: "User registered successfully! 🎉" });
    } catch (err) {
        console.error("Registration Error:", err.message);
        res.status(500).json({ message: "Server Error: " + err.message });
    }
};

// Login Logic with Match for Frontend Labels
exports.login = async (req, res) => {
    const { email, password, role } = req.body;
    try {
        // Map frontend "User" dropdown back to database "patient"
        const requestedRole = role === "User" ? "patient" : role.toLowerCase();

        const user = await User.findOne({ email: email.toLowerCase() });
        if (!user) return res.status(400).json({ message: "Invalid Credentials ❌" });

        // Role Check
        if (user.role !== requestedRole) {
            return res.status(403).json({ message: `Access Denied: You are not registered as a ${role}.` });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: "Invalid Credentials ❌" });

        const token = jwt.sign(
            { id: user._id, role: user.role }, 
            process.env.JWT_SECRET, 
            { expiresIn: '1h' }
        );

        res.json({ 
            token, 
            user: { id: user._id, name: user.name, email: user.email, role: user.role } 
        });
    } catch (err) {
        console.error("Login Error:", err.message);
        res.status(500).json({ message: "Server Error" });
    }
};