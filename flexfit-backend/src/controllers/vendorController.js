const Vendor = require('../models/Vendor');
const Order = require('../models/Order');
const sendEmail = require('../utils/sendEmail');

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

exports.sendPerformanceReport = async (req, res, next) => {
    try {
        const vendor = await Vendor.findOne({ user: req.user._id }).populate('user', 'email name');
        if (!vendor) return res.status(404).json({ message: 'Vendor not found' });

        const orders = await Order.find({ 'items.vendor': vendor._id });

        const totalOrders = orders.length;
        const totalRevenue = orders.reduce((s, o) => s + o.totalPrice, 0);
        const pending = orders.filter((o) => o.status === 'Pending').length;
        const delivered = orders.filter((o) => o.status === 'Delivered').length;

        const message = `Hello ${vendor.storeName},\n\nHere is your latest sales performance report:\n\n- Total Orders: ${totalOrders}\n- Total Revenue: LKR ${totalRevenue.toLocaleString()}\n- Pending Orders: ${pending}\n- Delivered Orders: ${delivered}\n\nKeep up the good work!\n\nBest,\nFlexfit Team`;

        await sendEmail({
            email: vendor.user.email,
            subject: 'Your Flexfit Sales Performance Report',
            message,
        });

        res.json({ success: true, message: 'Report sent successfully.' });
    } catch (err) {
        next(err);
    }
};