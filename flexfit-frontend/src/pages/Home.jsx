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
                    <Link to="/products" className="btn-primary inline-flex items-center gap-2 mt-8 text-base px-6 py-3">
                        Shop Now <ArrowRight size={18} />
                    </Link>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-4 py-16 grid md:grid-cols-3 gap-8">
                {[
                    { icon: Sparkles, title: 'AI Styling', desc: 'Personalized outfit recommendations' },
                    { icon: Truck, title: 'Fast Delivery', desc: 'Multi-vendor fulfillment' },
                    { icon: Shield, title: 'Secure Payments', desc: 'Trusted checkout experience' },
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