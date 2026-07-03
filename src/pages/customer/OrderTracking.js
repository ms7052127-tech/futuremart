import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import Layout from '../../components/common/Layout';
import { Card, PageHeader, Button, Input, statusBadge } from '../../components/common/UI';
import { Search, Package, CheckCircle, Truck, MapPin, Clock, XCircle, ShoppingBag } from 'lucide-react';
import toast from 'react-hot-toast';

const STEPS = [
  { key: 'placed', label: 'Order Placed', icon: ShoppingBag, desc: 'Your order has been placed successfully' },
  { key: 'confirmed', label: 'Confirmed', icon: CheckCircle, desc: 'Vendor has confirmed your order' },
  { key: 'packed', label: 'Packed', icon: Package, desc: 'Your order is packed and ready' },
  { key: 'shipped', label: 'Shipped', icon: Truck, desc: 'Your order is on the way' },
  { key: 'delivered', label: 'Delivered', icon: MapPin, desc: 'Order delivered successfully' },
];

export default function OrderTracking() {
  const navigate = useNavigate();
  const [orderNumber, setOrderNumber] = useState('');
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);

  const search = async () => {
    if (!orderNumber.trim()) { toast.error('Please enter order number'); return; }
    setLoading(true);
    try {
      const r = await api.get(`/orders/my-orders?limit=100`);
      const found = r.data.data?.find(o =>
        o.orderNumber.toLowerCase() === orderNumber.trim().toLowerCase()
      );
      if (!found) {
        toast.error('Order not found!');
        setOrder(null);
      } else {
        setOrder(found);
      }
    } catch {
      toast.error('Failed to search order');
    } finally {
      setLoading(false);
    }
  };

  const currentStepIndex = order
    ? order.orderStatus === 'cancelled'
      ? -1
      : STEPS.findIndex(s => s.key === order.orderStatus)
    : -1;

  const stepColor = (i) => {
    if (order?.orderStatus === 'cancelled') return 'var(--gray-300)';
    if (i < currentStepIndex) return 'var(--success)';
    if (i === currentStepIndex) return 'var(--primary)';
    return 'var(--gray-200)';
  };

  const stepTextColor = (i) => {
    if (order?.orderStatus === 'cancelled') return 'var(--gray-400)';
    if (i <= currentStepIndex) return 'var(--gray-800)';
    return 'var(--gray-400)';
  };

  return (
    <Layout>
      <PageHeader title="Track Your Order" subtitle="Enter your order number to see live status" />

      {/* Search box */}
      <Card style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end' }}>
          <Input
            label="Order Number"
            placeholder="e.g. FM-XXXXXXX-XXXX"
            value={orderNumber}
            onChange={e => setOrderNumber(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && search()}
            containerStyle={{ flex: 1 }}
          />
          <Button loading={loading} onClick={search} style={{ padding: '9px 24px' }}>
            <Search size={15} /> Track
          </Button>
        </div>
        <p style={{ fontSize: 12, color: 'var(--gray-400)', marginTop: 8 }}>
          💡 Find your order number in My Orders page or notification
        </p>
      </Card>

      {/* Order found */}
      {order && (
        <div style={{ animation: 'fadeIn 0.3s ease' }}>

          {/* Order Info Card */}
          <Card style={{ marginBottom: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
              <div>
                <div style={{ fontSize: 12, color: 'var(--gray-400)', fontWeight: 600, textTransform: 'uppercase', marginBottom: 4 }}>Order Number</div>
                <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--primary)', fontFamily: 'monospace' }}>{order.orderNumber}</div>
                <div style={{ fontSize: 13, color: 'var(--gray-500)', marginTop: 4 }}>
                  Placed on {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ marginBottom: 6 }}>{statusBadge(order.orderStatus)}</div>
                <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--gray-900)' }}>₹{order.totalAmount?.toLocaleString()}</div>
                <div style={{ marginTop: 4 }}>{statusBadge(order.paymentStatus)}</div>
              </div>
            </div>
          </Card>

          {/* Cancelled state */}
          {order.orderStatus === 'cancelled' ? (
            <Card style={{ marginBottom: 20, background: 'var(--danger-light)', border: '1px solid #fca5a5' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <XCircle size={40} style={{ color: 'var(--danger)', flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--danger)' }}>Order Cancelled</div>
                  <div style={{ fontSize: 13, color: '#991b1b', marginTop: 4 }}>
                    {order.cancelReason || 'This order has been cancelled.'}
                  </div>
                </div>
              </div>
            </Card>
          ) : (
            /* Progress Tracker */
            <Card style={{ marginBottom: 20 }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--gray-800)', marginBottom: 28 }}>Order Progress</h3>

              <div style={{ position: 'relative' }}>
                {/* Progress line background */}
                <div style={{
                  position: 'absolute', top: 20, left: 20, right: 20, height: 3,
                  background: 'var(--gray-200)', borderRadius: 4, zIndex: 0,
                }} />
                {/* Progress line fill */}
                <div style={{
                  position: 'absolute', top: 20, left: 20, height: 3,
                  background: 'var(--success)', borderRadius: 4, zIndex: 1,
                  width: currentStepIndex >= 0
                    ? `${(currentStepIndex / (STEPS.length - 1)) * (100 - (40 / (STEPS.length - 1)))}%`
                    : '0%',
                  transition: 'width 0.5s ease',
                }} />

                {/* Steps */}
                <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative', zIndex: 2 }}>
                  {STEPS.map((step, i) => {
                    const Icon = step.icon;
                    const isActive = i === currentStepIndex;
                    const isDone = i < currentStepIndex;
                    const color = stepColor(i);

                    return (
                      <div key={step.key} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
                        {/* Circle */}
                        <div style={{
                          width: 42, height: 42, borderRadius: '50%',
                          background: isDone ? 'var(--success)' : isActive ? 'var(--primary)' : 'white',
                          border: `3px solid ${color}`,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          marginBottom: 10, transition: 'all 0.3s ease',
                          boxShadow: isActive ? '0 0 0 4px rgba(26,86,219,0.15)' : 'none',
                        }}>
                          <Icon size={18} style={{ color: (isDone || isActive) ? 'white' : 'var(--gray-300)' }} />
                        </div>

                        {/* Label */}
                        <div style={{ fontSize: 12, fontWeight: isActive ? 700 : 600, color: stepTextColor(i), textAlign: 'center', marginBottom: 3 }}>
                          {step.label}
                        </div>

                        {/* Active description */}
                        {isActive && (
                          <div style={{ fontSize: 11, color: 'var(--primary)', textAlign: 'center', maxWidth: 80, lineHeight: 1.4 }}>
                            {step.desc}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </Card>
          )}

          {/* Items */}
          <Card style={{ marginBottom: 20 }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--gray-800)', marginBottom: 16 }}>Order Items</h3>
            {order.items?.map((item, i) => (
              <div key={i} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '12px 0', borderBottom: i < order.items.length - 1 ? '1px solid var(--gray-100)' : 'none',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 8, flexShrink: 0,
                    background: `hsl(${item.productName?.charCodeAt(0) * 7 % 360}, 60%, 88%)`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Package size={18} style={{ color: `hsl(${item.productName?.charCodeAt(0) * 7 % 360}, 60%, 40%)` }} />
                  </div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>{item.productName}</div>
                    <div style={{ fontSize: 12, color: 'var(--gray-400)' }}>Qty: {item.quantity} × ₹{item.priceAtPurchase}</div>
                  </div>
                </div>
                <span style={{ fontWeight: 700, fontSize: 14 }}>₹{(item.quantity * item.priceAtPurchase).toLocaleString()}</span>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 14, borderTop: '2px solid var(--gray-200)', fontWeight: 800, fontSize: 16, marginTop: 4 }}>
              <span>Total</span>
              <span style={{ color: 'var(--primary)' }}>₹{order.totalAmount?.toLocaleString()}</span>
            </div>
          </Card>

          {/* Delivery Address */}
          <Card>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--gray-800)', marginBottom: 12 }}>Delivery Address</h3>
            <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <MapPin size={18} style={{ color: 'var(--primary)', marginTop: 2, flexShrink: 0 }} />
              <div style={{ fontSize: 14, color: 'var(--gray-700)', lineHeight: 1.8 }}>
                {order.address?.street}<br />
                {order.address?.city}, {order.address?.state}<br />
                Pincode: {order.address?.pincode}
              </div>
            </div>
          </Card>

          {/* Back button */}
          <div style={{ marginTop: 20, textAlign: 'center' }}>
            <Button variant="ghost" onClick={() => navigate('/customer/orders')}>
              ← Back to My Orders
            </Button>
          </div>
        </div>
      )}
    </Layout>
  );
}
