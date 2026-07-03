import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import Layout from '../../components/common/Layout';
import { Card, PageHeader, Spinner, EmptyState, Table, Tr, Td, statusBadge, Button, Modal, Input } from '../../components/common/UI';
import { Package } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [adjustModal, setAdjustModal] = useState(null);
  const [newStock, setNewStock] = useState('');
  const [note, setNote] = useState('');
  const [adjusting, setAdjusting] = useState(false);

  const load = () => {
    setLoading(true);
    api.get('/products?limit=50')
      .then(r => setProducts(r.data.data))
      .catch(() => toast.error('Failed to load products'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const adjustStock = async () => {
    if (!newStock) return;
    setAdjusting(true);
    try {
      await api.patch(`/products/${adjustModal._id}/stock`, { stock: Number(newStock), note });
      toast.success('Stock adjusted!');
      setAdjustModal(null);
      setNewStock('');
      setNote('');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    } finally {
      setAdjusting(false);
    }
  };

  return (
    <Layout>
      <PageHeader title="All Products" subtitle="View and manage all products on the platform" />
      <Card>
        {loading ? <Spinner /> : products.length === 0 ? (
          <EmptyState icon={Package} title="No products found" />
        ) : (
          <Table headers={['Product', 'Vendor', 'Category', 'Price', 'Stock', 'SKU', 'Status', 'Actions']}>
            {products.map(p => (
              <Tr key={p._id}>
                <Td><div style={{ fontWeight: 600, maxWidth: 180 }}>{p.productName}</div></Td>
                <Td style={{ fontSize: 13 }}>{p.vendorId?.businessName || p.vendorId?.name}</Td>
                <Td style={{ fontSize: 13 }}>{p.category}</Td>
                <Td>
                  {p.discountPrice ? (
                    <div>
                      <span style={{ fontWeight: 700, color: 'var(--success)' }}>₹{p.discountPrice}</span>
                      <span style={{ fontSize: 11, color: 'var(--gray-400)', textDecoration: 'line-through', marginLeft: 4 }}>₹{p.price}</span>
                    </div>
                  ) : <span style={{ fontWeight: 700 }}>₹{p.price}</span>}
                </Td>
                <Td>
                  <span style={{ fontWeight: 700, color: p.stock === 0 ? 'var(--danger)' : p.stock < 5 ? 'var(--warning)' : 'var(--gray-800)' }}>{p.stock}</span>
                </Td>
                <Td><code style={{ fontSize: 11, background: 'var(--gray-100)', padding: '2px 6px', borderRadius: 4 }}>{p.sku}</code></Td>
                <Td>{statusBadge(p.status)}</Td>
                <Td>
                  <Button size="sm" variant="ghost" onClick={() => { setAdjustModal(p); setNewStock(String(p.stock)); }}>Adjust Stock</Button>
                </Td>
              </Tr>
            ))}
          </Table>
        )}
      </Card>

      <Modal open={!!adjustModal} onClose={() => setAdjustModal(null)} title="Adjust Stock" width={400}>
        {adjustModal && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ padding: '10px 14px', background: 'var(--gray-50)', borderRadius: 8 }}>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{adjustModal.productName}</div>
              <div style={{ fontSize: 13, color: 'var(--gray-500)', marginTop: 2 }}>Current stock: <b>{adjustModal.stock}</b></div>
            </div>
            <Input label="New Stock Quantity" type="number" min="0" value={newStock} onChange={e => setNewStock(e.target.value)} />
            <Input label="Note (optional)" placeholder="Reason for adjustment..." value={note} onChange={e => setNote(e.target.value)} />
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <Button variant="ghost" onClick={() => setAdjustModal(null)}>Cancel</Button>
              <Button loading={adjusting} onClick={adjustStock}>Save Adjustment</Button>
            </div>
          </div>
        )}
      </Modal>
    </Layout>
  );
}
