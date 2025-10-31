const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const { getDashboardData } = require("../controllers/dashboardControllers");

const router = express.Router();

// Routes
router.get("/dashboard", protect, getDashboardData);

module.exports = router;