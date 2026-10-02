import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, Download, RefreshCw, XCircle } from 'lucide-react';
import api from '../services/api';
import Loader from '../components/Loader';
import CancelOrderModal from '../components/CancelOrderModal';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

const STATUS_COLORS = {
    Pending: 'bg-gray-100 text-gray-700',
    Processing: 'bg-yellow-100 text-yellow-700',
    Shipped: 'bg-blue-100 text-blue-700',
    Delivered: 'bg-green-100 text-green-700',
    Cancelled: 'bg-red-100 text-red-700',
};

export default function MyOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [downloading, setDownloading] = useState(null);
    const [cancelling, setCancelling] = useState(null);   // order being cancelled

    const { refreshCart } = useCart();

    const loadOrders = async () => {
        setLoading(true);
        try {
            const { data } = await api.get('/orders');
            setOrders(data.orders || []);
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to load orders');
            setOrders([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { loadOrders(); }, []);

    const downloadInvoice = async (orderId, orderNumber) => {
        setDownloading(orderId);
        try {
            const res = await api.get(`/invoices/${orderId}`, { responseType: 'blob' });
            const url = window.URL.createObjectURL(new Blob([res.data], { type: 'application/pdf' }));
            const link = document.createElement('a');
            link.href = url;
            link.download = `Invoice_${orderNumber}.pdf`;
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);
        } catch (err) {
            toast.error('Could not download invoice');
        } finally {
            setDownloading(null);
        }
    };

    // Only Pending + unpaid orders can be cancelled
    const canCancel = (order) => !order.isPaid && order.status === 'Pending';

    const handleCancelled = () => {
        loadOrders();
        refreshCart();   // cart badge updates because backend restored items
    };

    if (loading) return <Loader />;

    return (
        <div className="max-w-5xl mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold">My Orders</h1>
                    <p className="text-gray-600 mt-1">
                        {orders.length} order{orders.length !== 1 ? 's' : ''} placed
                    </p>
                </div>
                <button
                    onClick={loadOrders}
                    className="btn-secondary flex items-center gap-2 text-sm"
                    title="Refresh"
                >
                    <RefreshCw size={16} /> Refresh
                </button>
            </div>

            {orders.length === 0 ? (
                <div className="card p-12 text-center">
                    <Package size={60} className="text-gray-300 mx-auto" />
                    <p className="text-gray-500 mt-4">No orders yet</p>
                    <Link to="/products" className="btn-primary mt-6 inline-block">
                        Start Shopping
                    </Link>
                </div>
            ) : (
                <div className="space-y-4">
                    {orders.map((order) => (
                        <div key={order._id} className="card p-5">
                            {/* Header row */}
                            <div className="flex flex-wrap justify-between items-start gap-3 pb-4 border-b">
                                <div>
                                    <p className="text-xs text-gray-500 uppercase">Order</p>
                                    <p className="font-bold">{order.orderNumber}</p>
                                    <p className="text-xs text-gray-500 mt-1">
                                        Placed {new Date(order.createdAt).toLocaleString()}
                                    </p>
                                </div>
                                <div className="text-right">
                                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${STATUS_COLORS[order.status] || 'bg-gray-100'}`}>
                                        {order.status}
                                    </span>
                                    <p className="text-lg font-bold mt-2">
                                        LKR {order.totalPrice.toLocaleString()}
                                    </p>
                                    <p className={`text-xs mt-0.5 ${order.isPaid ? 'text-green-600' : 'text-amber-600'}`}>
                                        {order.isPaid ? '● Paid' : '● Payment pending'}
                                    </p>
                                </div>
                            </div>

                            {/* Items preview */}
                            <div className="py-4 flex gap-3 overflow-x-auto">
                                {order.items.map((item) => (
                                    <div key={item._id} className="flex-shrink-0 w-16">
                                        <img
                                            src={item.image || 'https://via.placeholder.com/64x80?text=Item'}
                                            alt={item.name}
                                            className="w-16 h-20 object-cover rounded bg-gray-100"
                                        />
                                        <p className="text-[10px] text-gray-500 mt-1 truncate">{item.name}</p>
                                    </div>
                                ))}
                            </div>

                            {/* Footer row */}
                            <div className="flex flex-wrap justify-between items-center gap-3 pt-3 border-t">
                                <p className="text-sm text-gray-600">
                                    {order.items.length} item{order.items.length > 1 ? 's' : ''} •
                                    {' '}Shipping to {order.shippingAddress.city}
                                </p>
                                <div className="flex gap-3 items-center">
                                    <button
                                        onClick={() => downloadInvoice(order._id, order.orderNumber)}
                                        disabled={downloading === order._id}
                                        className="text-brand-600 hover:text-brand-700 text-sm font-medium flex items-center gap-1 disabled:opacity-50"
                                    >
                                        <Download size={16} />
                                        {downloading === order._id ? 'Downloading...' : 'Invoice'}
                                    </button>

                                    <Link
                                        to={`/order-success/${order._id}`}
                                        className="text-gray-600 hover:text-gray-800 text-sm font-medium"
                                    >
                                        View details
                                    </Link>

                                    {canCancel(order) && (
                                        <button
                                            onClick={() => setCancelling(order)}
                                            className="text-red-600 hover:text-red-700 text-sm font-semibold flex items-center gap-1 border border-red-200 hover:border-red-300 rounded-lg px-2.5 py-1 transition"
                                        >
                                            <XCircle size={15} /> Cancel Order
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Cancel modal */}
            {cancelling && (
                <CancelOrderModal
                    order={cancelling}
                    onClose={() => setCancelling(null)}
                    onCancelled={handleCancelled}
                />
            )}
        </div>
    );
}