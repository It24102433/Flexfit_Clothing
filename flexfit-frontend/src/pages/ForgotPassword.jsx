import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Loader2, ArrowLeft, CheckCircle2 } from 'lucide-react';
import api from '../services/api';
import toast from 'react-hot-toast';

export default function ForgotPassword() {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!email) return;
        setLoading(true);
        try {
            await api.post('/auth/forgot-password', { email });
            setSent(true);
        } catch (err) {
            toast.error(err.response?.data?.message || 'Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4 bg-gradient-to-br from-brand-50 via-white to-purple-50">
            <div className="w-full max-w-md">
                <div className="card p-8">
                    {sent ? (
                        <div className="text-center">
                            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <CheckCircle2 size={36} className="text-emerald-600" />
                            </div>
                            <h1 className="text-2xl font-bold text-gray-900">Check your inbox</h1>
                            <p className="text-gray-600 mt-2 text-sm">
                                If <span className="font-medium">{email}</span> is registered,
                                we've sent a password reset link. It expires in 15 minutes.
                            </p>
                            <p className="text-xs text-gray-500 mt-4">
                                Didn't receive the email? Check your spam folder, or{' '}
                                <button
                                    onClick={() => setSent(false)}
                                    className="text-brand-600 font-medium hover:underline"
                                >
                                    try again
                                </button>
                                .
                            </p>
                            <Link
                                to="/login"
                                className="inline-flex items-center gap-2 mt-6 text-sm font-medium text-brand-600 hover:underline"
                            >
                                <ArrowLeft size={14} /> Back to sign in
                            </Link>
                        </div>
                    ) : (
                        <>
                            <div className="text-center mb-8">
                                <h1 className="text-3xl font-bold text-gray-900">
                                    Forgot password?
                                </h1>
                                <p className="text-gray-600 mt-2 text-sm">
                                    Enter your email and we'll send you a reset link.
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                        Email
                                    </label>
                                    <div className="relative">
                                        <Mail
                                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                            size={18}
                                        />
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="input-field pl-10"
                                            placeholder="you@example.com"
                                            required
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="btn-primary w-full flex justify-center items-center gap-2"
                                >
                                    {loading && <Loader2 className="animate-spin" size={18} />}
                                    {loading ? 'Sending...' : 'Send Reset Link'}
                                </button>
                            </form>

                            <p className="text-center text-sm text-gray-600 mt-6">
                                Remembered it?{' '}
                                <Link
                                    to="/login"
                                    className="text-brand-600 font-medium hover:underline"
                                >
                                    Sign in
                                </Link>
                            </p>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}