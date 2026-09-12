const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

exports.createOrder = async (req, res, next) => {
    try {
        const cart = await Cart.findOne({ user: req.user._id });
        if (!cart || cart.items.length === 0) {
            return res.status(400).json({ message: 'Cart is empty' });
        }

        const itemsPrice = cart.items.reduce((s, i) => s + i.price * i.quantity, 0);
        const shippingPrice = itemsPrice > 5000 ? 0 : 350;
        const taxPrice = Number((itemsPrice * 0.08).toFixed(2));
        const totalPrice = itemsPrice + shippingPrice + taxPrice;

        const order = await Order.create({
            user: req.user._id,
            items: cart.items,
            shippingAddress: req.body.shippingAddress,
            paymentMethod: req.body.paymentMethod || 'card',
            itemsPrice,
            shippingPrice,
            taxPrice,
            totalPrice,
        });

        // Decrement stock
        for (const item of cart.items) {
            const product = await Product.findById(item.product);
            if (product) {
                const s = product.sizes.find((x) => x.size === item.size);
                if (s) s.stock = Math.max(0, s.stock - item.quantity);
                await product.save();
            }
        }

        cart.items = [];
        await cart.save();

        res.status(201).json({ success: true, order });
    } catch (err) {
        next(err);
    }
};

exports.getMyOrders = async (req, res, next) => {
    try {
        const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
        res.json({ success: true, orders });
    } catch (err) {
        next(err);
    }
};

exports.getOrderById = async (req, res, next) => {
    try {
        const order = await Order.findById(req.params.id).populate('user', 'name email');
        if (!order) return res.status(404).json({ message: 'Order not found' });
        res.json({ success: true, order });
    } catch (err) {
        next(err);
    }
};

exports.markAsPaid = async (req, res, next) => {
    try {
        const order = await Order.findById(req.params.id);
        if (!order) return res.status(404).json({ message: 'Order not found' });
        order.isPaid = true;
        order.paidAt = new Date();
        order.paymentResult = req.body.paymentResult;
        order.status = 'Processing';
        await order.save();
        res.json({ success: true, order });
    } catch (err) {
        next(err);
    }
};