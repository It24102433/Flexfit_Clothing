import { Link } from 'react-router-dom';
import { Sparkles, Truck, Shield, ArrowRight, Star, Zap, Package } from 'lucide-react';

export default function Home() {
    return (
        <div className="overflow-x-hidden">

            {/* ══════════════════════════════════════
                HERO SECTION
            ══════════════════════════════════════ */}
            <section className="relative min-h-[92vh] flex items-center bg-gray-950 overflow-hidden">
                {/* Animated gradient blobs */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-brand-600/20 rounded-full blur-[120px] animate-pulse" />
                    <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[100px] animate-pulse delay-700" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-900/10 rounded-full blur-[140px]" />
                </div>

                {/* Grid pattern overlay */}
                <div className="absolute inset-0 opacity-[0.03]"
                    style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        {/* Left column */}
                        <div>
                            <div className="inline-flex items-center gap-2 bg-brand-500/10 border border-brand-500/30 text-brand-400 text-xs font-bold px-4 py-2 rounded-full mb-8 backdrop-blur-sm">
                                <Sparkles size={14} className="animate-pulse" />
                                AI-Powered Fashion Marketplace
                            </div>

                            <h1 className="text-5xl md:text-6xl xl:text-7xl font-black text-white leading-[1.05] tracking-tight">
                                Fashion that{' '}
                                <span className="bg-gradient-to-r from-brand-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                                    fits you
                                </span>
                                <br />perfectly.
                            </h1>

                            <p className="text-gray-400 text-lg md:text-xl mt-8 max-w-lg leading-relaxed">
                                AI-powered personal styling, multi-vendor marketplace, and virtual outfit builder — all in one place.
                            </p>

                            <div className="flex flex-wrap gap-4 mt-10">
                                <Link
                                    to="/mix-and-match"
                                    className="group inline-flex items-center gap-2.5 bg-gradient-to-r from-brand-600 to-purple-600 hover:from-brand-500 hover:to-purple-500 text-white font-bold px-7 py-4 rounded-2xl shadow-2xl shadow-brand-900/50 transition-all duration-300 hover:scale-105 hover:shadow-brand-600/40 text-base"
                                >
                                    <Sparkles size={18} className="group-hover:rotate-12 transition-transform" />
                                    Mix & Match Studio
                                </Link>
                                <Link
                                    to="/products"
                                    className="group inline-flex items-center gap-2.5 bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/30 text-white font-bold px-7 py-4 rounded-2xl backdrop-blur-sm transition-all duration-300 hover:scale-105 text-base"
                                >
                                    Shop Collection
                                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>

                            {/* Stats row */}
                            <div className="grid grid-cols-3 gap-6 mt-14 pt-10 border-t border-white/10">
                                {[
                                    { num: '500+', label: 'Products' },
                                    { num: '50+', label: 'Vendors' },
                                    { num: '10K+', label: 'Customers' },
                                ].map(({ num, label }) => (
                                    <div key={label}>
                                        <p className="text-3xl font-black text-white">{num}</p>
                                        <p className="text-sm text-gray-500 mt-1">{label}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right column — Studio preview card */}
                        <div className="relative flex justify-center lg:justify-end">
                            <div className="relative w-full max-w-sm">
                                {/* Glow effect behind card */}
                                <div className="absolute inset-0 bg-gradient-to-br from-brand-600/30 to-purple-600/30 rounded-3xl blur-2xl scale-110" />

                                <div className="relative bg-gray-900/80 backdrop-blur-xl rounded-3xl border border-white/10 p-6 shadow-2xl">
                                    <div className="flex items-center justify-between mb-5">
                                        <div>
                                            <p className="text-white font-bold text-sm">Outfit Studio</p>
                                            <p className="text-gray-500 text-xs mt-0.5">AI-curated look</p>
                                        </div>
                                        <div className="flex items-center gap-1.5 bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-bold px-3 py-1.5 rounded-full">
                                            <Star size={10} className="fill-emerald-400" /> 97% Match
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-3">
                                        {[
                                            { src: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400', alt: 'Denim Jacket' },
                                            { src: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400', alt: 'Oversized Tee' },
                                            { src: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400', alt: 'Slim Chinos' },
                                            { src: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400', alt: 'Canvas Sneakers' },
                                        ].map(({ src, alt }) => (
                                            <div key={alt} className="aspect-square rounded-xl overflow-hidden bg-white/5 border border-white/10">
                                                <img src={src} alt={alt} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex items-center justify-between mt-5 pt-5 border-t border-white/10">
                                        <div>
                                            <p className="text-gray-400 text-xs">4 Pieces • Full Look</p>
                                            <p className="text-white font-black text-lg mt-0.5">LKR 21,400</p>
                                        </div>
                                        <Link to="/mix-and-match" className="bg-gradient-to-r from-brand-500 to-purple-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl hover:scale-105 transition-transform shadow-lg">
                                            Try Now →
                                        </Link>
                                    </div>
                                </div>

                                {/* Floating badges */}
                                <div className="absolute -top-4 -left-4 bg-white rounded-2xl shadow-xl p-3 border border-gray-100 flex items-center gap-2">
                                    <div className="w-8 h-8 bg-emerald-100 rounded-xl flex items-center justify-center">
                                        <Zap size={16} className="text-emerald-600" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-gray-500 font-medium">AI Harmony</p>
                                        <p className="text-xs font-black text-gray-900">Live Score</p>
                                    </div>
                                </div>
                                <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-xl p-3 border border-gray-100 flex items-center gap-2">
                                    <div className="w-8 h-8 bg-brand-100 rounded-xl flex items-center justify-center">
                                        <Package size={16} className="text-brand-600" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-gray-500 font-medium">Fast Delivery</p>
                                        <p className="text-xs font-black text-gray-900">Island-wide</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ══════════════════════════════════════
                MIX & MATCH FEATURE BANNER
            ══════════════════════════════════════ */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-purple-950 to-slate-900 text-white p-8 md:p-12 shadow-2xl border border-purple-500/20">
                    <div className="absolute top-0 right-0 -mt-16 -mr-16 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute bottom-0 left-0 -mb-16 -ml-16 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

                    <div className="grid md:grid-cols-2 gap-10 items-center relative z-10">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-500/20 text-brand-300 text-xs font-bold uppercase tracking-wider mb-5 border border-brand-500/30">
                                <Sparkles size={12} /> New Feature
                            </div>
                            <h2 className="text-3xl md:text-4xl font-black tracking-tight leading-tight">
                                Virtual Mix & Match{' '}
                                <span className="bg-gradient-to-r from-brand-400 via-pink-300 to-purple-300 bg-clip-text text-transparent">
                                    Canvas Studio
                                </span>
                            </h2>
                            <p className="text-gray-300 mt-4 leading-relaxed">
                                Drag and drop tops, jackets, pants, dresses, footwear, and accessories onto our interactive canvas. Preview color harmonies and add your complete look to cart in one click!
                            </p>

                            <div className="grid grid-cols-2 gap-3 mt-6">
                                {[
                                    { dot: 'bg-brand-400', text: 'Real-Time Style Harmony Meter' },
                                    { dot: 'bg-purple-400', text: 'Anatomical Mannequin Snapping' },
                                    { dot: 'bg-pink-400', text: 'One-Click Outfit Checkout' },
                                    { dot: 'bg-emerald-400', text: 'Download Lookbook Snapshot' },
                                ].map(({ dot, text }) => (
                                    <div key={text} className="flex items-center gap-2 text-xs text-gray-300">
                                        <span className={`w-2 h-2 rounded-full flex-shrink-0 ${dot}`} />
                                        {text}
                                    </div>
                                ))}
                            </div>

                            <Link to="/mix-and-match" className="inline-flex items-center gap-2 mt-8 px-6 py-3.5 rounded-2xl bg-white text-gray-900 font-bold hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-xl text-sm">
                                <Sparkles size={16} className="text-brand-600" />
                                Try Mix & Match Studio Now
                            </Link>
                        </div>

                        <div className="relative flex justify-center">
                            <div className="w-full max-w-sm bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 shadow-2xl">
                                <div className="flex items-center justify-between text-xs text-gray-300 pb-3 border-b border-white/10">
                                    <span className="font-bold text-white">Outfit Studio Preview</span>
                                    <span className="bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full text-[10px] font-bold border border-emerald-500/30">97% Match</span>
                                </div>
                                <div className="grid grid-cols-2 gap-2 my-4">
                                    {[
                                        'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400',
                                        'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
                                        'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400',
                                        'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400',
                                    ].map((src, i) => (
                                        <div key={i} className="rounded-xl overflow-hidden bg-white/5 border border-white/10 aspect-square p-1.5">
                                            <img src={src} alt="" className="w-full h-full object-cover rounded-lg" />
                                        </div>
                                    ))}
                                </div>
                                <div className="flex items-center justify-between text-xs pt-2 border-t border-white/10">
                                    <span className="text-gray-300">4 Pieces Styled</span>
                                    <span className="font-black text-pink-400">LKR 21,400</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ══════════════════════════════════════
                FEATURES SECTION
            ══════════════════════════════════════ */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-black text-gray-900">Why choose FlexFit?</h2>
                    <p className="text-gray-500 mt-3 max-w-xl mx-auto">Everything you need for a premium fashion shopping experience.</p>
                </div>
                <div className="grid md:grid-cols-3 gap-6">
                    {[
                        {
                            icon: Sparkles,
                            title: 'AI Styling Studio',
                            desc: 'Drag-and-drop virtual outfit builder with live harmony ratings and AI-powered suggestions.',
                            gradient: 'from-brand-500 to-purple-600',
                            bg: 'from-brand-50 to-purple-50',
                            border: 'border-brand-100',
                        },
                        {
                            icon: Truck,
                            title: 'Fast Island Delivery',
                            desc: 'Multi-vendor fulfillment across Sri Lanka. Free shipping on orders over LKR 5,000.',
                            gradient: 'from-emerald-500 to-teal-600',
                            bg: 'from-emerald-50 to-teal-50',
                            border: 'border-emerald-100',
                        },
                        {
                            icon: Shield,
                            title: 'Secure & Guaranteed',
                            desc: 'Trusted checkout with PayHere. Easy returns and full fit guarantee on every order.',
                            gradient: 'from-blue-500 to-indigo-600',
                            bg: 'from-blue-50 to-indigo-50',
                            border: 'border-blue-100',
                        },
                    ].map(({ icon: Icon, title, desc, gradient, bg, border }) => (
                        <div key={title} className={`group relative bg-gradient-to-br ${bg} border ${border} rounded-3xl p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden`}>
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-5 bg-gradient-to-br from-gray-900 to-gray-900 transition-opacity duration-300 rounded-3xl" />
                            <div className={`w-14 h-14 bg-gradient-to-br ${gradient} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                                <Icon size={26} className="text-white" />
                            </div>
                            <h3 className="font-black text-xl text-gray-900 mb-3">{title}</h3>
                            <p className="text-gray-600 leading-relaxed">{desc}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}