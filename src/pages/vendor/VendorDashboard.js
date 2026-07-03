import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import Layout from '../../components/common/Layout';
import { StatCard, Card, Spinner, PageHeader, statusBadge, Table, Tr, Td, Badge } from '../../components/common/UI';
import { Package, ShoppingCart, TrendingUp, DollarSign } from 'lucide-react';
import toast from 'react-hot-toast';

export default function VendorDashboard() {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/products/vendor/my-products?limit=5'),
      api.get('/orders/vendor-orders?limit=5'),
    ]).then(([p, o]) => {
      setProducts(p.data.data || []);
      setOrders(o.data.data || []);
    }).catch(() => toast.error('Failed to load data'))
      .finally(() => setLoading(false));
  }, []);

  if (user?.vendorStatus !== 'approved') {
    return (
      <Layout>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
          <div style={{ textAlign: 'center', maxWidth: 400 }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>⏳</div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Account Pending Approval</h2>
            <p style={{ color: 'var(--gray-500)', lineHeight: 1.7 }}>Your vendor account is <b>{user?.vendorStatus}</b>. An admin will review your application soon.</p>
          </div>
        </div>
      </Layout>
    );
  }

  if (loading) return <Layout><Spinner /></Layout>;

  const totalStock = products.reduce((s, p) => s + p.stock, 0);
  const activeProducts = products.filter(p => p.status === 'active').length;

  return (
    <Layout>
      <PageHeader title={`Welcome, ${user?.name}!`} subtitle={user?.businessName} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16, marginBottom: 28 }}>
        <StatCard label="My Products" value={products.length} icon={Package} color="var(--primary)" sub={`${activeProducts} active`} />
        <StatCard label="Recent Orders" value={orders.length} icon={ShoppingCart} color="#7c3aed" />
        <StatCard label="Total Stock" value={totalStock} icon={TrendingUp} color="var(--success)" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Recent Products */}
        <Card>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16, color: 'var(--gray-800)' }}>Recent Products</h3>
          {products.length === 0 ? (
            <p style={{ color: 'var(--gray-400)', fontSize: 14, textAlign: 'center', padding: 20 }}>No products yet</p>
          ) : products.slice(0, 5).map(p => (
            <div key={p._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--gray-100)' }}>
              <div style={{ overflow: 'hidden' }}>
                <div style={{ fontSize: 13, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 180 }}>{p.productName}</div>
                <div style={{ fontSize: 12, color: 'var(--gray-400)' }}>Stock: {p.stock}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                <span style={{ fontSize: 13, fontWeight: 700 }}>₹{p.discountPrice || p.price}</span>
                {statusBadge(p.status)}
              </div>
            </div>
          ))}
        </Card>

        {/* Recent Orders */}
        <Card>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16, color: 'var(--gray-800)' }}>Recent Orders</h3>
          {orders.length === 0 ? (
            <p style={{ color: 'var(--gray-400)', fontSize: 14, textAlign: 'center', padding: 20 }}>No orders yet</p>
          ) : orders.slice(0, 5).map(o => (
            <div key={o._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--gray-100)' }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--primary)', fontFamily: 'monospace' }}>{o.orderNumber}</div>
                <div style={{ fontSize: 12, color: 'var(--gray-400)' }}>{o.items?.length} items • ₹{o.totalAmount}</div>
              </div>
              {statusBadge(o.orderStatus)}
            </div>
          ))}
        </Card>
      </div>
    </Layout>
  );
}
