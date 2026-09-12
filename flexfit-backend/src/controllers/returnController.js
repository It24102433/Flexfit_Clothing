const Return = require('../models/Return');
const Order = require('../models/Order');

exports.createReturn = async (req, res, next) => {
    try {
        const order = await Order.findById(req.body.order);
        if (!order) return res.status(404).json({ message: 'Order not found' });
        if (order.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not your order' });
        }

        // Check within 30 days of delivery
        if (order.deliveredAt) {
            const days = (Date.now() - order.deliveredAt) / (1000 * 60 * 60 * 24);
            if (days > 30) return res.status(400).json({ message: 'Return window (30 days) has passed' });
        }

        const ret = await Return.create({
            ...req.body,
            user: req.user._id,
            refundAmount: order.totalPrice,
        });

        res.status(201).json({ success: true, return: ret });
    } catch (err) {
        next(err);
    }
};

exports.getMyReturns = async (req, res, next) => {
    try {
        const returns = await Return.find({ user: req.user._id })
            .populate('order', 'orderNumber totalPrice')
            .sort({ createdAt: -1 });
        res.json({ success: true, returns });
    } catch (err) {
        next(err);
    }
};

exports.getReturnById = async (req, res, next) => {
    try {
        const ret = await Return.findById(req.params.id).populate('order');
        if (!ret) return res.status(404).json({ message: 'Return not found' });
        res.json({ success: true, return: ret });
    } catch (err) {
        next(err);
    }
};

exports.updateReturnStatus = async (req, res, next) => {
    try {
        const ret = await Return.findById(req.params.id);
        if (!ret) return res.status(404).json({ message: 'Return not found' });
        ret.status = req.body.status;
        if (['Refunded', 'Rejected'].includes(req.body.status)) ret.resolvedAt = new Date();
        await ret.save();
        res.json({ success: true, return: ret });
    } catch (err) {
        next(err);
    }

};
// @desc    Delete/cancel return (customer's own, only if Requested)
// @route   DELETE /api/returns/:id
exports.deleteReturn = async (req, res, next) => {
    try {
        const ret = await Return.findById(req.params.id);
        if (!ret) return res.status(404).json({ message: 'Return not found' });
        if (ret.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Not authorized' });
        }
        if (ret.status !== 'Requested') {
            return res.status(400).json({ message: 'Only pending returns can be cancelled' });
        }
        await ret.deleteOne();
        res.json({ success: true, message: 'Return cancelled' });
    } catch (err) {
        next(err);
    }
};