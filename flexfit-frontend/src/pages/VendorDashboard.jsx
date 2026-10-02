import { useEffect, useState } from 'react';
import {
    Package, DollarSign, ShoppingCart, Plus, Loader2,
    Store, X, Edit2, Trash2, Save, Upload, Mail
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import api, { uploadImages } from '../services/api';
import Loader from '../components/Loader';
import LowStockBanner from '../components/LowStockBanner';
import toast from 'react-hot-toast';
import PromotionsTab from '../components/PromotionsTab';
import ColorPicker from '../components/ColorPicker';

const CATEGORIES = ['Tops', 'Bottoms', 'Dresses', 'Outerwear', 'Footwear', 'Accessories'];
const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export default function VendorDashboard() {
    const [loading, setLoading] = useState(true);
    const [vendor, setVendor] = useState(null);
    const [stats, setStats] = useState(null);
    const [orders, setOrders] = useState([]);
    const [products, setProducts] = useState([]);
    const [showAddProduct, setShowAddProduct] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [showVendorSetup, setShowVendorSetup] = useState(false);
    const [sendingReport, setSendingReport] = useState(false);

    // ── NEW: low-stock state ─────────────────────────────────
    const [lowStockAlerts, setLowStockAlerts] = useState([]);
    const [bannerDismissed, setBannerDismissed] = useState(false);

    const loadDashboard = async () => {
        setLoading(true);
        try {
            const { data } = await api.get('/vendors/dashboard');
            setVendor(data.vendor);
            setStats(data.stats);
            setOrders(data.orders);

            const p = await api.get('/products', {
                params: { limit: 100, vendor: data.vendor._id },
            });
            setProducts(p.data.products);

            // Fetch low-stock alerts for the banner
            const ls = await api.get('/vendors/low-stock');
            setLowStockAlerts(ls.data.alerts || []);
        } catch (err) {
            if (err.response?.status === 404) setShowVendorSetup(true);
            else toast.error('Failed to load dashboard');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { loadDashboard(); }, []);

    const updateOrderStatus = async (orderId, status) => {
        try {
            await api.put(`/vendors/orders/${orderId}/status`, { status });
            toast.success('Order status updated');
            loadDashboard();
        } catch {
            toast.error('Update failed');
        }
    };

    const deleteProduct = async (id, name) => {
        if (!confirm(`Delete "${name}"?`)) return;
        try {
            await api.delete(`/products/${id}`);
            toast.success('Product deleted');
            loadDashboard();
        } catch {
            toast.error('Delete failed');
        }
    };

    const sendReportEmail = async () => {
        setSendingReport(true);
        try {
            await api.post('/vendors/report/email');
            toast.success('Performance report sent to your email!');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to send report');
        } finally {
            setSendingReport(false);
        }
    };

    const getChartData = () => {
        if (!orders.length) return [];
        const groups = {};
        orders.forEach((o) => {
            const date = new Date(o.createdAt).toLocaleDateString();
            if (!groups[date]) groups[date] = 0;
            groups[date] += o.totalPrice;
        });

        return Object.keys(groups)
            .reverse()
            .map((date) => ({ date, revenue: groups[date] }));
    };

    const chartData = getChartData();

    if (loading) return <Loader />;
    if (showVendorSetup)
        return (
            <VendorSetup
                onComplete={() => {
                    setShowVendorSetup(false);
                    loadDashboard();
                }}
            />
        );

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            {/* ── Header ───────────────────────────────────────── */}
            <div className="flex justify-between items-center mb-6 flex-wrap gap-3">
                <div>
                    <h1 className="text-3xl font-bold flex items-center gap-2">
                        <Store className="text-brand-600" /> {vendor?.storeName}
                    </h1>
                    <p className="text-gray-600 mt-1">Vendor Dashboard</p>
                </div>
                <div className="flex gap-3 flex-wrap">
                    <button
                        onClick={sendReportEmail}
                        disabled={sendingReport}
                        className="btn-secondary flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium transition"
                    >
                        {sendingReport ? (
                            <Loader2 size={18} className="animate-spin" />
                        ) : (
                            <Mail size={18} />
                        )}
                        Email Report
                    </button>
                    <button
                        onClick={() => setShowAddProduct(true)}
                        className="btn-primary flex items-center gap-2"
                    >
                        <Plus size={18} /> Add Product
                    </button>
                </div>
            </div>

            {/* ── Low-Stock Banner ─────────────────────────────── */}
            {!bannerDismissed && lowStockAlerts.length > 0 && (
                <LowStockBanner
                    alerts={lowStockAlerts}
                    onDismiss={() => setBannerDismissed(true)}
                />
            )}

            {/* ── Stats grid ───────────────────────────────────── */}
            <div className="grid md:grid-cols-4 gap-4 mb-8">
                {[
                    { label: 'Total Orders', value: stats?.totalOrders || 0, icon: ShoppingCart },
                    {
                        label: 'Revenue (LKR)',
                        value: (stats?.totalRevenue || 0).toLocaleString(),
                        icon: DollarSign,
                    },
                    { label: 'Pending', value: stats?.pending || 0, icon: Package },
                    { label: 'Delivered', value: stats?.delivered || 0, icon: Package },
                ].map(({ label, value, icon: Icon }) => (
                    <div key={label} className="card p-5">
                        <div className="flex items-center justify-between">
                            <p className="text-xs text-gray-500 uppercase">{label}</p>
                            <Icon size={18} className="text-brand-600" />
                        </div>
                        <p className="text-2xl font-bold mt-2">{value}</p>
                    </div>
                ))}
            </div>

            {/* ── Revenue chart ────────────────────────────────── */}
            {chartData.length > 0 && (
                <div className="card p-6 mb-8">
                    <h2 className="font-bold text-lg mb-6">Revenue Over Time</h2>
                    <div className="h-72 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                                <XAxis
                                    dataKey="date"
                                    tick={{ fill: '#6b7280', fontSize: 12 }}
                                    axisLine={false}
                                    tickLine={false}
                                    dy={10}
                                />
                                <YAxis
                                    tick={{ fill: '#6b7280', fontSize: 12 }}
                                    axisLine={false}
                                    tickLine={false}
                                    dx={-10}
                                    tickFormatter={(value) => `LKR ${value}`}
                                />
                                <Tooltip formatter={(value) => `LKR ${value.toLocaleString()}`} />
                                <Line
                                    type="monotone"
                                    dataKey="revenue"
                                    stroke="#4f46e5"
                                    strokeWidth={3}
                                    dot={{ r: 4, fill: '#4f46e5', strokeWidth: 0 }}
                                    activeDot={{ r: 6, fill: '#4f46e5', stroke: '#fff', strokeWidth: 2 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            )}

            {/* ── Products table ───────────────────────────────── */}
            <div className="card p-6 mb-8">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="font-bold text-lg">My Products ({products.length})</h2>
                    {lowStockAlerts.length > 0 && (
                        <span className="text-xs font-semibold bg-amber-100 text-amber-800 px-2.5 py-1 rounded-full">
                            ⚠️ {lowStockAlerts.length} variant
                            {lowStockAlerts.length > 1 ? 's' : ''} need attention
                        </span>
                    )}
                </div>

                {products.length === 0 ? (
                    <div className="text-center py-8">
                        <p className="text-gray-500 text-sm mb-3">No products yet.</p>
                        <button
                            onClick={() => setShowAddProduct(true)}
                            className="btn-primary text-sm"
                        >
                            Add Your First Product
                        </button>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-left">
                            <tr>
                                <th className="p-3">Image</th>
                                <th className="p-3">Name</th>
                                <th className="p-3">Category</th>
                                <th className="p-3">Price</th>
                                <th className="p-3">Stock</th>
                                <th className="p-3">Status</th>
                                <th className="p-3 text-right">Actions</th>
                            </tr>
                            </thead>
                            <tbody>
                            {products.map((p) => {
                                // Per-product low-stock count for a compact badge
                                const productAlerts = lowStockAlerts.filter(
                                    (a) => a.productId?.toString() === p._id?.toString()
                                );
                                return (
                                    <tr key={p._id} className="border-b hover:bg-gray-50">
                                        <td className="p-3">
                                            <img
                                                src={p.images?.[0]}
                                                alt=""
                                                className="w-12 h-14 object-cover rounded"
                                            />
                                        </td>
                                        <td className="p-3 font-medium">
                                            <div className="flex items-center gap-2 flex-wrap">
                                                {p.name}
                                                {productAlerts.length > 0 && (
                                                    <span
                                                        className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                                                            productAlerts.some(
                                                                (a) => a.severity === 'out'
                                                            )
                                                                ? 'bg-red-100 text-red-700'
                                                                : 'bg-amber-100 text-amber-700'
                                                        }`}
                                                        title={productAlerts
                                                            .map(
                                                                (a) =>
                                                                    `${a.size}: ${a.stock}`
                                                            )
                                                            .join(', ')}
                                                    >
                                                            {productAlerts.some(
                                                                (a) => a.severity === 'out'
                                                            )
                                                                ? '⚠️ OUT'
                                                                : `⚠️ ${productAlerts.length} low`}
                                                        </span>
                                                )}
                                            </div>
                                        </td>
                                        <td className="p-3">{p.category}</td>
                                        <td className="p-3">
                                            LKR {p.price.toLocaleString()}
                                        </td>
                                        <td
                                            className={`p-3 font-medium ${
                                                p.totalStock < 5 ? 'text-red-500' : ''
                                            }`}
                                        >
                                            {p.totalStock} {p.totalStock < 5 && '⚠️'}
                                        </td>
                                        <td className="p-3">
                                                <span
                                                    className={`text-xs ${
                                                        p.isActive
                                                            ? 'text-green-600'
                                                            : 'text-red-500'
                                                    }`}
                                                >
                                                    {p.isActive ? '● Active' : '● Hidden'}
                                                </span>
                                        </td>
                                        <td className="p-3 text-right space-x-2">
                                            <button
                                                onClick={() => setEditingProduct(p)}
                                                className="text-blue-600 hover:text-blue-800"
                                            >
                                                <Edit2 size={16} />
                                            </button>
                                            <button
                                                onClick={() => deleteProduct(p._id, p.name)}
                                                className="text-red-500 hover:text-red-700"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* ── Recent orders ────────────────────────────────── */}
            <div className="card p-6 mb-8">
                <h2 className="font-bold text-lg mb-4">Recent Orders ({orders.length})</h2>
                {orders.length === 0 ? (
                    <p className="text-gray-500 text-sm">No orders yet.</p>
                ) : (
                    <div className="space-y-3">
                        {orders.map((o) => (
                            <div
                                key={o._id}
                                className="border rounded-lg p-4 flex flex-wrap gap-4 justify-between items-center"
                            >
                                <div className="min-w-0">
                                    <p className="font-medium text-sm">{o.orderNumber}</p>
                                    <p className="text-xs text-gray-500">
                                        {o.user?.name} • {o.shippingAddress.city}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                        {new Date(o.createdAt).toLocaleDateString()}
                                    </p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <p className="font-bold text-sm">
                                        LKR {o.totalPrice.toLocaleString()}
                                    </p>
                                    <select
                                        value={o.status}
                                        onChange={(e) =>
                                            updateOrderStatus(o._id, e.target.value)
                                        }
                                        className="input-field text-sm py-1.5"
                                    >
                                        {[
                                            'Pending',
                                            'Processing',
                                            'Shipped',
                                            'Delivered',
                                            'Cancelled',
                                        ].map((s) => (
                                            <option key={s}>{s}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* ── Promotions ───────────────────────────────────── */}
            <div className="mb-8">
                <PromotionsTab />
            </div>

            {/* ── Modals ───────────────────────────────────────── */}
            {showAddProduct && (
                <ProductFormModal
                    mode="create"
                    vendorId={vendor._id}
                    onClose={() => setShowAddProduct(false)}
                    onSaved={() => {
                        setShowAddProduct(false);
                        loadDashboard();
                    }}
                />
            )}
            {editingProduct && (
                <ProductFormModal
                    mode="edit"
                    product={editingProduct}
                    onClose={() => setEditingProduct(null)}
                    onSaved={() => {
                        setEditingProduct(null);
                        loadDashboard();
                    }}
                />
            )}
        </div>
    );
}

// ═══════════════════════════════════════════════════════════════
// VendorSetup — one-time profile creation
// ═══════════════════════════════════════════════════════════════
function VendorSetup({ onComplete }) {
    const [form, setForm] = useState({ storeName: '', businessRegNo: '', description: '' });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post('/vendors/register', form);
            toast.success('Vendor profile created!');
            onComplete();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Setup failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-xl mx-auto p-8">
            <div className="card p-8">
                <h1 className="text-2xl font-bold mb-2">Set Up Your Store</h1>
                <p className="text-gray-600 mb-6 text-sm">
                    One-time setup to start selling on FlexFit
                </p>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        value={form.storeName}
                        onChange={(e) => setForm({ ...form, storeName: e.target.value })}
                        className="input-field"
                        placeholder="Store Name"
                        required
                    />
                    <input
                        value={form.businessRegNo}
                        onChange={(e) => setForm({ ...form, businessRegNo: e.target.value })}
                        className="input-field"
                        placeholder="Business Registration No."
                        required
                    />
                    <textarea
                        value={form.description}
                        onChange={(e) => setForm({ ...form, description: e.target.value })}
                        className="input-field"
                        rows="3"
                        placeholder="Short description"
                    />
                    <button type="submit" disabled={loading} className="btn-primary w-full">
                        {loading ? 'Creating...' : 'Create Store'}
                    </button>
                </form>
            </div>
        </div>
    );
}

// ═══════════════════════════════════════════════════════════════
// ProductFormModal — create / edit
// ═══════════════════════════════════════════════════════════════
function ProductFormModal({ mode, product, vendorId, onClose, onSaved }) {
    const isEdit = mode === 'edit';

    const [form, setForm] = useState({
        name: product?.name || '',
        description: product?.description || '',
        category: product?.category || 'Tops',
        price: product?.price || '',
    });

    const [sizes, setSizes] = useState(
        product?.sizes?.length
            ? product.sizes.map((s) => ({ size: s.size, stock: s.stock }))
            : SIZES.map((s) => ({ size: s, stock: 0 }))
    );

    // NEW: color state
    const [colors, setColors] = useState(product?.colors || []);

    // Images state (unchanged from your current file)
    const [existingImages, setExistingImages] = useState(product?.images || []);
    const [newFiles, setNewFiles] = useState([]);
    const [newPreviews, setNewPreviews] = useState([]);

    const [uploading, setUploading] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleFileChange = (e) => {
        const picked = Array.from(e.target.files || []);
        if (!picked.length) return;

        const tooBig = picked.find((f) => f.size > 5 * 1024 * 1024);
        if (tooBig) return toast.error(`"${tooBig.name}" exceeds 5 MB`);

        const room = 6 - existingImages.length - newFiles.length;
        const accepted = picked.slice(0, Math.max(0, room));

        if (accepted.length < picked.length) {
            toast(`Only ${room} more image${room === 1 ? '' : 's'} allowed (max 6)`, {
                icon: 'ℹ️',
            });
        }

        setNewFiles((prev) => [...prev, ...accepted]);
        setNewPreviews((prev) => [...prev, ...accepted.map((f) => URL.createObjectURL(f))]);
    };

    const removeExisting = (idx) =>
        setExistingImages((prev) => prev.filter((_, i) => i !== idx));

    const removeNew = (idx) => {
        URL.revokeObjectURL(newPreviews[idx]);
        setNewFiles((prev) => prev.filter((_, i) => i !== idx));
        setNewPreviews((prev) => prev.filter((_, i) => i !== idx));
    };

    const moveToFront = (type, idx) => {
        if (type === 'existing') {
            const copy = [...existingImages];
            const [moved] = copy.splice(idx, 1);
            setExistingImages([moved, ...copy]);
        } else {
            const filesCopy = [...newFiles];
            const prevCopy = [...newPreviews];
            const [movedFile] = filesCopy.splice(idx, 1);
            const [movedPrev] = prevCopy.splice(idx, 1);
            setNewFiles([movedFile, ...filesCopy]);
            setNewPreviews([movedPrev, ...prevCopy]);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // NEW: validate colors
        if (colors.length === 0) {
            return toast.error('Please select at least one available color');
        }

        setLoading(true);
        try {
            let uploadedUrls = [];
            if (newFiles.length > 0) {
                setUploading(true);
                uploadedUrls = await uploadImages(newFiles);
                setUploading(false);
            }

            const allImages = [...existingImages, ...uploadedUrls];

            if (allImages.length === 0) {
                toast.error('Please add at least one image');
                setLoading(false);
                setUploading(false);
                return;
            }

            const payload = {
                name: form.name,
                description: form.description,
                category: form.category,
                price: Number(form.price),
                images: allImages,
                sizes,
                colors,          // ← now vendor-controlled
            };

            if (isEdit) {
                await api.put(`/products/${product._id}`, payload);
                toast.success('Product updated');
            } else {
                await api.post('/products', { ...payload, vendor: vendorId });
                toast.success('Product created');
            }
            onSaved();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed');
        } finally {
            setLoading(false);
            setUploading(false);
        }
    };

    const totalImages = existingImages.length + newFiles.length;

    return (
        <div
            className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex justify-between mb-4">
                    <h2 className="text-xl font-bold">
                        {isEdit ? 'Edit Product' : 'Add New Product'}
                    </h2>
                    <button onClick={onClose}>
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Name */}
                    <div>
                        <label className="text-sm font-medium mb-1.5 block">Product Name</label>
                        <input
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            className="input-field"
                            required
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label className="text-sm font-medium mb-1.5 block">Description</label>
                        <textarea
                            value={form.description}
                            onChange={(e) => setForm({ ...form, description: e.target.value })}
                            className="input-field"
                            rows="2"
                            required
                        />
                    </div>

                    {/* Category + Price */}
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="text-sm font-medium mb-1.5 block">Category</label>
                            <select
                                value={form.category}
                                onChange={(e) => setForm({ ...form, category: e.target.value })}
                                className="input-field"
                            >
                                {CATEGORIES.map((c) => (
                                    <option key={c}>{c}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="text-sm font-medium mb-1.5 block">Price (LKR)</label>
                            <input
                                type="number"
                                value={form.price}
                                onChange={(e) => setForm({ ...form, price: e.target.value })}
                                className="input-field"
                                required
                            />
                        </div>
                    </div>

                    {/* ── NEW: Colors ───────────────────────────── */}
                    <div className="bg-white rounded-xl border border-gray-200 p-4">
                        <ColorPicker colors={colors} onChange={setColors} max={8} />
                    </div>

                    {/* Images (unchanged) */}
                    <div>
                        <div className="flex items-center justify-between mb-1.5">
                            <label className="text-sm font-medium">
                                Product Images{' '}
                                <span className="text-gray-400">({totalImages}/6)</span>
                            </label>
                            <span className="text-[11px] text-gray-500">
                                First image is the cover
                            </span>
                        </div>

                        {totalImages > 0 && (
                            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 mb-3">
                                {existingImages.map((url, idx) => (
                                    <div
                                        key={`ex-${idx}`}
                                        className="relative aspect-square rounded-lg overflow-hidden border border-gray-200 bg-gray-50 group"
                                    >
                                        <img
                                            src={url}
                                            alt={`Existing ${idx + 1}`}
                                            className="w-full h-full object-cover"
                                        />
                                        {idx === 0 && (
                                            <span className="absolute top-1 left-1 text-[9px] font-bold bg-brand-600 text-white px-1.5 py-0.5 rounded-full">
                                                COVER
                                            </span>
                                        )}
                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-1.5">
                                            {idx !== 0 && (
                                                <button
                                                    type="button"
                                                    onClick={() => moveToFront('existing', idx)}
                                                    className="text-[10px] bg-white text-gray-800 px-2 py-1 rounded font-semibold hover:bg-gray-100"
                                                >
                                                    Set Cover
                                                </button>
                                            )}
                                            <button
                                                type="button"
                                                onClick={() => removeExisting(idx)}
                                                className="w-7 h-7 rounded-full bg-red-500 hover:bg-red-600 text-white flex items-center justify-center"
                                            >
                                                <Trash2 size={12} />
                                            </button>
                                        </div>
                                    </div>
                                ))}

                                {newPreviews.map((url, idx) => (
                                    <div
                                        key={`new-${idx}`}
                                        className="relative aspect-square rounded-lg overflow-hidden border-2 border-dashed border-brand-300 bg-brand-50/40 group"
                                    >
                                        <img
                                            src={url}
                                            alt={`New ${idx + 1}`}
                                            className="w-full h-full object-cover"
                                        />
                                        <span className="absolute top-1 right-1 text-[9px] font-bold bg-amber-500 text-white px-1.5 py-0.5 rounded-full">
                                            NEW
                                        </span>
                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-1.5">
                                            {!(existingImages.length === 0 && idx === 0) && (
                                                <button
                                                    type="button"
                                                    onClick={() => moveToFront('new', idx)}
                                                    className="text-[10px] bg-white text-gray-800 px-2 py-1 rounded font-semibold hover:bg-gray-100"
                                                >
                                                    Set Cover
                                                </button>
                                            )}
                                            <button
                                                type="button"
                                                onClick={() => removeNew(idx)}
                                                className="w-7 h-7 rounded-full bg-red-500 hover:bg-red-600 text-white flex items-center justify-center"
                                            >
                                                <Trash2 size={12} />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {totalImages < 6 && (
                            <label className="cursor-pointer">
                                <input
                                    type="file"
                                    accept="image/*"
                                    multiple
                                    onChange={handleFileChange}
                                    className="hidden"
                                />
                                <div className="border-2 border-dashed border-gray-300 hover:border-brand-500 hover:bg-brand-50/30 rounded-lg p-4 flex items-center justify-center gap-2 text-gray-600 transition">
                                    <Upload size={18} />
                                    <span className="text-sm font-medium">
                                        {totalImages === 0
                                            ? 'Click to upload images'
                                            : 'Add more images'}
                                    </span>
                                </div>
                            </label>
                        )}
                        <p className="text-xs text-gray-500 mt-1">
                            JPG, PNG, WEBP or GIF • Max 5 MB each • Up to 6 images
                        </p>
                    </div>

                    {/* Sizes */}
                    <div>
                        <label className="text-sm font-medium mb-2 block">Stock by Size</label>
                        <div className="grid grid-cols-3 gap-2">
                            {sizes.map((s, i) => (
                                <div key={s.size}>
                                    <label className="text-xs text-gray-500 font-medium">
                                        {s.size}
                                    </label>
                                    <input
                                        type="number"
                                        min="0"
                                        value={s.stock}
                                        onChange={(e) => {
                                            const next = [...sizes];
                                            next[i].stock = Number(e.target.value);
                                            setSizes(next);
                                        }}
                                        className="input-field"
                                    />
                                </div>
                            ))}
                        </div>
                        <p className="text-xs text-gray-500 mt-2">
                            💡 Alert emails fire automatically when a variant drops below 5.
                        </p>
                    </div>

                    <button
                        type="submit"
                        disabled={loading || uploading}
                        className="btn-primary w-full flex justify-center items-center gap-2"
                    >
                        {loading || uploading ? (
                            <Loader2 className="animate-spin" size={18} />
                        ) : (
                            <Save size={18} />
                        )}
                        {uploading
                            ? 'Uploading images...'
                            : loading
                                ? 'Saving...'
                                : isEdit
                                    ? 'Update Product'
                                    : 'Create Product'}
                    </button>
                </form>
            </div>
        </div>
    );
}