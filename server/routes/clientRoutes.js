const express = require('express');
const router = express.Router();
const { getClients, createClient, updateClient, deleteClient } = require('../controllers/clientController');
const { protect, authorize } = require('../middlewares/auth');

router.get('/', getClients);
router.post('/', protect, authorize('admin'), createClient);
router.put('/:id', protect, authorize('admin'), updateClient);
router.delete('/:id', protect, authorize('admin'), deleteClient);

module.exports = router;
