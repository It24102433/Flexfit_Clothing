import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle, Download, Package, Loader2 } from 'lucide-react';
import api from '../services/api';
import Loader from '../components/Loader';

export default function OrderSuccess() {
    const { id } = useParams();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [downloading, setDownloading] = useState(false);

    useEffect(() => {
        (async () => {
            try {
                const { data } = await api.get(`/orders/${id}`);
                setOrder(data.order);
            } catch { /* silent */ }
            finally { setLoading(false); }
        })();
    }, [id]);

    const downloadInvoice = async () => {
        setDownloading(true);
        try {
            const res = await api.get(`/invoices/${id}`, { responseType: 'blob' });
            const url = window.URL.createObjectURL(new Blob([res.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `Invoice_${order.orderNumber}.pdf`);
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch {
            alert('Could not download invoice');
        } finally {
            setDownloading(false);
        }
    };

    if (loading) return <Loader />;
    if (!order) return <div className="p-8 text-center">Order not found</div>;

    return (
        <div className="max-w-3xl mx-auto px-4 py-12">
            <div className="text-center mb-8">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle size={50} className="text-green-600" />
                </div>
                <h1 className="text-3xl font-bold mt-4">Order Placed!</h1>
                <p className="text-gray-600 mt-2">Thank you for shopping with FlexFit</p>
            </div>

            <div className="card p-6 mb-6">
                <div className="flex justify-between items-center pb-4 border-b">
                    <div>
                        <p className="text-xs text-gray-500 uppercase">Order Number</p>
                        <p className="font-bold">{order.orderNumber}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        order.isPaid ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
            {order.isPaid ? '● Paid' : '● Pending'}
          </span>
                </div>

                <div className="py-4 space-y-3">
                    {order.items.map((item) => (
                        <div key={item._id} className="flex gap-3">
                            <img src={item.image} alt={item.name} className="w-14 h-16 object-cover rounded bg-gray-100" />
                            <div className="flex-1">
                                <p className="font-medium text-sm">{item.name}</p>
                                <p className="text-xs text-gray-500">{item.size} • Qty {item.quantity}</p>
                            </div>
                            <p className="font-medium text-sm">LKR {(item.price * item.quantity).toLocaleString()}</p>
                        </div>
                    ))}
                </div>

                <div className="border-t pt-4 space-y-2 text-sm">
                    <div className="flex justify-between"><span>Subtotal</span><span>LKR {order.itemsPrice.toLocaleString()}</span></div>
                    <div className="flex justify-between"><span>Shipping</span><span>LKR {order.shippingPrice.toLocaleString()}</span></div>
                    <div className="flex justify-between"><span>Tax</span><span>LKR {order.taxPrice.toLocaleString()}</span></div>
                    <div className="flex justify-between font-bold text-base pt-2 border-t">
                        <span>Total Paid</span>
                        <span className="text-brand-600">LKR {order.totalPrice.toLocaleString()}</span>
                    </div>
                </div>

                {order.isPaid && order.paymentResult?.id && (
                    <div className="mt-4 pt-4 border-t text-xs text-gray-500">
                        <p>✓ Paid via PayHere</p>
                        <p className="font-mono">Transaction: {order.paymentResult.id}</p>
                    </div>
                )}

                {order.paymentMethod === 'cod' && (
                    <div className="mt-4 pt-4 border-t text-sm text-yellow-700 font-medium">
                        <p>🚚 Cash on Delivery selected.</p>
                        <p className="text-xs text-gray-500 font-normal mt-1">Please keep the exact amount ready at the time of delivery.</p>
                    </div>
                )}
            </div>

            <div className="flex gap-3">
                <button
                    onClick={downloadInvoice}
                    disabled={downloading}
                    className="btn-primary flex-1 flex items-center justify-center gap-2"
                >
                    {downloading ? <Loader2 className="animate-spin" size={18} /> : <Download size={18} />}
                    {downloading ? 'Downloading...' : 'Download Invoice'}
                </button>
                <Link to="/orders" className="btn-secondary flex-1 flex items-center justify-center gap-2">
                    <Package size={18} /> My Orders
                </Link>
            </div>
        </div>
    );
}