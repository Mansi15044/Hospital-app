const express = require('express');
const router = express.Router();

const {
  getSystemStats,
  getAllAdmins,
  createAdmin,
  deleteAdmin
} = require('../controllers/superAdminController');

const { protect, authorize } = require('../middleware/authMiddleware');

// ===============================
// SUPER ADMIN DASHBOARD
// ===============================
router.get(
  '/dashboard-stats',
  protect,
  authorize('superadmin'),
  getSystemStats
);

// ===============================
// ADMIN MANAGEMENT
// ===============================

// Get all admins
router.get(
  '/admins',
  protect,
  authorize('superadmin'),
  getAllAdmins
);

// Create new admin
router.post(
  '/create-admin',
  protect,
  authorize('superadmin'),
  createAdmin
);

// Delete admin
router.delete(
  '/admin/:id',
  protect,
  authorize('superadmin'),
  deleteAdmin
);

module.exports = router;
