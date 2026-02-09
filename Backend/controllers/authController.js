// Matches the lowercase filename to stop OverwriteModelErrors
const User = require('../models/user'); 
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Registration Logic
exports.register = async (req, res) => {
    try {
        const { name, email, password, phone, age, gender, role } = req.body;

        // 1. Precise Role Mapping: Frontend "Patient / User" -> Backend "patient"
        const dbRole = role === "Patient / User" ? "patient" : role.toLowerCase();

        // 2. Case-insensitive email check
        let user = await User.findOne({ email: email.toLowerCase() });
        if (user) {
            return res.status(400).json({ message: "This email is already registered. ⚠️" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 3. Create User with Numeric conversion for Age
        user = new User({
            name,
            email: email.toLowerCase(),
            password: hashedPassword,
            phone,
            age: Number(age), 
            gender,
            role: dbRole
        });

        await user.save();
        res.status(201).json({ message: "Registration Successful! 🎉" });
    } catch (err) {
        console.error("Backend Error:", err.message);
        res.status(500).json({ message: "Database Error: " + err.message });
    }
};

// Login Logic
exports.login = async (req, res) => {
    const { email, password, role } = req.body;
    try {
        // Map frontend "User" dropdown back to "patient"
        const requestedRole = role === "User" ? "patient" : role.toLowerCase();

        const user = await User.findOne({ email: email.toLowerCase() });
        if (!user) return res.status(400).json({ message: "Invalid Credentials ❌" });

        // Ensure the person logging in matches the role they registered with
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