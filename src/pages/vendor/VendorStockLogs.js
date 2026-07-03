import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import Layout from '../../components/common/Layout';
import { Card, PageHeader, Spinner, EmptyState, Table, Tr, Td, Badge } from '../../components/common/UI';
import { TrendingUp } from 'lucide-react';
import toast from 'react-hot-toast';

const changeTypeBadge = (type) => {
  const map = { order_placed: 'blue', order_cancelled: 'red', manual_update: 'yellow', admin_adjustment: 'purple' };
  return <Badge color={map[type] || 'gray'}>{type?.replace(/_/g, ' ')}</Badge>;
};

export default function VendorStockLogs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/stock-logs/vendor?limit=100')
      .then(r => setLogs(r.data.data || []))
      .catch(() => toast.error('Failed to load logs'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Layout>
      <PageHeader title="Stock Logs" subtitle="Inventory movement history for your products" />
      <Card>
        {loading ? <Spinner /> : logs.length === 0 ? (
          <EmptyState icon={TrendingUp} title="No stock logs yet" subtitle="Stock changes will appear here" />
        ) : (
          <Table headers={['Product', 'SKU', 'Prev', 'New', 'Change', 'Type', 'Date']}>
            {logs.map(l => (
              <Tr key={l._id}>
                <Td><div style={{ fontWeight: 600, fontSize: 13 }}>{l.productId?.productName || '—'}</div></Td>
                <Td><code style={{ fontSize: 11, background: 'var(--gray-100)', padding: '2px 6px', borderRadius: 4 }}>{l.productId?.sku}</code></Td>
                <Td style={{ fontWeight: 600 }}>{l.previousStock}</Td>
                <Td style={{ fontWeight: 600 }}>{l.newStock}</Td>
                <Td>
                  <span style={{ fontWeight: 700, color: l.changeAmount > 0 ? 'var(--success)' : 'var(--danger)' }}>
                    {l.changeAmount > 0 ? '+' : ''}{l.changeAmount}
                  </span>
                </Td>
                <Td>{changeTypeBadge(l.changeType)}</Td>
                <Td style={{ fontSize: 12, color: 'var(--gray-500)' }}>{new Date(l.createdAt).toLocaleString()}</Td>
              </Tr>
            ))}
          </Table>
        )}
      </Card>
    </Layout>
  );
}
