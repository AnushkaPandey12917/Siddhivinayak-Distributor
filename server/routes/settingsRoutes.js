const express = require('express');
const router = express.Router();
const { getCompanyProfile, updateCompanyProfile } = require('../controllers/settingsController');
const { protect, authorize } = require('../middlewares/auth');

router.get('/', getCompanyProfile);
router.put('/', protect, authorize('admin'), updateCompanyProfile);

module.exports = router;
