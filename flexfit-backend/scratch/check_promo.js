const dns = require('dns');
dns.setServers(['1.1.1.1', '8.8.8.8']);
const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });
require('../src/models/Product'); // Ensure Product schema is loaded
const Promotion = require('../src/models/Promotion');
const Cart = require('../src/models/Cart');

mongoose.connect(process.env.MONGO_URI).then(async () => {
    const promo = await Promotion.findOne({ code: 'QWE12' });
    const carts = await Cart.find().populate('items.product');
    for (const cart of carts) {
        console.log('Cart Items:', cart.items.map(i => ({ name: i.name, vendor: i.vendor, productCategory: i.product?.category })));
    }
    mongoose.disconnect();
});
