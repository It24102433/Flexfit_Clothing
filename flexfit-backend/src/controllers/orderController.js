const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const Vendor = require('../models/Vendor');
const User = require('../models/User');
const sendEmail = require('../utils/sendEmail');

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
                if (s) {
                    const oldStock = s.stock;
                    s.stock = Math.max(0, s.stock - item.quantity);
                    
                    const threshold = product.lowStockThreshold || 5;
                    if (oldStock >= threshold && s.stock < threshold) {
                        // Notify vendor asynchronously
                        (async () => {
                            try {
                                const vendor = await Vendor.findById(product.vendor);
                                if (vendor) {
                                    const user = await User.findById(vendor.user);
                                    if (user && user.email) {
                                        const message = `Hello ${vendor.storeName},\n\nThis is an automated notification that the stock for your product "${product.name}" (Size: ${s.size}) has dropped below the threshold of ${threshold} units. Current stock is ${s.stock} units.\n\nPlease log in to your vendor dashboard to replenish inventory before running out of stock.\n\nThank you,\nFlexfit Team`;
                                        await sendEmail({
                                            email: user.email,
                                            subject: `Low Stock Alert: ${product.name}`,
                                            message,
                                        });
                                    }
                                }
                            } catch (err) {
                                console.error('Error sending low stock email:', err);
                            }
                        })();
                    }
                }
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