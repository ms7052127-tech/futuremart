import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { Button, Input, Select } from '../components/common/UI';
import toast from 'react-hot-toast';
import { ShoppingBag } from 'lucide-react';

export default function Register() {
  const navigate = useNavigate();
  const [role, setRole] = useState('customer');
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', businessName: '', businessDescription: '' });
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const endpoint = role === 'vendor' ? '/auth/register/vendor' : '/auth/register/customer';
      await api.post(endpoint, form);
      toast.success(role === 'vendor' ? 'Vendor registered! Awaiting admin approval.' : 'Account created! Please login.');
      navigate('/login');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--gray-50)', padding: 20 }}>
      <div style={{ background: 'white', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)', width: '100%', maxWidth: 480, padding: '40px 44px' }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ width: 48, height: 48, background: 'var(--primary)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
            <ShoppingBag size={24} color="white" />
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 700, color: 'var(--gray-900)', marginBottom: 6 }}>Create Account</h1>
          <p style={{ color: 'var(--gray-500)', fontSize: 14 }}>Join FutureMart today</p>
        </div>

        {/* Role toggle */}
        <div style={{ display: 'flex', background: 'var(--gray-100)', borderRadius: 8, padding: 4, marginBottom: 24 }}>
          {['customer', 'vendor'].map((r) => (
            <button key={r} type="button" onClick={() => setRole(r)} style={{
              flex: 1, padding: '8px', borderRadius: 6, border: 'none', fontSize: 14, fontWeight: 600,
              background: role === r ? 'white' : 'transparent', color: role === r ? 'var(--primary)' : 'var(--gray-500)',
              cursor: 'pointer', transition: 'var(--transition)', boxShadow: role === r ? 'var(--shadow)' : 'none',
              fontFamily: 'var(--font-main)', textTransform: 'capitalize',
            }}>{r}</button>
          ))}
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Input label="Full Name" placeholder="John Doe" value={form.name} onChange={set('name')} required />
          <Input label="Email" type="email" placeholder="you@example.com" value={form.email} onChange={set('email')} required />
          <Input label="Password" type="password" placeholder="Min 6 characters" value={form.password} onChange={set('password')} required />
          <Input label="Phone (optional)" placeholder="9876543210" value={form.phone} onChange={set('phone')} />

          {role === 'vendor' && <>
            <Input label="Business Name" placeholder="Your Shop Name" value={form.businessName} onChange={set('businessName')} required />
            <Input label="Business Description (optional)" placeholder="What do you sell?" value={form.businessDescription} onChange={set('businessDescription')} />
          </>}

          <Button type="submit" loading={loading} style={{ width: '100%', justifyContent: 'center', padding: 11, marginTop: 4 }}>
            {role === 'vendor' ? 'Register as Vendor' : 'Create Account'}
          </Button>
        </form>

        {role === 'vendor' && (
          <div style={{ marginTop: 12, padding: '10px 14px', background: 'var(--warning-light)', borderRadius: 8, fontSize: 13, color: '#92400e' }}>
            ⚠️ Vendor accounts require admin approval before you can list products.
          </div>
        )}

        <p style={{ marginTop: 20, textAlign: 'center', fontSize: 14, color: 'var(--gray-500)' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 600 }}>Sign in</Link>
        </p>
      </div>
    </div>
  );
}
