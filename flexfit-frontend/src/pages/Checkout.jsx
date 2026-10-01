import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, CreditCard, Loader2, ShoppingBag, Info, ShieldCheck, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import toast from 'react-hot-toast';

const DISTRICTS = ['Colombo', 'Kandy', 'Galle', 'Jaffna', 'Negombo', 'Matara', 'Kurunegala', 'Anuradhapura'];

export default function Checkout() {
    const { cart, subtotal, clearCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();

    const [processing, setProcessing] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState('payhere');
    const [form, setForm] = useState({
        street: '', city: '', district: 'Colombo', postalCode: '',
    });
    const [errors, setErrors] = useState({});

    const [promoCode, setPromoCode] = useState('');
    const [appliedPromo, setAppliedPromo] = useState(null);
    const [promoError, setPromoError] = useState('');
    const [validatingPromo, setValidatingPromo] = useState(false);

    const discount = appliedPromo ? appliedPromo.discountAmount : 0;
    const subtotalAfterDiscount = Math.max(0, subtotal - discount);
    const shipping = subtotalAfterDiscount > 5000 ? 0 : 350;
    const tax = Number((subtotalAfterDiscount * 0.08).toFixed(2));
    const total = subtotalAfterDiscount + shipping + tax;

    const handleApplyPromo = async () => {
        if (!promoCode.trim()) return;
        setValidatingPromo(true);
        setPromoError('');
        try {
            const res = await api.post('/promotions/validate', { code: promoCode });
            setAppliedPromo(res.data.promotion);
            toast.success('Promotion applied!');
        } catch (err) {
            setPromoError(err.response?.data?.message || 'Invalid code');
            setAppliedPromo(null);
        } finally {
            setValidatingPromo(false);
        }
    };

    const removePromo = () => {
        setAppliedPromo(null);
        setPromoCode('');
        setPromoError('');
    };

    const validate = () => {
        const e = {};
        if (!form.street.trim()) e.street = 'Street address is required';
        if (!form.city.trim()) e.city = 'City is required';
        if (!form.district) e.district = 'District is required';
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    // ─────────────────────────────────────────────────────────
    // Handle PayHere Payment
    // ─────────────────────────────────────────────────────────
    const handlePayHerePayment = async () => {
        if (!window.payhere) {
            toast.error('PayHere SDK not loaded. Please refresh the page.');
            return;
        }

        setProcessing(true);
        try {
            // 1. Create the order on the backend
            const orderRes = await api.post('/orders', {
                shippingAddress: {
                    street: form.street,
                    city: form.city,
                    district: form.district,
                    postalCode: form.postalCode,
                },
                paymentMethod: 'payhere',
                promotionCode: appliedPromo ? appliedPromo.code : undefined,
            });
            const order = orderRes.data.order;

            // 2. Get hash from backend
            const hashRes = await api.post('/payments/hash', {
                orderId: order._id,
                amount: order.totalPrice,
                currency: 'LKR',
            });
            const { merchantId, hash, amount, currency, sandbox } = hashRes.data;

            // 3. Build PayHere payment object
            const payment = {
                sandbox,
                merchant_id: merchantId,
                return_url: `${window.location.origin}/order-success/${order._id}`,
                cancel_url: `${window.location.origin}/checkout`,
                notify_url: `${import.meta.env.VITE_API_URL?.replace('/api', '')}/api/payments/notify`,
                order_id: order._id,
                items: `FlexFit Order ${order.orderNumber}`,
                amount,
                currency,
                hash,

                first_name: user.name?.split(' ')[0] || 'Customer',
                last_name: user.name?.split(' ').slice(1).join(' ') || 'User',
                email: user.email,
                phone: user.phone || '0770000000',
                address: form.street,
                city: form.city,
                country: 'Sri Lanka',
                postal_code: form.postalCode || '20000',
            };

            // 4. PayHere event handlers
            window.payhere.onCompleted = async (paymentId) => {
                console.log('✅ PayHere completed:', paymentId);
                try {
                    // Dev fallback: mark order paid since notify_url may not reach localhost
                    await api.put(`/payments/confirm/${order._id}`, { paymentId });
                } catch { /* silent */ }
                clearCart();
                toast.success('Payment successful!');
                navigate(`/order-success/${order._id}`);
            };

            window.payhere.onDismissed = async () => {
                setProcessing(false);
                toast.error('Payment cancelled');
                try {
                    await api.delete(`/orders/${order._id}`);
                    toast.success('Cart restored');
                } catch (err) {
                    console.error('Failed to cancel order:', err);
                }
            };

            window.payhere.onError = async (error) => {
                setProcessing(false);
                toast.error('Payment error: ' + error);
                try {
                    await api.delete(`/orders/${order._id}`);
                    toast.success('Cart restored');
                } catch (err) {
                    console.error('Failed to cancel order:', err);
                }
            };

            // 5. Start the payment popup
            window.payhere.startPayment(payment);
        } catch (err) {
            toast.error(err.response?.data?.message || 'Payment initialization failed');
            setProcessing(false);
        }
    };

    const handleCODPayment = async () => {
        setProcessing(true);
        try {
            const orderRes = await api.post('/orders', {
                shippingAddress: {
                    street: form.street,
                    city: form.city,
                    district: form.district,
                    postalCode: form.postalCode,
                },
                paymentMethod: 'cod',
                promotionCode: appliedPromo ? appliedPromo.code : undefined,
            });
            const order = orderRes.data.order;
            
            clearCart();
            toast.success('Order placed successfully!');
            navigate(`/order-success/${order._id}`);
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to place order');
            setProcessing(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;
        if (!cart.items || cart.items.length === 0) {
            toast.error('Your cart is empty');
            return;
        }
        
        if (paymentMethod === 'payhere') {
            await handlePayHerePayment();
        } else {
            await handleCODPayment();
        }
    };

    if (!cart.items || cart.items.length === 0) {
        return (
            <div className="max-w-3xl mx-auto p-12 text-center">
                <ShoppingBag size={60} className="text-gray-300 mx-auto" />
                <h1 className="text-2xl font-bold mt-4">Your cart is empty</h1>
                <button onClick={() => navigate('/products')} className="btn-primary mt-4">Browse Products</button>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">Checkout</h1>

            <form onSubmit={handleSubmit} className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-6">
                    {/* Shipping Address */}
                    <div className="card p-6">
                        <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
                            <MapPin size={20} className="text-brand-600" /> Shipping Address
                        </h2>
                        <div className="grid md:grid-cols-2 gap-4">
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium mb-1.5">Street Address</label>
                                <input
                                    value={form.street}
                                    onChange={(e) => setForm({ ...form, street: e.target.value })}
                                    className="input-field"
                                    placeholder="123 Main Street"
                                />
                                {errors.street && <p className="text-red-500 text-xs mt-1">{errors.street}</p>}
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1.5">City</label>
                                <input
                                    value={form.city}
                                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                                    className="input-field"
                                    placeholder="Kandy"
                                />
                                {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1.5">District</label>
                                <select
                                    value={form.district}
                                    onChange={(e) => setForm({ ...form, district: e.target.value })}
                                    className="input-field"
                                >
                                    {DISTRICTS.map((d) => <option key={d}>{d}</option>)}
                                </select>
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium mb-1.5">Postal Code (optional)</label>
                                <input
                                    value={form.postalCode}
                                    onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                                    className="input-field"
                                    placeholder="20000"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Payment Method */}
                    <div className="card p-6">
                        <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
                            <CreditCard size={20} className="text-brand-600" /> Payment Method
                        </h2>

                        <div className="space-y-3">
                            <label className={`block border-2 rounded-lg p-4 flex items-center gap-3 cursor-pointer transition-colors ${paymentMethod === 'payhere' ? 'border-brand-500 bg-brand-50' : 'border-gray-200 hover:border-brand-300'}`}>
                                <input type="radio" name="paymentMethod" value="payhere" checked={paymentMethod === 'payhere'} onChange={(e) => setPaymentMethod(e.target.value)} className="w-4 h-4 text-brand-600 focus:ring-brand-500" />
                                <div className="flex-1">
                                    <p className="font-medium">PayHere (Card / Online)</p>
                                    <p className="text-xs text-gray-500">Visa • Mastercard • Amex • eZ Cash</p>
                                </div>
                                <ShieldCheck className={paymentMethod === 'payhere' ? "text-brand-600" : "text-gray-400"} size={22} />
                            </label>

                            <label className={`block border-2 rounded-lg p-4 flex items-center gap-3 cursor-pointer transition-colors ${paymentMethod === 'cod' ? 'border-brand-500 bg-brand-50' : 'border-gray-200 hover:border-brand-300'}`}>
                                <input type="radio" name="paymentMethod" value="cod" checked={paymentMethod === 'cod'} onChange={(e) => setPaymentMethod(e.target.value)} className="w-4 h-4 text-brand-600 focus:ring-brand-500" />
                                <div className="flex-1">
                                    <p className="font-medium">Cash on Delivery</p>
                                    <p className="text-xs text-gray-500">Pay with cash upon delivery</p>
                                </div>
                                <Truck className={paymentMethod === 'cod' ? "text-brand-600" : "text-gray-400"} size={22} />
                            </label>
                        </div>

                        {paymentMethod === 'payhere' && (
                            <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-3 flex gap-2 text-xs text-blue-800">
                                <Info size={16} className="flex-shrink-0 mt-0.5" />
                                <div>
                                    <p className="font-medium mb-1">🧪 Sandbox Mode</p>
                                    <p>Test card: <span className="font-mono">4916 2175 0161 1292</span></p>
                                    <p>Expiry: any future date • CVV: <span className="font-mono">123</span></p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Order Summary */}
                <div className="md:col-span-1">
                    <div className="card p-6 sticky top-24">
                        <h2 className="font-bold text-lg mb-4">Order Summary</h2>

                        <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                            {cart.items.map((item) => (
                                <div key={item._id} className="flex gap-3 text-sm">
                                    <img src={item.image} alt={item.name} className="w-12 h-14 object-cover rounded bg-gray-100" />
                                    <div className="flex-1 min-w-0">
                                        <p className="truncate font-medium">{item.name}</p>
                                        <p className="text-xs text-gray-500">{item.size} × {item.quantity}</p>
                                    </div>
                                    <p className="font-medium">LKR {(item.price * item.quantity).toLocaleString()}</p>
                                </div>
                            ))}
                        </div>

                        <div className="border-t pt-4 mb-4">
                            <div className="flex gap-2">
                                <input 
                                    type="text" 
                                    placeholder="Promo code" 
                                    className="input-field py-2 text-sm" 
                                    value={promoCode}
                                    onChange={(e) => setPromoCode(e.target.value)}
                                    disabled={!!appliedPromo}
                                />
                                {appliedPromo ? (
                                    <button type="button" onClick={removePromo} className="btn-secondary py-2 px-3 text-sm text-red-500 border-red-200">Remove</button>
                                ) : (
                                    <button type="button" onClick={handleApplyPromo} disabled={validatingPromo} className="btn-secondary py-2 px-3 text-sm whitespace-nowrap">
                                        {validatingPromo ? 'Checking...' : 'Apply'}
                                    </button>
                                )}
                            </div>
                            {promoError && <p className="text-red-500 text-xs mt-1">{promoError}</p>}
                            {appliedPromo && <p className="text-green-600 text-xs mt-1">Discount applied: LKR {appliedPromo.discountAmount.toLocaleString()}</p>}
                        </div>

                        <div className="border-t pt-4 space-y-2 text-sm">
                            <div className="flex justify-between"><span>Subtotal</span><span>LKR {subtotal.toLocaleString()}</span></div>
                            {appliedPromo && (
                                <div className="flex justify-between text-green-600"><span>Discount ({appliedPromo.code})</span><span>- LKR {appliedPromo.discountAmount.toLocaleString()}</span></div>
                            )}
                            <div className="flex justify-between"><span>Shipping</span><span>{shipping === 0 ? 'FREE' : `LKR ${shipping}`}</span></div>
                            <div className="flex justify-between"><span>Tax (8%)</span><span>LKR {tax.toLocaleString()}</span></div>
                            <div className="border-t pt-2 mt-2 flex justify-between font-bold text-base">
                                <span>Total</span>
                                <span className="text-brand-600">LKR {total.toLocaleString()}</span>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="btn-primary w-full mt-6 flex items-center justify-center gap-2"
                        >
                            {processing ? (
                                <>
                                    <Loader2 className="animate-spin" size={18} /> Processing...
                                </>
                            ) : (
                                <>
                                    {paymentMethod === 'payhere' ? (
                                        <><CreditCard size={18} /> Pay with PayHere</>
                                    ) : (
                                        <><Truck size={18} /> Place Order</>
                                    )}
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}