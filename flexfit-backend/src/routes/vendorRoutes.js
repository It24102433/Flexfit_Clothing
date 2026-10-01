const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/vendorController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.post('/register', protect, authorize('vendor'), ctrl.registerVendor);
router.get('/dashboard', protect, authorize('vendor'), ctrl.getVendorDashboard);
router.put('/orders/:orderId/status', protect, authorize('vendor'), ctrl.updateOrderStatus);
router.post('/report/email', protect, authorize('vendor'), ctrl.sendPerformanceReport);
router.get('/low-stock', protect, authorize('vendor'), ctrl.getLowStock);
module.exports = router;