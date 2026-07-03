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

export default function AdminStockLogs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/stock-logs?limit=100')
      .then(r => setLogs(r.data.data))
      .catch(() => toast.error('Failed to load logs'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Layout>
      <PageHeader title="Stock Logs" subtitle="Full inventory movement audit trail" />
      <Card>
        {loading ? <Spinner /> : logs.length === 0 ? (
          <EmptyState icon={TrendingUp} title="No stock logs yet" />
        ) : (
          <Table headers={['Product', 'Prev Stock', 'New Stock', 'Change', 'Type', 'Changed By', 'Date']}>
            {logs.map(l => (
              <Tr key={l._id}>
                <Td>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>{l.productId?.productName || '—'}</div>
                  <code style={{ fontSize: 11, color: 'var(--gray-400)' }}>{l.productId?.sku}</code>
                </Td>
                <Td style={{ fontWeight: 600 }}>{l.previousStock}</Td>
                <Td style={{ fontWeight: 600 }}>{l.newStock}</Td>
                <Td>
                  <span style={{ fontWeight: 700, color: l.changeAmount > 0 ? 'var(--success)' : 'var(--danger)' }}>
                    {l.changeAmount > 0 ? '+' : ''}{l.changeAmount}
                  </span>
                </Td>
                <Td>{changeTypeBadge(l.changeType)}</Td>
                <Td style={{ fontSize: 13 }}>{l.changedBy?.name || '—'}</Td>
                <Td style={{ fontSize: 12, color: 'var(--gray-500)' }}>{new Date(l.createdAt).toLocaleString()}</Td>
              </Tr>
            ))}
          </Table>
        )}
      </Card>
    </Layout>
  );
}
