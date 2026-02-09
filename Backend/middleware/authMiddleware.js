const jwt = require('jsonwebtoken');


// ===============================
// 1️⃣ Protect Middleware (JWT Verify)
// ===============================
exports.protect = async (req, res, next) => {
  let token;

  // Check Authorization header
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // Get token from header
      token = req.headers.authorization.split(' ')[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Attach full user object (recommended)
      req.user = await User.findById(decoded.id).select('-password');

      if (!req.user) {
        return res.status(401).json({ message: 'User not found' });
      }

      next();
    } catch (error) {
      return res.status(401).json({
        message: 'Not authorized, token invalid or expired',
      });
    }
  } else {
    return res.status(401).json({
      message: 'Not authorized, no token provided',
    });
  }
};

// ===============================
// 2️⃣ Role Authorization Middleware
// ===============================
exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        message: `Access denied. Role (${req.user?.role}) not permitted`,
      });
    }
    next();
  };
};
