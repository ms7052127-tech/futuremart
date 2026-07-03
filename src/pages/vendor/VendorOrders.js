import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import Layout from '../../components/common/Layout';
import { Card, PageHeader, Spinner, EmptyState, Table, Tr, Td, Modal, Button, Select, statusBadge } from '../../components/common/UI';
import { ShoppingCart } from 'lucide-react';
import toast from 'react-hot-toast';

const TRANSITIONS = {
  placed: ['confirmed'],
  confirmed: ['packed'],
  packed: ['shipped'],
  shipped: ['delivered'],
};

export default function VendorOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [newStatus, setNewStatus] = useState('');
  const [updating, setUpdating] = useState(false);
  const [filterStatus, setFilterStatus] = useState('');

  const load = () => {
    setLoading(true);
    const q = filterStatus ? `?orderStatus=${filterStatus}` : '?limit=100';
    api.get(`/orders/vendor-orders${q}`)
      .then(r => setOrders(r.data.data || []))
      .catch(() => toast.error('Failed to load orders'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [filterStatus]);

  const openOrder = (o) => { setSelected(o); setNewStatus(''); };

  const updateStatus = async () => {
    if (!newStatus) return;
    setUpdating(true);
    try {
      await api.patch(`/orders/${selected._id}/status`, { orderStatus: newStatus });
      toast.success(`Order marked as ${newStatus}`);
      setSelected(null);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    } finally {
      setUpdating(false);
    }
  };

  const allowedNext = selected ? (TRANSITIONS[selected.orderStatus] || []) : [];
  const statuses = ['', 'placed', 'confirmed', 'packed', 'shipped', 'delivered', 'cancelled'];

  return (
    <Layout>
      <PageHeader title="My Orders" subtitle="Orders containing your products" />
      <Card>
        {/* Filter tabs */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
          {statuses.map(s => (
            <button key={s || 'all'} onClick={() => setFilterStatus(s)} style={{
              padding: '6px 14px', borderRadius: 20, border: 'none', fontSize: 12, fontWeight: 600,
              cursor: 'pointer', fontFamily: 'var(--font-main)', textTransform: 'capitalize',
              transition: 'var(--transition)',
              background: filterStatus === s ? '#7c3aed' : 'var(--gray-100)',
              color: filterStatus === s ? 'white' : 'var(--gray-600)',
            }}>{s || 'All'}</button>
          ))}
        </div>

        {loading ? <Spinner /> : orders.length === 0 ? (
          <EmptyState icon={ShoppingCart} title="No orders found" subtitle="Orders with your products will appear here" />
        ) : (
          <Table headers={['Order #', 'Customer', 'Your Items', 'Total', 'Status', 'Date', '']}>
            {orders.map(o => (
              <Tr key={o._id} onClick={() => openOrder(o)}>
                <Td><span style={{ fontWeight: 700, fontSize: 13, color: '#7c3aed', fontFamily: 'monospace' }}>{o.orderNumber}</span></Td>
                <Td style={{ fontSize: 13 }}>{o.customerId?.name || '—'}</Td>
                <Td>
                  <div style={{ fontSize: 13 }}>
                    {o.items?.slice(0, 2).map((item, i) => (
                      <div key={i} style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 180 }}>
                        {item.productName} ×{item.quantity}
                      </div>
                    ))}
                    {o.items?.length > 2 && <div style={{ color: 'var(--gray-400)', fontSize: 11 }}>+{o.items.length - 2} more</div>}
                  </div>
                </Td>
                <Td><span style={{ fontWeight: 700 }}>₹{o.totalAmount?.toLocaleString()}</span></Td>
                <Td>{statusBadge(o.orderStatus)}</Td>
                <Td style={{ fontSize: 12, color: 'var(--gray-500)' }}>{new Date(o.createdAt).toLocaleDateString()}</Td>
                <Td><Button size="sm" variant="ghost" onClick={(e) => { e.stopPropagation(); openOrder(o); }}>Manage</Button></Td>
              </Tr>
            ))}
          </Table>
        )}
      </Card>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={`Order: ${selected?.orderNumber}`} width={560}>
        {selected && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Status + Payment */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div style={{ background: 'var(--gray-50)', borderRadius: 8, padding: '12px 14px' }}>
                <div style={{ fontSize: 11, color: 'var(--gray-400)', fontWeight: 700, marginBottom: 6 }}>ORDER STATUS</div>
                {statusBadge(selected.orderStatus)}
              </div>
              <div style={{ background: 'var(--gray-50)', borderRadius: 8, padding: '12px 14px' }}>
                <div style={{ fontSize: 11, color: 'var(--gray-400)', fontWeight: 700, marginBottom: 6 }}>CUSTOMER</div>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{selected.customerId?.name}</div>
                <div style={{ fontSize: 12, color: 'var(--gray-400)' }}>{selected.customerId?.phone}</div>
              </div>
            </div>

            {/* Items */}
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--gray-500)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Your Items in this Order</div>
              {selected.items?.map((item, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--gray-100)' }}>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>{item.productName}</div>
                    <div style={{ fontSize: 12, color: 'var(--gray-400)' }}>Qty: {item.quantity} × ₹{item.priceAtPurchase}</div>
                  </div>
                  <span style={{ fontWeight: 700 }}>₹{(item.quantity * item.priceAtPurchase).toLocaleString()}</span>
                </div>
              ))}
            </div>

            {/* Address */}
            <div style={{ background: 'var(--gray-50)', borderRadius: 8, padding: '12px 14px', fontSize: 13 }}>
              <div style={{ fontWeight: 700, marginBottom: 4, color: 'var(--gray-600)', fontSize: 11, textTransform: 'uppercase' }}>Delivery Address</div>
              <div style={{ color: 'var(--gray-700)' }}>{selected.address?.street}, {selected.address?.city}, {selected.address?.state} - {selected.address?.pincode}</div>
            </div>

            {/* Update status */}
            {allowedNext.length > 0 && (
              <div style={{ borderTop: '1px solid var(--gray-100)', paddingTop: 16 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--gray-600)', marginBottom: 10 }}>Update Order Status</div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <Select value={newStatus} onChange={e => setNewStatus(e.target.value)} style={{ flex: 1 }}>
                    <option value="">Select next status...</option>
                    {allowedNext.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
                  </Select>
                  <Button loading={updating} onClick={updateStatus} disabled={!newStatus}>Update</Button>
                </div>
              </div>
            )}

            {['delivered', 'cancelled'].includes(selected.orderStatus) && (
              <div style={{ padding: '10px 14px', background: selected.orderStatus === 'delivered' ? 'var(--success-light)' : 'var(--danger-light)', borderRadius: 8, fontSize: 13, fontWeight: 600, color: selected.orderStatus === 'delivered' ? 'var(--success)' : 'var(--danger)', textAlign: 'center' }}>
                {selected.orderStatus === 'delivered' ? '✓ Order delivered successfully' : '✕ Order was cancelled'}
              </div>
            )}
          </div>
        )}
      </Modal>
    </Layout>
  );
}
