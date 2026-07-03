import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import Layout from '../../components/common/Layout';
import { Card, StatCard, Spinner, PageHeader } from '../../components/common/UI';
import { Users, Store, Package, ShoppingCart, DollarSign, TrendingUp } from 'lucide-react';
import toast from 'react-hot-toast';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement,
  PointElement, ArcElement, Title, Tooltip, Legend, Filler,
} from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend, Filler);

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.get('/admin/dashboard'), api.get('/orders/all?limit=100')])
      .then(([s, o]) => { setStats(s.data.data); setOrders(o.data.data || []); })
      .catch(() => toast.error('Failed to load stats'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Layout><Spinner /></Layout>;

  const vendorBarData = {
    labels: stats?.topVendors?.map(v => (v.businessName || v.vendorName)?.slice(0, 10)) || [],
    datasets: [{ label: 'Revenue (₹)', data: stats?.topVendors?.map(v => v.totalSales) || [], backgroundColor: ['#1a56db', '#7c3aed', '#059669', '#f59e0b', '#ef4444'], borderRadius: 6 }],
  };

  const productBarData = {
    labels: stats?.topProducts?.map(p => p.productName?.slice(0, 12)) || [],
    datasets: [{ label: 'Units Sold', data: stats?.topProducts?.map(p => p.totalQuantitySold) || [], backgroundColor: ['#7c3aed', '#1a56db', '#059669', '#f59e0b', '#ef4444'], borderRadius: 6 }],
  };

  const statusCounts = orders.reduce((acc, o) => { acc[o.orderStatus] = (acc[o.orderStatus] || 0) + 1; return acc; }, {});
  const doughnutData = {
    labels: Object.keys(statusCounts).map(s => s.charAt(0).toUpperCase() + s.slice(1)),
    datasets: [{ data: Object.values(statusCounts), backgroundColor: ['#1a56db', '#7c3aed', '#f59e0b', '#3b82f6', '#059669', '#ef4444'], borderWidth: 2, borderColor: 'white' }],
  };

  const last7Days = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - (6 - i)); return d; });
  const revenueByDay = last7Days.map(day => orders.filter(o => new Date(o.createdAt).toDateString() === day.toDateString() && (o.paymentStatus === 'paid' || o.orderStatus === 'delivered')).reduce((sum, o) => sum + o.totalAmount, 0));
  const ordersPerDay = last7Days.map(day => orders.filter(o => new Date(o.createdAt).toDateString() === day.toDateString()).length);
  const dayLabels = last7Days.map(d => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }));

  const lineData = { labels: dayLabels, datasets: [{ label: 'Revenue (₹)', data: revenueByDay, borderColor: '#1a56db', backgroundColor: 'rgba(26,86,219,0.08)', borderWidth: 2.5, pointBackgroundColor: '#1a56db', pointRadius: 4, tension: 0.4, fill: true }] };
  const ordersLineData = { labels: dayLabels, datasets: [{ label: 'Orders', data: ordersPerDay, borderColor: '#7c3aed', backgroundColor: 'rgba(124,58,237,0.08)', borderWidth: 2.5, pointBackgroundColor: '#7c3aed', pointRadius: 4, tension: 0.4, fill: true }] };

  const chartOpts = { responsive: true, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, grid: { color: '#f3f4f6' }, ticks: { font: { size: 10 } } }, x: { grid: { display: false }, ticks: { font: { size: 10 } } } } };
  const doughnutOpts = { responsive: true, plugins: { legend: { position: 'bottom', labels: { font: { size: 11 }, padding: 12 } } }, cutout: '65%' };

  return (
    <Layout>
      <PageHeader title="Admin Dashboard" subtitle="Platform overview & statistics" />

      {/* Stats Grid */}
      <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 14, marginBottom: 24 }}>
        <StatCard label="Customers" value={stats?.users?.totalCustomers || 0} icon={Users} color="var(--primary)" />
        <StatCard label="Vendors" value={stats?.users?.totalVendors || 0} icon={Store} color="#7c3aed" sub={`${stats?.users?.approvedVendors || 0} approved`} />
        <StatCard label="Products" value={stats?.products?.totalProducts || 0} icon={Package} color="#059669" sub={`${stats?.products?.activeProducts || 0} active`} />
        <StatCard label="Orders" value={stats?.orders?.totalOrders || 0} icon={ShoppingCart} color="var(--accent)" />
        <StatCard label="Revenue" value={`₹${(stats?.orders?.totalRevenue || 0).toLocaleString()}`} icon={DollarSign} color="#ef4444" />
      </div>

      {/* Charts Row 1 */}
      <div className="charts-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        <Card>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: 'var(--gray-800)', marginBottom: 14 }}>Revenue — Last 7 Days</h3>
          <Line data={lineData} options={chartOpts} />
        </Card>
        <Card>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: 'var(--gray-800)', marginBottom: 14 }}>Orders — Last 7 Days</h3>
          <Line data={ordersLineData} options={chartOpts} />
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="charts-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        <Card>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: 'var(--gray-800)', marginBottom: 14 }}>Top 5 Vendors</h3>
          {stats?.topVendors?.length === 0 ? <p style={{ color: 'var(--gray-400)', fontSize: 13, textAlign: 'center', padding: 20 }}>No data yet</p> : <Bar data={vendorBarData} options={chartOpts} />}
        </Card>
        <Card>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: 'var(--gray-800)', marginBottom: 14 }}>Order Status</h3>
          {orders.length === 0 ? <p style={{ color: 'var(--gray-400)', fontSize: 13, textAlign: 'center', padding: 20 }}>No orders yet</p> : <div style={{ maxWidth: 220, margin: '0 auto' }}><Doughnut data={doughnutData} options={doughnutOpts} /></div>}
        </Card>
      </div>

      {/* Top Products */}
      <Card>
        <h3 style={{ fontSize: 14, fontWeight: 700, color: 'var(--gray-800)', marginBottom: 14 }}>Top 5 Selling Products</h3>
        {stats?.topProducts?.length === 0 ? <p style={{ color: 'var(--gray-400)', fontSize: 13, textAlign: 'center', padding: 20 }}>No data yet</p> : <Bar data={productBarData} options={{ ...chartOpts, indexAxis: 'y' }} />}
      </Card>

      <style>{`
        @media (max-width: 768px) {
          .charts-grid { grid-template-columns: 1fr !important; }
          .stats-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 480px) {
          .stats-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </Layout>
  );
}
