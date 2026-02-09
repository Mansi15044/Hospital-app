const jwt = require('jsonwebtoken');
// Matches the lowercase filename to stop the VS Code casing error
const User = require('../models/user'); 

// 1. Protect Middleware: Verifies the JWT 'Pass'
exports.protect = async (req, res, next) => {
    let token;

    // Check for token in headers
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];

            // Verify the token using your .env secret
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Fetch the user from MongoDB (excluding password)
            req.user = await User.findById(decoded.id).select('-password');

            if (!req.user) {
                return res.status(401).json({ message: 'User not found in database' });
            }

            next(); // Move to the next function
        } catch (error) {
            console.error("JWT Error:", error.message);
            return res.status(401).json({ message: 'Not authorized, token invalid or expired' });
        }
    } else {
        return res.status(401).json({ message: 'Not authorized, no token provided' });
    }
};

// 2. Authorize Middleware: Controls Access based on Role
exports.authorize = (...roles) => {
    return (req, res, next) => {
        // Blocks users whose role isn't in the allowed list
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({
                message: `Access denied. Your role (${req.user?.role}) is not permitted here.`,
            });
        }
        next();
    };
};