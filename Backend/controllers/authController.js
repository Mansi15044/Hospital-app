const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Registration Logic
exports.register = async (req, res) => {
    try {
        // 1. Destructure all fields from req.body
        const { name, email, password, phone, age, gender, role } = req.body;

        // 2. Check if user already exists
        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ message: "User already exists with this email. ⚠️" });
        }

        // 3. Hash the password for security
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 4. Create new user with medical fields
        user = new User({
            name,
            email,
            password: hashedPassword,
            phone,
            age: Number(age), // Ensuring it is stored as a Number in MongoDB
            gender,
            role: role || 'patient' // Defaulting to patient if role isn't selected
        });

        // 5. Save to database
        await user.save();

        res.status(201).json({ message: "User registered successfully! 🎉" });
    } catch (err) {
        console.error("Registration Error:", err.message);
        res.status(500).json({ message: "Server Error: " + err.message });
    }
};

// Login Logic (Already integrated with role-based redirection)
exports.login = async (req, res) => {
    const { email, password, role } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: "Invalid Credentials ❌" });

        // Check if the role matches the database entry
        if (user.role !== role) {
            return res.status(403).json({ message: `Access Denied: You are not registered as a ${role}.` });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: "Invalid Credentials ❌" });

        const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
    } catch (err) {
        res.status(500).json({ message: "Server Error" });
    }
};