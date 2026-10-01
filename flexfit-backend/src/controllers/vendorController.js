const Vendor = require('../models/Vendor');
const Order = require('../models/Order');
const sendEmail = require('../utils/sendEmail');
const { getLowStockVariants } = require('../utils/lowStockNotifier');

// @desc    Register a vendor profile for the logged-in user
// @route   POST /api/vendors/register
// @access  Private (vendor)
exports.registerVendor = async (req, res, next) => {
    try {
        const exists = await Vendor.findOne({ user: req.user._id });
        if (exists) return res.status(400).json({ message: 'Vendor profile already exists' });

        const vendor = await Vendor.create({ ...req.body, user: req.user._id });
        res.status(201).json({ success: true, vendor });
    } catch (err) {
        next(err);
    }
};

// @desc    Vendor dashboard — stats + recent orders
// @route   GET /api/vendors/dashboard
// @access  Private (vendor)
exports.getVendorDashboard = async (req, res, next) => {
    try {
        const vendor = await Vendor.findOne({ user: req.user._id });
        if (!vendor) return res.status(404).json({ message: 'Vendor not found' });

        const orders = await Order.find({ 'items.vendor': vendor._id })
            .populate('user', 'name email')
            .sort({ createdAt: -1 });

        const stats = {
            totalOrders: orders.length,
            totalRevenue: orders.reduce((s, o) => s + o.totalPrice, 0),
            pending: orders.filter((o) => o.status === 'Pending').length,
            delivered: orders.filter((o) => o.status === 'Delivered').length,
        };

        res.json({ success: true, vendor, stats, orders });
    } catch (err) {
        next(err);
    }
};

// @desc    Get every low-stock / out-of-stock variant for this vendor
// @route   GET /api/vendors/low-stock
// @access  Private (vendor)
exports.getLowStock = async (req, res, next) => {
    try {
        const vendor = await Vendor.findOne({ user: req.user._id });
        if (!vendor) return res.status(404).json({ message: 'Vendor not found' });

        const alerts = await getLowStockVariants(vendor._id);

        res.json({
            success: true,
            count: alerts.length,
            outOfStock: alerts.filter((a) => a.severity === 'out').length,
            lowStock: alerts.filter((a) => a.severity === 'low').length,
            alerts,
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Update an order's status (vendor-side)
// @route   PUT /api/vendors/orders/:orderId/status
// @access  Private (vendor)
exports.updateOrderStatus = async (req, res, next) => {
    try {
        const { status } = req.body;
        const order = await Order.findById(req.params.orderId);
        if (!order) return res.status(404).json({ message: 'Order not found' });

        order.status = status;
        if (status === 'Delivered') order.deliveredAt = new Date();
        await order.save();

        res.json({ success: true, order });
    } catch (err) {
        next(err);
    }
};

// @desc    Email the vendor a sales performance report
// @route   POST /api/vendors/report/email
// @access  Private (vendor)
exports.sendPerformanceReport = async (req, res, next) => {
    try {
        const vendor = await Vendor.findOne({ user: req.user._id }).populate(
            'user',
            'email name'
        );
        if (!vendor) return res.status(404).json({ message: 'Vendor not found' });

        const orders = await Order.find({ 'items.vendor': vendor._id });

        const totalOrders = orders.length;
        const totalRevenue = orders.reduce((s, o) => s + o.totalPrice, 0);
        const pending = orders.filter((o) => o.status === 'Pending').length;
        const delivered = orders.filter((o) => o.status === 'Delivered').length;

        // Include a low-stock snapshot in the report
        const lowStockAlerts = await getLowStockVariants(vendor._id);
        const lowStockBlock = lowStockAlerts.length
            ? `\n\n⚠️  LOW STOCK ALERTS (${lowStockAlerts.length})\n` +
            lowStockAlerts
                .slice(0, 10)
                .map(
                    (a) =>
                        `  • ${a.name} (${a.size}) — stock ${a.stock} / threshold ${a.threshold}`
                )
                .join('\n') +
            (lowStockAlerts.length > 10
                ? `\n  …and ${lowStockAlerts.length - 10} more.`
                : '')
            : '\n\n✅ All variants are above their low-stock threshold.';

        const message =
            `Hello ${vendor.storeName},\n\n` +
            `Here is your latest sales performance report:\n\n` +
            `- Total Orders: ${totalOrders}\n` +
            `- Total Revenue: LKR ${totalRevenue.toLocaleString()}\n` +
            `- Pending Orders: ${pending}\n` +
            `- Delivered Orders: ${delivered}` +
            lowStockBlock +
            `\n\nKeep up the good work!\n\nBest,\nFlexFit Team`;

        await sendEmail({
            email: vendor.user.email,
            subject: 'Your FlexFit Sales Performance Report',
            message,
        });

        res.json({ success: true, message: 'Report sent successfully.' });
    } catch (err) {
        next(err);
    }
};