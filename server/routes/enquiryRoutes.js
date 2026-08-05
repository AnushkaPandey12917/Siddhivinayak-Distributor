const express = require('express');
const router = express.Router();
const { createEnquiry, getEnquiries, updateEnquiryStatus, deleteEnquiry } = require('../controllers/enquiryController');
const { protect, authorize } = require('../middlewares/auth');
const validate = require('../middlewares/validate');
const { enquirySchema } = require('../validators/enquiryValidator');
const { formLimiter } = require('../middlewares/rateLimiter');

router.post('/', formLimiter, validate(enquirySchema), createEnquiry);
router.get('/', protect, authorize('admin'), getEnquiries);
router.patch('/:id/status', protect, authorize('admin'), updateEnquiryStatus);
router.delete('/:id', protect, authorize('admin'), deleteEnquiry);

module.exports = router;
