const express = require('express');
const router = express.Router();
const { getDashboardStats, getActivityLogs } = require('../controllers/adminController');
const { protect, authorize } = require('../middlewares/auth');

router.get('/dashboard-stats', protect, authorize('admin'), getDashboardStats);
router.get('/activity-logs', protect, authorize('admin'), getActivityLogs);

module.exports = router;
