import { useState, useEffect, useRef } from 'react';
import { Eye, Star, Sparkles, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import QuickViewModal from './QuickViewModal';
import AddToWishlistModal from './AddToWishlistModal';
import { useWishlist } from '../context/WishlistContext';

export default function ProductCard({ product }) {
    const [open, setOpen] = useState(false);
    const [showWishlist, setShowWishlist] = useState(false);
    const [hoverIndex, setHoverIndex] = useState(0);
    const intervalRef = useRef(null);

    const { isProductSaved } = useWishlist();
    const saved = isProductSaved(product._id);

    const images = product.images?.length
        ? product.images
        : ['https://via.placeholder.com/400x533?text=No+Image'];
    const hasMultiple = images.length > 1;

    // On hover → cycle through images every 900ms. On leave → reset.
    const handleMouseEnter = () => {
        if (!hasMultiple) return;
        intervalRef.current = setInterval(() => {
            setHoverIndex((i) => (i + 1) % images.length);
        }, 900);
    };

    const handleMouseLeave = () => {
        if (intervalRef.current) clearInterval(intervalRef.current);
        intervalRef.current = null;
        setHoverIndex(0);
    };

    useEffect(() => () => {
        if (intervalRef.current) clearInterval(intervalRef.current);
    }, []);

    return (
        <>
            <div className="card group overflow-hidden">
                <div
                    className="relative aspect-[3/4] bg-gray-100 overflow-hidden"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                >
                    <img
                        src={images[hoverIndex]}
                        alt={product.name}
                        className="w-full h-full object-cover transition-opacity duration-300"
                    />

                    {/* Image dots indicator (bottom-left) */}
                    {hasMultiple && (
                        <div className="absolute bottom-3 left-3 flex items-center gap-1 z-10">
                            {images.map((_, idx) => (
                                <span
                                    key={idx}
                                    className={`w-1.5 h-1.5 rounded-full transition-all ${
                                        hoverIndex === idx
                                            ? 'bg-white w-4'
                                            : 'bg-white/60'
                                    }`}
                                />
                            ))}
                        </div>
                    )}

                    {/* Wishlist heart */}
                    <button
                        type="button"
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            setShowWishlist(true);
                        }}
                        title={saved ? 'Saved to a wishlist' : 'Save to wishlist'}
                        className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/95 hover:bg-white shadow-md flex items-center justify-center transition-transform hover:scale-110"
                    >
                        <Heart
                            size={16}
                            className={saved ? 'fill-brand-600 text-brand-600' : 'text-gray-700'}
                        />
                    </button>

                    <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 flex flex-col gap-1.5 transition-all">
                        <Link
                            to={`/mix-and-match?item=${product._id}`}
                            className="bg-gradient-to-r from-brand-600 to-purple-600 hover:from-brand-700 hover:to-purple-700 text-white py-1.5 px-3 rounded-lg font-semibold text-xs flex items-center justify-center gap-1.5 shadow-lg transition-all"
                        >
                            <Sparkles size={14} /> Style in Mix & Match
                        </Link>
                        <button
                            type="button"
                            onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                setOpen(true);
                            }}
                            className="bg-white/95 hover:bg-white text-gray-900 py-1.5 px-3 rounded-lg font-medium text-xs flex items-center justify-center gap-1.5 shadow-md transition-all"
                        >
                            <Eye size={14} /> Quick View
                        </button>
                    </div>

                    {product.totalStock === 0 && (
                        <span className="absolute top-3 left-3 bg-red-500 text-white text-xs px-2 py-1 rounded">
                            Out of Stock
                        </span>
                    )}
                </div>

                <div className="p-4">
                    <p className="text-xs text-gray-500 uppercase tracking-wide">
                        {product.category}
                    </p>
                    <h3 className="font-medium text-gray-900 mt-1 truncate">{product.name}</h3>
                    <div className="flex items-center justify-between mt-2">
                        <p className="font-bold text-gray-900">
                            LKR {product.price?.toLocaleString()}
                        </p>
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                            <Star size={12} className="fill-yellow-400 text-yellow-400" />
                            {product.ratings?.toFixed(1) || '0.0'}
                        </div>
                    </div>
                </div>
            </div>

            {open && <QuickViewModal product={product} onClose={() => setOpen(false)} />}
            {showWishlist && (
                <AddToWishlistModal
                    product={product}
                    onClose={() => setShowWishlist(false)}
                />
            )}
        </>
    );
}