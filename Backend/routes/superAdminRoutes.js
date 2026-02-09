const express = require('express');
const router = express.Router();
const { getSystemStats } = require('../controllers/superAdminController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Dashboard Stats (Super Admin Only)
router.get('/dashboard-stats', protect, authorize('superadmin'), getSystemStats);

module.exports = router;