import { useState } from 'react';
import { Eye, Star } from 'lucide-react';
import QuickViewModal from './QuickViewModal';

export default function ProductCard({ product }) {
    const [open, setOpen] = useState(false);

    return (
        <>
            <div className="card group overflow-hidden">
                <div className="relative aspect-[3/4] bg-gray-100 overflow-hidden">
                    <img
                        src={product.images?.[0] || 'https://via.placeholder.com/400x533?text=No+Image'}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <button
                        onClick={() => setOpen(true)}
                        className="absolute inset-x-4 bottom-4 opacity-0 group-hover:opacity-100 bg-white text-gray-900 py-2 rounded-lg font-medium text-sm flex items-center justify-center gap-2 shadow-lg transition-all"
                    >
                        <Eye size={16} /> Quick View
                    </button>
                    {product.totalStock === 0 && (
                        <span className="absolute top-3 left-3 bg-red-500 text-white text-xs px-2 py-1 rounded">Out of Stock</span>
                    )}
                </div>
                <div className="p-4">
                    <p className="text-xs text-gray-500 uppercase tracking-wide">{product.category}</p>
                    <h3 className="font-medium text-gray-900 mt-1 truncate">{product.name}</h3>
                    <div className="flex items-center justify-between mt-2">
                        <p className="font-bold text-gray-900">LKR {product.price?.toLocaleString()}</p>
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                            <Star size={12} className="fill-yellow-400 text-yellow-400" />
                            {product.ratings?.toFixed(1) || '0.0'}
                        </div>
                    </div>
                </div>
            </div>
            {open && <QuickViewModal product={product} onClose={() => setOpen(false)} />}
        </>
    );
}