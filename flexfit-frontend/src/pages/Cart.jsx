import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Cart() {
    const { cart, updateItem, removeItem, subtotal, itemCount, clearCart } = useCart();
    const navigate = useNavigate();

    if (!cart.items || cart.items.length === 0) {
        return (
            <div className="max-w-3xl mx-auto p-12 text-center">
                <ShoppingBag size={60} className="text-gray-300 mx-auto" />
                <h1 className="text-2xl font-bold mt-4">Your cart is empty</h1>
                <Link to="/products" className="btn-primary mt-6 inline-block">Browse Products</Link>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">Shopping Cart ({itemCount} items)</h1>

            <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-4">
                    {cart.items.map((item) => (
                        <div key={item._id} className="card p-4 flex gap-4">
                            <img src={item.image} alt={item.name} className="w-24 h-28 object-cover rounded-lg bg-gray-100" />
                            <div className="flex-1 min-w-0 flex flex-col justify-between">
                                <div>
                                    <h3 className="font-medium">{item.name}</h3>
                                    <p className="text-sm text-gray-500 mt-1">{item.size} • {item.color}</p>
                                    <p className="text-brand-600 font-bold mt-2">LKR {item.price.toLocaleString()}</p>
                                </div>
                                <div className="flex items-center justify-between mt-3">
                                    <div className="flex items-center border rounded-lg">
                                        <button onClick={() => updateItem(item._id, Math.max(1, item.quantity - 1))} className="p-2 hover:bg-gray-50"><Minus size={14} /></button>
                                        <span className="px-4 font-medium">{item.quantity}</span>
                                        <button onClick={() => updateItem(item._id, item.quantity + 1)} className="p-2 hover:bg-gray-50"><Plus size={14} /></button>
                                    </div>
                                    <button onClick={() => removeItem(item._id)} className="text-red-500 hover:text-red-700 flex items-center gap-1 text-sm">
                                        <Trash2 size={16} /> Remove
                                    </button>
                                </div>
                            </div>
                            <p className="font-bold text-right whitespace-nowrap">LKR {(item.price * item.quantity).toLocaleString()}</p>
                        </div>
                    ))}
                    <button onClick={clearCart} className="text-sm text-red-500 hover:underline">Clear entire cart</button>
                </div>

                <div className="md:col-span-1">
                    <div className="card p-6 sticky top-24">
                        <h2 className="font-bold text-lg mb-4">Order Summary</h2>
                        <div className="space-y-3 text-sm pb-4 border-b">
                            <div className="flex justify-between"><span>Subtotal</span><span>LKR {subtotal.toLocaleString()}</span></div>
                            <div className="flex justify-between"><span>Shipping</span><span>{subtotal > 5000 ? 'FREE' : 'LKR 350'}</span></div>
                            <div className="flex justify-between"><span>Tax (8%)</span><span>LKR {(subtotal * 0.08).toFixed(0)}</span></div>
                        </div>
                        <div className="flex justify-between font-bold text-lg pt-3">
                            <span>Total</span>
                            <span className="text-brand-600">LKR {(subtotal + (subtotal > 5000 ? 0 : 350) + subtotal * 0.08).toFixed(0)}</span>
                        </div>
                        <button onClick={() => navigate('/checkout')} className="btn-primary w-full mt-6 flex items-center justify-center gap-2">
                            Checkout <ArrowRight size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}