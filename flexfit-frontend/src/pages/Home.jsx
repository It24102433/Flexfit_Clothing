import { Link } from 'react-router-dom';
import { Sparkles, Truck, Shield, ArrowRight } from 'lucide-react';

export default function Home() {
    return (
        <div>
            <section className="bg-gradient-to-br from-brand-50 via-white to-purple-50 py-20 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                        Fashion that <span className="text-brand-600">fits</span> you
                    </h1>
                    <p className="text-lg text-gray-600 mt-6 max-w-2xl mx-auto">
                        AI-powered personal styling, multi-vendor marketplace, and perfect-fit recommendations.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
                        <Link to="/mix-and-match" className="btn-primary inline-flex items-center gap-2 text-base px-6 py-3 bg-gradient-to-r from-brand-600 to-purple-600 hover:from-brand-700 hover:to-purple-700 shadow-lg shadow-brand-500/25">
                            <Sparkles size={18} /> Launch Mix & Match Studio
                        </Link>
                        <Link to="/products" className="btn-secondary inline-flex items-center gap-2 text-base px-6 py-3">
                            Shop Collection <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Virtual Mix & Match Studio Showcase Banner */}
            <section className="max-w-7xl mx-auto px-4 py-8">
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-purple-950 to-slate-900 text-white p-8 md:p-12 shadow-xl border border-purple-500/20">
                    <div className="absolute top-0 right-0 -mt-10 -mr-10 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
                    <div className="grid md:grid-cols-2 gap-8 items-center relative z-10">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 text-xs font-semibold uppercase tracking-wider mb-4 border border-brand-500/30">
                                <Sparkles size={14} /> New Feature
                            </div>
                            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight leading-tight">
                                Virtual Mix & Match <br className="hidden sm:inline" />
                                <span className="bg-gradient-to-r from-brand-400 via-pink-300 to-purple-300 bg-clip-text text-transparent">
                                    Canvas Studio
                                </span>
                            </h2>
                            <p className="text-gray-300 mt-4 text-sm md:text-base leading-relaxed">
                                Don't just guess how items look together. Drag and drop tops, jackets, pants, dresses, footwear, and accessories onto our interactive mannequin canvas. Preview color harmonies and add your complete look to cart in 1 click!
                            </p>

                            <div className="grid grid-cols-2 gap-3 mt-6 text-xs text-gray-300">
                                <div className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-brand-400" />
                                    <span>Real-Time Style Harmony Meter</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-purple-400" />
                                    <span>Anatomical Mannequin Snapping</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-pink-400" />
                                    <span>One-Click Complete Outfit Checkout</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                                    <span>Download Lookbook Snapshot</span>
                                </div>
                            </div>

                            <Link
                                to="/mix-and-match"
                                className="inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-xl bg-white text-gray-900 font-bold hover:bg-gray-100 transition shadow-lg text-sm"
                            >
                                <Sparkles size={16} className="text-brand-600" />
                                Try Mix & Match Studio Now
                            </Link>
                        </div>

                        {/* Interactive Preview Teaser Card */}
                        <div className="relative flex justify-center">
                            <div className="w-full max-w-sm bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 shadow-2xl">
                                <div className="flex items-center justify-between text-xs text-gray-300 pb-3 border-b border-white/10">
                                    <span className="font-semibold text-white">Outfit Studio Preview</span>
                                    <span className="bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full text-[10px] font-bold border border-emerald-500/30">
                                        97% Match
                                    </span>
                                </div>

                                <div className="grid grid-cols-2 gap-2 my-4">
                                    <div className="rounded-xl overflow-hidden bg-white/5 border border-white/10 aspect-square p-2">
                                        <img
                                            src="https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400"
                                            alt="Vintage Denim Jacket"
                                            className="w-full h-full object-cover rounded-lg"
                                        />
                                    </div>
                                    <div className="rounded-xl overflow-hidden bg-white/5 border border-white/10 aspect-square p-2">
                                        <img
                                            src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400"
                                            alt="Cotton Oversized Tee"
                                            className="w-full h-full object-cover rounded-lg"
                                        />
                                    </div>
                                    <div className="rounded-xl overflow-hidden bg-white/5 border border-white/10 aspect-square p-2">
                                        <img
                                            src="https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400"
                                            alt="Slim Fit Chinos"
                                            className="w-full h-full object-cover rounded-lg"
                                        />
                                    </div>
                                    <div className="rounded-xl overflow-hidden bg-white/5 border border-white/10 aspect-square p-2">
                                        <img
                                            src="https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400"
                                            alt="Canvas Sneakers"
                                            className="w-full h-full object-cover rounded-lg"
                                        />
                                    </div>
                                </div>

                                <div className="flex items-center justify-between text-xs pt-2 border-t border-white/10">
                                    <span className="text-gray-300">4 Pieces Styled</span>
                                    <span className="font-extrabold text-pink-400">LKR 21,400</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-3 gap-8">
                {[
                    { icon: Sparkles, title: 'AI Styling Studio', desc: 'Drag-and-drop virtual outfit builder with live harmony ratings' },
                    { icon: Truck, title: 'Fast Delivery', desc: 'Multi-vendor fulfillment across the island' },
                    { icon: Shield, title: 'Secure Payments', desc: 'Trusted checkout with fit guarantee' },
                ].map(({ icon: Icon, title, desc }) => (
                    <div key={title} className="card p-8 text-center">
                        <div className="w-14 h-14 bg-brand-100 text-brand-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                            <Icon size={26} />
                        </div>
                        <h3 className="font-bold text-lg">{title}</h3>
                        <p className="text-gray-600 mt-2 text-sm">{desc}</p>
                    </div>
                ))}
            </section>
        </div>
    );
}