const express = require("express");
const router = express.Router();
const allowRoles = require("../middleware/roleMiddleware");
const protect = require("../middleware/authMiddleware");
const { register, login } = require("../controllers/authController");

// register route
router.post("/register", register);

// login route
router.post("/login", login);

module.exports = router;
