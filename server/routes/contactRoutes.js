const express = require('express');
const router = express.Router();
const { createContactMessage, getContactMessages, updateContactStatus, deleteContactMessage } = require('../controllers/contactController');
const { protect, authorize } = require('../middlewares/auth');
const validate = require('../middlewares/validate');
const { contactSchema } = require('../validators/contactValidator');
const { formLimiter } = require('../middlewares/rateLimiter');

router.post('/', formLimiter, validate(contactSchema), createContactMessage);
router.get('/', protect, authorize('admin'), getContactMessages);
router.patch('/:id/status', protect, authorize('admin'), updateContactStatus);
router.delete('/:id', protect, authorize('admin'), deleteContactMessage);

module.exports = router;
