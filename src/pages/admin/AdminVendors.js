import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import Layout from '../../components/common/Layout';
import { Card, PageHeader, Button, Badge, Spinner, EmptyState, Table, Tr, Td, Select, statusBadge } from '../../components/common/UI';
import { Store, CheckCircle, XCircle } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminVendors() {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('pending');
  const [updating, setUpdating] = useState(null);

  const load = () => {
    setLoading(true);
    api.get(`/admin/vendors?vendorStatus=${filter}&limit=50`)
      .then(r => setVendors(r.data.data))
      .catch(() => toast.error('Failed to load vendors'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [filter]);

  const updateStatus = async (vendorId, status) => {
    setUpdating(vendorId);
    try {
      await api.patch(`/admin/vendors/${vendorId}/status`, { status });
      toast.success(`Vendor ${status}`);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    } finally {
      setUpdating(null);
    }
  };

  return (
    <Layout>
      <PageHeader title="Vendor Management" subtitle="Approve or reject vendor applications" />
      <Card>
        <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
          {['pending', 'approved', 'rejected'].map(s => (
            <button key={s} onClick={() => setFilter(s)} style={{
              padding: '7px 16px', borderRadius: 20, border: 'none', fontSize: 13, fontWeight: 600,
              cursor: 'pointer', fontFamily: 'var(--font-main)', textTransform: 'capitalize', transition: 'var(--transition)',
              background: filter === s ? 'var(--primary)' : 'var(--gray-100)',
              color: filter === s ? 'white' : 'var(--gray-600)',
            }}>{s}</button>
          ))}
        </div>

        {loading ? <Spinner /> : vendors.length === 0 ? (
          <EmptyState icon={Store} title={`No ${filter} vendors`} subtitle="Nothing to show here" />
        ) : (
          <Table headers={['Vendor', 'Business', 'Email', 'Phone', 'Status', 'Joined', 'Actions']}>
            {vendors.map(v => (
              <Tr key={v._id}>
                <Td><div style={{ fontWeight: 600, color: 'var(--gray-800)' }}>{v.name}</div></Td>
                <Td><div style={{ fontSize: 13 }}>{v.businessName || '—'}</div><div style={{ fontSize: 11, color: 'var(--gray-400)' }}>{v.businessDescription?.slice(0, 40)}...</div></Td>
                <Td style={{ fontSize: 13 }}>{v.email}</Td>
                <Td style={{ fontSize: 13 }}>{v.phone || '—'}</Td>
                <Td>{statusBadge(v.vendorStatus)}</Td>
                <Td style={{ fontSize: 12, color: 'var(--gray-500)' }}>{new Date(v.createdAt).toLocaleDateString()}</Td>
                <Td>
                  <div style={{ display: 'flex', gap: 6 }}>
                    {v.vendorStatus !== 'approved' && (
                      <Button size="sm" variant="success" loading={updating === v._id} onClick={() => updateStatus(v._id, 'approved')}>
                        <CheckCircle size={13} /> Approve
                      </Button>
                    )}
                    {v.vendorStatus !== 'rejected' && (
                      <Button size="sm" variant="danger" loading={updating === v._id} onClick={() => updateStatus(v._id, 'rejected')}>
                        <XCircle size={13} /> Reject
                      </Button>
                    )}
                  </div>
                </Td>
              </Tr>
            ))}
          </Table>
        )}
      </Card>
    </Layout>
  );
}
