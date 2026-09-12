const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/returnController');
const { protect, authorize } = require('../middlewares/authMiddleware');

// List + create returns
router
    .route('/')
    .post(protect, ctrl.createReturn)
    .get(protect, ctrl.getMyReturns);

// Single return: get, delete (customer can cancel own pending return)
router
    .route('/:id')
    .get(protect, ctrl.getReturnById)
    .delete(protect, ctrl.deleteReturn);

// Update status (vendor/admin only)
router.put('/:id/status', protect, authorize('admin', 'vendor'), ctrl.updateReturnStatus);

module.exports = router;