import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import Layout from '../../components/common/Layout';
import { Card, PageHeader, Spinner, EmptyState, Table, Tr, Td, Modal, statusBadge, Button } from '../../components/common/UI';
import { ShoppingCart } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [filterStatus, setFilterStatus] = useState('');

  const load = () => {
    setLoading(true);
    const q = filterStatus ? `?orderStatus=${filterStatus}` : '?limit=50';
    api.get(`/orders/all${q}`)
      .then(r => setOrders(r.data.data))
      .catch(() => toast.error('Failed to load orders'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [filterStatus]);

  const statuses = ['', 'placed', 'confirmed', 'packed', 'shipped', 'delivered', 'cancelled'];

  return (
    <Layout>
      <PageHeader title="All Orders" subtitle="Monitor all platform orders" />
      <Card>
        <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
          {statuses.map(s => (
            <button key={s || 'all'} onClick={() => setFilterStatus(s)} style={{
              padding: '6px 14px', borderRadius: 20, border: 'none', fontSize: 12, fontWeight: 600,
              cursor: 'pointer', fontFamily: 'var(--font-main)', textTransform: 'capitalize', transition: 'var(--transition)',
              background: filterStatus === s ? 'var(--primary)' : 'var(--gray-100)',
              color: filterStatus === s ? 'white' : 'var(--gray-600)',
            }}>{s || 'All'}</button>
          ))}
        </div>

        {loading ? <Spinner /> : orders.length === 0 ? (
          <EmptyState icon={ShoppingCart} title="No orders found" />
        ) : (
          <Table headers={['Order #', 'Customer', 'Items', 'Total', 'Status', 'Payment', 'Date', '']}>
            {orders.map(o => (
              <Tr key={o._id} onClick={() => setSelected(o)}>
                <Td><span style={{ fontWeight: 700, fontSize: 13, color: 'var(--primary)', fontFamily: 'monospace' }}>{o.orderNumber}</span></Td>
                <Td><div style={{ fontWeight: 500 }}>{o.customerId?.name || '—'}</div><div style={{ fontSize: 12, color: 'var(--gray-400)' }}>{o.customerId?.email}</div></Td>
                <Td><span style={{ fontWeight: 600 }}>{o.items?.length}</span> items</Td>
                <Td><span style={{ fontWeight: 700, color: 'var(--gray-900)' }}>₹{o.totalAmount?.toLocaleString()}</span></Td>
                <Td>{statusBadge(o.orderStatus)}</Td>
                <Td>{statusBadge(o.paymentStatus)}</Td>
                <Td style={{ fontSize: 12, color: 'var(--gray-500)' }}>{new Date(o.createdAt).toLocaleDateString()}</Td>
                <Td><Button size="sm" variant="ghost" onClick={() => setSelected(o)}>View</Button></Td>
              </Tr>
            ))}
          </Table>
        )}
      </Card>

      {/* Order detail modal */}
      <Modal open={!!selected} onClose={() => setSelected(null)} title={`Order: ${selected?.orderNumber}`} width={580}>
        {selected && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div style={{ background: 'var(--gray-50)', borderRadius: 8, padding: '12px 14px' }}>
                <div style={{ fontSize: 11, color: 'var(--gray-400)', fontWeight: 600, marginBottom: 4 }}>STATUS</div>
                {statusBadge(selected.orderStatus)}
              </div>
              <div style={{ background: 'var(--gray-50)', borderRadius: 8, padding: '12px 14px' }}>
                <div style={{ fontSize: 11, color: 'var(--gray-400)', fontWeight: 600, marginBottom: 4 }}>PAYMENT</div>
                {statusBadge(selected.paymentStatus)}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--gray-600)', marginBottom: 10 }}>ITEMS</div>
              {selected.items?.map((item, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: i < selected.items.length - 1 ? '1px solid var(--gray-100)' : 'none' }}>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>{item.productName}</div>
                    <div style={{ fontSize: 12, color: 'var(--gray-400)' }}>Qty: {item.quantity} × ₹{item.priceAtPurchase}</div>
                  </div>
                  <div style={{ fontWeight: 700 }}>₹{(item.quantity * item.priceAtPurchase).toLocaleString()}</div>
                </div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 12, fontWeight: 700, fontSize: 15, borderTop: '2px solid var(--gray-200)', marginTop: 4 }}>
                <span>Total</span>
                <span style={{ color: 'var(--primary)' }}>₹{selected.totalAmount?.toLocaleString()}</span>
              </div>
            </div>
            <div style={{ background: 'var(--gray-50)', borderRadius: 8, padding: '12px 14px', fontSize: 13 }}>
              <div style={{ fontWeight: 700, marginBottom: 6, color: 'var(--gray-600)' }}>DELIVERY ADDRESS</div>
              <div style={{ color: 'var(--gray-700)', lineHeight: 1.7 }}>{selected.address?.street}, {selected.address?.city}, {selected.address?.state} - {selected.address?.pincode}</div>
            </div>
          </div>
        )}
      </Modal>
    </Layout>
  );
}
