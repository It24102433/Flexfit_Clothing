import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, User, LogOut, Menu, Store, Sparkles, Heart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

export default function Navbar() {
    const { user, logout } = useAuth();
    const { itemCount, setDrawerOpen } = useCart();
    const [menuOpen, setMenuOpen] = useState(false);
    const navigate = useNavigate();

    return (
        <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <Link to="/" className="flex items-center gap-2">
                        <div className="w-9 h-9 bg-gradient-to-br from-brand-500 to-brand-700 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-lg">F</span>
                        </div>
                        <span className="text-xl font-bold text-gray-900">FlexFit</span>
                    </Link>

                    <div className="hidden md:flex items-center gap-6">
                        <Link
                            to="/products"
                            className="text-gray-700 hover:text-brand-600 font-medium transition"
                        >
                            Shop
                        </Link>
                        <Link
                            to="/about"
                            className="text-gray-700 hover:text-brand-600 font-medium transition"
                        >
                            About
                        </Link>
                        <Link
                            to="/mix-and-match"
                            className="text-gray-700 hover:text-brand-600 font-medium transition flex items-center gap-1.5 group"
                        >
                            <Sparkles
                                size={16}
                                className="text-brand-500 group-hover:scale-110 transition-transform"
                            />
                            <span>Mix &amp; Match</span>
                            <span className="bg-gradient-to-r from-brand-600 to-purple-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full shadow-sm">
                                Studio
                            </span>
                        </Link>
                        {user?.role === 'vendor' && (
                            <Link
                                to="/vendor"
                                className="text-gray-700 hover:text-brand-600 font-medium flex items-center gap-1"
                            >
                                <Store size={16} /> Dashboard
                            </Link>
                        )}
                        {user?.role === 'admin' && (
                            <Link
                                to="/admin"
                                className="text-gray-700 hover:text-brand-600 font-medium"
                            >
                                Admin
                            </Link>
                        )}
                        {user && (
                            <Link
                                to="/orders"
                                className="text-gray-700 hover:text-brand-600 font-medium"
                            >
                                Orders
                            </Link>
                        )}
                        {user && (
                            <Link
                                to="/wishlist"
                                className="text-gray-700 hover:text-brand-600 font-medium flex items-center gap-1"
                            >
                                <Heart size={16} /> Wishlists
                            </Link>
                        )}
                        {user && (
                            <Link
                                to="/returns"
                                className="text-gray-700 hover:text-brand-600 font-medium"
                            >
                                Returns
                            </Link>
                        )}
                        {user && (
                            <Link
                                to="/cart"
                                className="text-gray-700 hover:text-brand-600 font-medium"
                            >
                                Cart
                            </Link>
                        )}
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => (user ? setDrawerOpen(true) : navigate('/login'))}
                            className="relative p-2 text-gray-700 hover:text-brand-600 transition"
                        >
                            <ShoppingBag size={22} />
                            {itemCount > 0 && (
                                <span className="absolute -top-1 -right-1 bg-brand-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                                    {itemCount}
                                </span>
                            )}
                        </button>

                        {user ? (
                            <div className="hidden md:flex items-center gap-3">
                                <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 rounded-lg">
                                    <User size={16} className="text-gray-600" />
                                    <span className="text-sm font-medium">{user.name}</span>
                                </div>
                                <button
                                    onClick={logout}
                                    className="p-2 text-gray-600 hover:text-red-500 transition"
                                >
                                    <LogOut size={18} />
                                </button>
                            </div>
                        ) : (
                            <div className="hidden md:flex items-center gap-2">
                                <Link to="/login" className="btn-secondary text-sm">
                                    Login
                                </Link>
                                <Link to="/register" className="btn-primary text-sm">
                                    Sign Up
                                </Link>
                            </div>
                        )}

                        <button
                            className="md:hidden p-2"
                            onClick={() => setMenuOpen(!menuOpen)}
                        >
                            <Menu size={22} />
                        </button>
                    </div>
                </div>

                {menuOpen && (
                    <div className="md:hidden py-4 border-t border-gray-200 flex flex-col gap-3">
                        <Link
                            to="/products"
                            className="text-gray-700 font-medium"
                            onClick={() => setMenuOpen(false)}
                        >
                            Shop
                        </Link>
                        <Link
                            to="/about"
                            className="text-gray-700 font-medium"
                            onClick={() => setMenuOpen(false)}
                        >
                            About
                        </Link>
                        <Link
                            to="/mix-and-match"
                            className="text-brand-600 font-semibold flex items-center gap-1.5"
                            onClick={() => setMenuOpen(false)}
                        >
                            <Sparkles size={16} /> Mix &amp; Match Studio
                        </Link>
                        {user?.role === 'vendor' && (
                            <Link
                                to="/vendor"
                                className="text-gray-700 font-medium"
                                onClick={() => setMenuOpen(false)}
                            >
                                Vendor Dashboard
                            </Link>
                        )}
                        {user?.role === 'admin' && (
                            <Link
                                to="/admin"
                                className="text-gray-700 font-medium"
                                onClick={() => setMenuOpen(false)}
                            >
                                Admin
                            </Link>
                        )}
                        {user && (
                            <Link
                                to="/orders"
                                className="text-gray-700 font-medium"
                                onClick={() => setMenuOpen(false)}
                            >
                                Orders
                            </Link>
                        )}
                        {user && (
                            <Link
                                to="/wishlist"
                                className="text-gray-700 font-medium flex items-center gap-1.5"
                                onClick={() => setMenuOpen(false)}
                            >
                                <Heart size={16} /> Wishlists
                            </Link>
                        )}
                        {user && (
                            <Link
                                to="/returns"
                                className="text-gray-700 font-medium"
                                onClick={() => setMenuOpen(false)}
                            >
                                Returns
                            </Link>
                        )}
                        {user && (
                            <Link
                                to="/cart"
                                className="text-gray-700 font-medium"
                                onClick={() => setMenuOpen(false)}
                            >
                                Cart
                            </Link>
                        )}
                        {user ? (
                            <button
                                onClick={() => {
                                    setMenuOpen(false);
                                    logout();
                                }}
                                className="text-left text-red-500 font-medium"
                            >
                                Logout
                            </button>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="text-gray-700 font-medium"
                                    onClick={() => setMenuOpen(false)}
                                >
                                    Login
                                </Link>
                                <Link
                                    to="/register"
                                    className="text-gray-700 font-medium"
                                    onClick={() => setMenuOpen(false)}
                                >
                                    Sign Up
                                </Link>
                            </>
                        )}
                    </div>
                )}
            </div>
        </nav>
    );
}