import { useEffect, useState } from 'react';
import { Search, SlidersHorizontal, X, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';

const CATEGORIES = ['Tops', 'Bottoms', 'Dresses', 'Outerwear', 'Footwear', 'Accessories'];
const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const COLORS = ['Black', 'White', 'Blue', 'Red', 'Green', 'Pink', 'Beige'];

export default function ProductList() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showFilters, setShowFilters] = useState(false);

    const [filters, setFilters] = useState({
        keyword: '', category: '', size: '', color: '',
        minPrice: '', maxPrice: '', sort: 'newest',
    });

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const params = Object.fromEntries(Object.entries(filters).filter(([_, v]) => v));
            const { data } = await api.get('/products', { params });
            setProducts(data.products);
        } catch {
            setProducts([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const t = setTimeout(fetchProducts, 400);
        return () => clearTimeout(t);
    }, [filters]);

    const clearFilters = () =>
        setFilters({ keyword: '', category: '', size: '', color: '', minPrice: '', maxPrice: '', sort: 'newest' });

    const activeFilterCount = Object.entries(filters).filter(([k, v]) => v && k !== 'sort').length;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Shop Collection</h1>
                    <p className="text-gray-600 mt-1">{products.length} products found</p>
                </div>
                <div className="flex gap-2 w-full md:w-auto">
                    <div className="relative flex-1 md:w-72">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            value={filters.keyword}
                            onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
                            className="input-field pl-10"
                            placeholder="Search products..."
                        />
                    </div>
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        className="btn-secondary flex items-center gap-2 whitespace-nowrap"
                    >
                        <SlidersHorizontal size={18} />
                        Filters {activeFilterCount > 0 && <span className="bg-brand-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{activeFilterCount}</span>}
                    </button>
                </div>
            </div>

            {/* Virtual Mix & Match Banner */}
            <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-brand-600 via-purple-600 to-indigo-600 text-white shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center flex-shrink-0 text-white">
                        <Sparkles size={20} />
                    </div>
                    <div>
                        <h3 className="font-bold text-sm sm:text-base leading-snug">Virtual Mix & Match Studio</h3>
                        <p className="text-xs text-white/80 mt-0.5">
                            Drag garments onto an interactive mannequin, verify color harmony, and assemble full outfits before purchasing!
                        </p>
                    </div>
                </div>
                <Link
                    to="/mix-and-match"
                    className="px-4 py-2 bg-white text-gray-900 hover:bg-gray-100 rounded-xl text-xs font-bold transition shadow-sm whitespace-nowrap flex items-center gap-1.5"
                >
                    <Sparkles size={14} className="text-brand-600" />
                    Open Studio
                </Link>
            </div>

            {showFilters && (
                <div className="card p-6 mb-6">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="font-semibold">Refine Results</h3>
                        {activeFilterCount > 0 && (
                            <button onClick={clearFilters} className="text-sm text-brand-600 hover:underline flex items-center gap-1">
                                <X size={14} /> Clear all
                            </button>
                        )}
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                            <label className="text-xs font-medium text-gray-600 uppercase mb-1.5 block">Category</label>
                            <select value={filters.category} onChange={(e) => setFilters({ ...filters, category: e.target.value })} className="input-field">
                                <option value="">All</option>
                                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="text-xs font-medium text-gray-600 uppercase mb-1.5 block">Size</label>
                            <select value={filters.size} onChange={(e) => setFilters({ ...filters, size: e.target.value })} className="input-field">
                                <option value="">All</option>
                                {SIZES.map((s) => <option key={s}>{s}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="text-xs font-medium text-gray-600 uppercase mb-1.5 block">Color</label>
                            <select value={filters.color} onChange={(e) => setFilters({ ...filters, color: e.target.value })} className="input-field">
                                <option value="">All</option>
                                {COLORS.map((c) => <option key={c}>{c}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="text-xs font-medium text-gray-600 uppercase mb-1.5 block">Sort By</label>
                            <select value={filters.sort} onChange={(e) => setFilters({ ...filters, sort: e.target.value })} className="input-field">
                                <option value="newest">Newest</option>
                                <option value="price_asc">Price: Low to High</option>
                                <option value="price_desc">Price: High to Low</option>
                                <option value="rating">Top Rated</option>
                            </select>
                        </div>
                        <div>
                            <label className="text-xs font-medium text-gray-600 uppercase mb-1.5 block">Min Price (LKR)</label>
                            <input type="number" value={filters.minPrice} onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })} className="input-field" placeholder="0" />
                        </div>
                        <div>
                            <label className="text-xs font-medium text-gray-600 uppercase mb-1.5 block">Max Price (LKR)</label>
                            <input type="number" value={filters.maxPrice} onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })} className="input-field" placeholder="10000" />
                        </div>
                    </div>
                </div>
            )}

            {loading ? (
                <Loader />
            ) : products.length === 0 ? (
                <div className="text-center py-20">
                    <p className="text-gray-500 text-lg">No products found</p>
                    <button onClick={clearFilters} className="btn-primary mt-4">Clear filters</button>
                </div>
            ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {products.map((p) => <ProductCard key={p._id} product={p} />)}
                </div>
            )}
        </div>
    );
}