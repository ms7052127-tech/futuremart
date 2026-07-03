import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import Layout from '../../components/common/Layout';
import { Card, PageHeader, Spinner, EmptyState, Modal, Button, statusBadge } from '../../components/common/UI';
import { ClipboardList, Package } from 'lucide-react';
import toast from 'react-hot-toast';

export default function CustomerOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [cancelling, setCancelling] = useState(false);
  const [filterStatus, setFilterStatus] = useState('');

  const load = () => {
    setLoading(true);
    const q = filterStatus ? `?orderStatus=${filterStatus}` : '?limit=100';
    api.get(`/orders/my-orders${q}`)
      .then(r => setOrders(r.data.data || []))
      .catch(() => toast.error('Failed to load orders'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [filterStatus]);

  const cancelOrder = async (orderId) => {
    if (!window.confirm('Cancel this order?')) return;
    setCancelling(true);
    try {
      await api.patch(`/orders/${orderId}/status`, { orderStatus: 'cancelled', cancelReason: 'Cancelled by customer' });
      toast.success('Order cancelled');
      setSelected(null);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Cannot cancel this order');
    } finally {
      setCancelling(false);
    }
  };

  const statusOrder = ['', 'placed', 'confirmed', 'packed', 'shipped', 'delivered', 'cancelled'];
  const statusSteps = ['placed', 'confirmed', 'packed', 'shipped', 'delivered'];

  const getStepIndex = (status) => statusSteps.indexOf(status);

  return (
    <Layout>
      <PageHeader title="My Orders" subtitle="Track all your orders" />

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
        {statusOrder.map(s => (
          <button key={s || 'all'} onClick={() => setFilterStatus(s)} style={{
            padding: '6px 14px', borderRadius: 20, border: 'none', fontSize: 12, fontWeight: 600,
            cursor: 'pointer', fontFamily: 'var(--font-main)', textTransform: 'capitalize',
            transition: 'var(--transition)',
            background: filterStatus === s ? 'var(--success)' : 'var(--gray-100)',
            color: filterStatus === s ? 'white' : 'var(--gray-600)',
          }}>{s || 'All'}</button>
        ))}
      </div>

      {loading ? <Spinner /> : orders.length === 0 ? (
        <Card><EmptyState icon={ClipboardList} title="No orders yet" subtitle="Your order history will appear here" /></Card>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {orders.map(o => (
            <Card key={o._id} style={{ cursor: 'pointer', transition: 'var(--transition)' }}
              onClick={() => setSelected(o)}
              onMouseEnter={e => e.currentTarget.style.boxShadow = 'var(--shadow-md)'}
              onMouseLeave={e => e.currentTarget.style.boxShadow = 'var(--shadow)'}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                    <span style={{ fontWeight: 800, fontSize: 15, color: 'var(--primary)', fontFamily: 'monospace' }}>{o.orderNumber}</span>
                    {statusBadge(o.orderStatus)}
                    {statusBadge(o.paymentStatus)}
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--gray-500)', marginBottom: 4 }}>
                    {o.items?.length} item{o.items?.length !== 1 ? 's' : ''} • {new Date(o.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--gray-500)' }}>
                    {o.items?.slice(0, 2).map(i => i.productName).join(', ')}{o.items?.length > 2 ? ` +${o.items.length - 2} more` : ''}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--gray-900)' }}>₹{o.totalAmount?.toLocaleString()}</div>
                  <div style={{ fontSize: 12, color: 'var(--gray-400)', marginTop: 2 }}>{o.address?.city}, {o.address?.state}</div>
                </div>
              </div>

              {/* Progress bar for non-cancelled orders */}
              {o.orderStatus !== 'cancelled' && (
                <div style={{ marginTop: 16 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
                    {statusSteps.map((step, i) => {
                      const cur = getStepIndex(o.orderStatus);
                      const done = i <= cur;
                      const active = i === cur;
                      return (
                        <React.Fragment key={step}>
                          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 1 }}>
                            <div style={{
                              width: active ? 14 : 10, height: active ? 14 : 10, borderRadius: '50%',
                              background: done ? 'var(--success)' : 'var(--gray-200)',
                              border: active ? '3px solid var(--success)' : 'none',
                              transition: 'var(--transition)',
                            }} />
                            <span style={{ fontSize: 10, color: done ? 'var(--success)' : 'var(--gray-400)', fontWeight: done ? 700 : 400, marginTop: 4, textTransform: 'capitalize', whiteSpace: 'nowrap' }}>{step}</span>
                          </div>
                          {i < statusSteps.length - 1 && (
                            <div style={{ flex: 1, height: 2, background: i < cur ? 'var(--success)' : 'var(--gray-200)', transition: 'var(--transition)', marginBottom: 16 }} />
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}

      {/* Order detail modal */}
      <Modal open={!!selected} onClose={() => setSelected(null)} title={`Order Details`} width={560}>
        {selected && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px', background: 'var(--gray-50)', borderRadius: 8 }}>
              <span style={{ fontWeight: 700, fontSize: 15, fontFamily: 'monospace', color: 'var(--primary)' }}>{selected.orderNumber}</span>
              {statusBadge(selected.orderStatus)}
              {statusBadge(selected.paymentStatus)}
            </div>

            {/* Items */}
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--gray-500)', marginBottom: 10, textTransform: 'uppercase' }}>Items Ordered</div>
              {selected.items?.map((item, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--gray-100)' }}>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <div style={{ width: 36, height: 36, borderRadius: 8, background: `hsl(${item.productName?.charCodeAt(0) * 7 % 360}, 60%, 85%)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Package size={16} style={{ color: `hsl(${item.productName?.charCodeAt(0) * 7 % 360}, 60%, 40%)` }} />
                    </div>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 600 }}>{item.productName}</div>
                      <div style={{ fontSize: 12, color: 'var(--gray-400)' }}>Qty: {item.quantity} × ₹{item.priceAtPurchase}</div>
                    </div>
                  </div>
                  <span style={{ fontWeight: 700, alignSelf: 'center' }}>₹{(item.quantity * item.priceAtPurchase).toLocaleString()}</span>
                </div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 12, fontWeight: 800, fontSize: 16 }}>
                <span>Total</span>
                <span style={{ color: 'var(--primary)' }}>₹{selected.totalAmount?.toLocaleString()}</span>
              </div>
            </div>

            {/* Address */}
            <div style={{ background: 'var(--gray-50)', borderRadius: 8, padding: '12px 14px', fontSize: 13 }}>
              <div style={{ fontWeight: 700, color: 'var(--gray-500)', marginBottom: 6, fontSize: 11, textTransform: 'uppercase' }}>Delivery Address</div>
              <div style={{ color: 'var(--gray-700)', lineHeight: 1.7 }}>{selected.address?.street}, {selected.address?.city}, {selected.address?.state} - {selected.address?.pincode}</div>
            </div>

            {/* Cancel button — only if placed */}
            {selected.orderStatus === 'placed' && (
              <Button variant="danger" loading={cancelling} onClick={() => cancelOrder(selected._id)} style={{ width: '100%', justifyContent: 'center' }}>
                Cancel Order
              </Button>
            )}
          </div>
        )}
      </Modal>
    </Layout>
  );
}
