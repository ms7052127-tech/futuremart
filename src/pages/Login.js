import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button, Input } from '../components/common/UI';
import toast from 'react-hot-toast';
import { ShoppingBag, Eye, EyeOff } from 'lucide-react';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      toast.success(`Welcome back, ${user.name}!`);
      if (user.role === 'admin') navigate('/admin/dashboard');
      else if (user.role === 'vendor') navigate('/vendor/dashboard');
      else navigate('/customer/products');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (role) => {
    const demos = {
      admin: { email: 'admin@futuremart.com', password: 'Admin@123' },
      vendor: { email: 'techstore@futuremart.com', password: 'Vendor@123' },
      customer: { email: 'rahul@example.com', password: 'Customer@123' },
    };
    setForm(demos[role]);
  };

  return (
    <>
      <div style={{ minHeight: '100vh', display: 'flex', background: 'var(--gray-50)' }} className="login-container">

        {/* Left panel — hidden on mobile */}
        <div className="login-left" style={{
          flex: 1, background: 'linear-gradient(135deg, #1a56db 0%, #1e40af 50%, #1e3a8a 100%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          padding: 48, color: 'white', position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ position: 'absolute', top: -60, right: -60, width: 240, height: 240, borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />
          <ShoppingBag size={52} style={{ marginBottom: 20, opacity: 0.9 }} />
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 700, marginBottom: 12, textAlign: 'center' }}>FutureMart</h1>
          <p style={{ fontSize: 15, opacity: 0.8, textAlign: 'center', maxWidth: 280, lineHeight: 1.7 }}>
            A powerful multi-vendor marketplace platform
          </p>
          <div style={{ marginTop: 40, display: 'flex', flexDirection: 'column', gap: 10, width: '100%', maxWidth: 260 }}>
            {['admin', 'vendor', 'customer'].map((role) => (
              <button key={role} onClick={() => fillDemo(role)} style={{
                background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)',
                color: 'white', padding: '9px 16px', borderRadius: 8, fontSize: 13,
                cursor: 'pointer', fontFamily: 'var(--font-main)', fontWeight: 500,
                transition: 'var(--transition)', textTransform: 'capitalize',
              }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.12)'}
              >Demo: {role.charAt(0).toUpperCase() + role.slice(1)}</button>
            ))}
          </div>
        </div>

        {/* Right form */}
        <div style={{ width: 460, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '48px 48px', background: 'white' }} className="login-right">

          {/* Mobile logo — only shown on mobile */}
          <div className="mobile-logo" style={{ textAlign: 'center', marginBottom: 24 }}>
            <div style={{ width: 48, height: 48, background: '#1a56db', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px' }}>
              <ShoppingBag size={24} color="white" />
            </div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: '#111827' }}>FutureMart</h1>
          </div>

          <div style={{ marginBottom: 28 }}>
            <h2 style={{ fontSize: 26, fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--gray-900)', marginBottom: 6 }}>Welcome back</h2>
            <p style={{ color: 'var(--gray-500)', fontSize: 14 }}>Sign in to your account to continue</p>
          </div>

          {/* Demo buttons — mobile only */}
          <div className="mobile-demo-btns" style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
            {['admin', 'vendor', 'customer'].map(role => (
              <button key={role} onClick={() => fillDemo(role)} style={{
                flex: 1, minWidth: 80, padding: '7px 8px', background: '#f3f4f6',
                border: '1px solid #e5e7eb', borderRadius: 8, fontSize: 12,
                fontWeight: 600, cursor: 'pointer', fontFamily: 'var(--font-main)',
                textTransform: 'capitalize', color: '#374151',
              }}>{role}</button>
            ))}
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <Input label="Email address" type="email" placeholder="you@example.com"
              value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
            <div style={{ position: 'relative' }}>
              <Input label="Password" type={showPass ? 'text' : 'password'} placeholder="••••••••"
                value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
              <button type="button" onClick={() => setShowPass(!showPass)} style={{
                position: 'absolute', right: 10, top: 30, background: 'none', border: 'none',
                color: 'var(--gray-400)', cursor: 'pointer', padding: 4,
              }}>{showPass ? <EyeOff size={16} /> : <Eye size={16} />}</button>
            </div>
            <Button type="submit" loading={loading} style={{ width: '100%', justifyContent: 'center', padding: '11px', fontSize: 15, marginTop: 4 }}>
              Sign In
            </Button>
          </form>

          <p style={{ marginTop: 20, textAlign: 'center', fontSize: 14, color: 'var(--gray-500)' }}>
            New customer?{' '}
            <Link to="/register" style={{ color: 'var(--primary)', fontWeight: 600 }}>Create an account</Link>
          </p>

          <p style={{ marginTop: 10, textAlign: 'center', fontSize: 13, color: 'var(--gray-400)' }}>
            <Link to="/" style={{ color: 'var(--gray-400)' }}>← Back to Home</Link>
          </p>
        </div>
      </div>

      <style>{`
        .mobile-logo { display: none; }
        .mobile-demo-btns { display: none; }

        @media (max-width: 768px) {
          .login-container { flex-direction: column !important; }
          .login-left { display: none !important; }
          .login-right {
            width: 100% !important;
            padding: 32px 20px !important;
            min-height: 100vh;
            justify-content: center;
          }
          .mobile-logo { display: block !important; }
          .mobile-demo-btns { display: flex !important; }
        }
      `}</style>
    </>
  );
}
