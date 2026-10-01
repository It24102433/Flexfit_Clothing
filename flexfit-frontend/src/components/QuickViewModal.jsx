import { useState } from 'react';
import { X, ShoppingBag, Loader2, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { useNavigate } from 'react-router-dom';
import SizeAdvisor from './SizeAdvisor';
import ProductReviews from './ProductReviews';
import AddToWishlistModal from './AddToWishlistModal';

export default function QuickViewModal({ product, onClose }) {
    const [size, setSize] = useState('');
    const [color, setColor] = useState(product.colors?.[0] || '');
    const [qty, setQty] = useState(1);
    const [loading, setLoading] = useState(false);
    const [showWishlist, setShowWishlist] = useState(false);

    const { addToCart } = useCart();
    const { user } = useAuth();
    const { isProductSaved } = useWishlist();
    const navigate = useNavigate();

    const saved = isProductSaved(product._id);

    const selectedSize = product.sizes?.find((s) => s.size === size);
    const maxStock = selectedSize?.stock || 0;

    const handleAdd = async () => {
        if (!user) return navigate('/login');
        if (!size) return alert('Please select a size');
        setLoading(true);
        await addToCart(product._id, size, color, qty);
        setLoading(false);
        onClose();
    };

    return (
        <>
            <div
                className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
                onClick={onClose}
            >
                <div
                    className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="grid md:grid-cols-2">
                        <div className="aspect-square bg-gray-100">
                            <img
                                src={product.images?.[0]}
                                alt={product.name}
                                className="w-full h-full object-cover rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none"
                            />
                        </div>

                        <div className="p-8 relative">
                            {/* Close button */}
                            <button
                                type="button"
                                onClick={onClose}
                                className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition"
                            >
                                <X size={20} />
                            </button>

                            {/* Wishlist heart (top-right, offset from close) */}
                            <button
                                type="button"
                                onClick={() => setShowWishlist(true)}
                                title={saved ? 'Saved to a wishlist' : 'Save to wishlist'}
                                className="absolute top-4 right-16 p-2 hover:bg-gray-100 rounded-full transition"
                            >
                                <Heart
                                    size={20}
                                    className={saved ? 'fill-brand-600 text-brand-600' : 'text-gray-500'}
                                />
                            </button>

                            <p className="text-xs text-gray-500 uppercase tracking-wide">
                                {product.category}
                            </p>
                            <h2 className="text-2xl font-bold text-gray-900 mt-1">
                                {product.name}
                            </h2>
                            <p className="text-2xl font-bold text-brand-600 mt-3">
                                LKR {product.price?.toLocaleString()}
                            </p>
                            <p className="text-sm text-gray-600 mt-4 line-clamp-3">
                                {product.description}
                            </p>

                            <div className="mt-6">
                                <div className="flex items-center justify-between mb-2">
                                    <label className="text-sm font-medium text-gray-700 block">
                                        Size
                                    </label>
                                </div>

                                <SizeAdvisor
                                    onRecommend={(recSize) => {
                                        const sizeExists = product.sizes?.some(
                                            (s) => s.size === recSize && s.stock > 0
                                        );
                                        if (sizeExists) {
                                            setSize(recSize);
                                            setQty(1);
                                        }
                                    }}
                                />

                                <div className="flex flex-wrap gap-2 mt-2">
                                    {product.sizes?.map((s) => (
                                        <button
                                            key={s.size}
                                            disabled={s.stock === 0}
                                            onClick={() => {
                                                setSize(s.size);
                                                setQty(1);
                                            }}
                                            className={`w-12 h-12 rounded-lg border-2 font-medium text-sm transition ${
                                                size === s.size
                                                    ? 'border-brand-600 bg-brand-50 text-brand-700'
                                                    : s.stock === 0
                                                        ? 'border-gray-100 text-gray-300 line-through cursor-not-allowed'
                                                        : 'border-gray-200 hover:border-gray-400'
                                            }`}
                                        >
                                            {s.size}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {product.colors?.length > 0 && (
                                <div className="mt-5">
                                    <label className="text-sm font-medium text-gray-700 mb-2 block">
                                        Color
                                    </label>
                                    <div className="flex flex-wrap gap-2">
                                        {product.colors.map((c) => (
                                            <button
                                                key={c}
                                                onClick={() => setColor(c)}
                                                className={`px-3 py-1.5 rounded-lg border text-sm transition ${
                                                    color === c
                                                        ? 'border-brand-600 bg-brand-50 text-brand-700'
                                                        : 'border-gray-200'
                                                }`}
                                            >
                                                {c}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            <div className="mt-5">
                                <label className="text-sm font-medium text-gray-700 mb-2 block">
                                    Quantity
                                </label>
                                <div className="flex items-center gap-3">
                                    <button
                                        onClick={() => setQty(Math.max(1, qty - 1))}
                                        className="w-9 h-9 border rounded-lg hover:bg-gray-50"
                                    >
                                        −
                                    </button>
                                    <span className="w-10 text-center font-medium">{qty}</span>
                                    <button
                                        onClick={() => setQty(Math.min(maxStock || 1, qty + 1))}
                                        className="w-9 h-9 border rounded-lg hover:bg-gray-50"
                                    >
                                        +
                                    </button>
                                    {selectedSize && (
                                        <span className="text-xs text-gray-500 ml-2">
                                            {maxStock} in stock
                                        </span>
                                    )}
                                </div>
                            </div>

                            <button
                                onClick={handleAdd}
                                disabled={loading || !size}
                                className="btn-primary w-full mt-6 flex items-center justify-center gap-2"
                            >
                                {loading ? (
                                    <Loader2 className="animate-spin" size={18} />
                                ) : (
                                    <ShoppingBag size={18} />
                                )}
                                Add to Cart
                            </button>

                            {/* Save to Wishlist (secondary action) */}
                            <button
                                type="button"
                                onClick={() => setShowWishlist(true)}
                                className="w-full mt-3 py-2.5 rounded-lg border-2 border-brand-200 text-brand-700 hover:bg-brand-50 font-medium text-sm flex items-center justify-center gap-2 transition"
                            >
                                <Heart
                                    size={16}
                                    className={saved ? 'fill-brand-600 text-brand-600' : ''}
                                />
                                {saved ? 'Saved — Manage Wishlists' : 'Save to Wishlist'}
                            </button>

                            <ProductReviews
                                productId={product._id}
                                initialReviews={product.reviews || []}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {showWishlist && (
                <AddToWishlistModal
                    product={product}
                    onClose={() => setShowWishlist(false)}
                />
            )}
        </>
    );
}