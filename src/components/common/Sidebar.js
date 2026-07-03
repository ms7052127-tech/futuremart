

import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard, Package, ShoppingCart, LogOut,
  Store, ClipboardList, TrendingUp, MapPin, UserCircle,
  MessageSquare, Menu, X,
} from 'lucide-react';

const navItems = {
  admin: [
    { to: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/admin/vendors', icon: Store, label: 'Vendors' },
    { to: '/admin/orders', icon: ShoppingCart, label: 'All Orders' },
    { to: '/admin/products', icon: Package, label: 'Products' },
    { to: '/admin/stock-logs', icon: TrendingUp, label: 'Stock Logs' },
    { to: '/admin/contacts', icon: MessageSquare, label: 'Messages' },
    { to: '/profile', icon: UserCircle, label: 'My Profile' },
  ],
  vendor: [
    { to: '/vendor/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/vendor/products', icon: Package, label: 'My Products' },
    { to: '/vendor/orders', icon: ShoppingCart, label: 'My Orders' },
    { to: '/vendor/stock-logs', icon: TrendingUp, label: 'Stock Logs' },
    { to: '/profile', icon: UserCircle, label: 'My Profile' },
  ],
  customer: [
    { to: '/customer/products', icon: Package, label: 'Browse Products' },
    { to: '/customer/orders', icon: ClipboardList, label: 'My Orders' },
    { to: '/customer/track', icon: MapPin, label: 'Track Order' },
    { to: '/profile', icon: UserCircle, label: 'My Profile' },
  ],
};

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const items = navItems[user?.role] || [];
  const roleColors = { admin: '#1a56db', vendor: '#7c3aed', customer: '#059669' };
  const color = roleColors[user?.role] || '#1a56db';

  // Close sidebar on route change (mobile)
  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  const handleLogout = () => { logout(); navigate('/'); };

  const SidebarContent = () => (
    <aside style={{
      width: 240, minHeight: '100vh', background: 'var(--bg-sidebar)',
      borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column',
      position: 'fixed', top: 0, left: 0, zIndex: 200,
      boxShadow: '2px 0 8px rgba(0,0,0,0.08)', transition: 'background 0.3s ease',
      transform: mobileOpen ? 'translateX(0)' : undefined,
    }}>
      {/* Logo + Close button (mobile) */}
      <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 34, height: 34, borderRadius: 10, background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: 15 }}>F</div>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 700, color: 'var(--text-primary)' }}>FutureMart</div>
            <div style={{ fontSize: 10, color: 'var(--text-faint)', textTransform: 'capitalize' }}>{user?.role} Panel</div>
          </div>
        </div>
        {/* Close button — only mobile */}
        <button onClick={() => setMobileOpen(false)} style={{
          display: 'none', background: 'none', border: 'none', color: 'var(--text-muted)',
          cursor: 'pointer', padding: 4,
        }} className="close-btn-mobile">
          <X size={20} />
        </button>
      </div>

      {/* User info */}
      <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', cursor: 'pointer' }}
        onClick={() => navigate('/profile')}>
        <div style={{ background: 'var(--bg-hover)', borderRadius: 10, padding: '8px 10px', display: 'flex', alignItems: 'center', gap: 8, transition: 'var(--transition)' }}
          onMouseEnter={e => e.currentTarget.style.background = color + '18'}
          onMouseLeave={e => e.currentTarget.style.background = 'var(--bg-hover)'}>
          <div style={{ width: 32, height: 32, borderRadius: '50%', background: color + '20', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, color, fontSize: 13, flexShrink: 0 }}>
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div style={{ overflow: 'hidden', flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.name}</div>
            <div style={{ fontSize: 11, color: 'var(--text-faint)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.email}</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '10px', overflowY: 'auto' }}>
        {items.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to} style={({ isActive }) => ({
            display: 'flex', alignItems: 'center', gap: 10, padding: '9px 12px',
            borderRadius: 8, marginBottom: 2, fontSize: 14, fontWeight: 500,
            color: isActive ? color : 'var(--text-muted)',
            background: isActive ? color + '15' : 'transparent',
            transition: 'var(--transition)', textDecoration: 'none',
          })}>
            <Icon size={17} /> {label}
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div style={{ padding: '10px', borderTop: '1px solid var(--border)' }}>
        <button onClick={handleLogout} style={{
          display: 'flex', alignItems: 'center', gap: 10, padding: '9px 12px',
          borderRadius: 8, width: '100%', border: 'none', background: 'transparent',
          color: 'var(--danger)', fontSize: 14, fontWeight: 500, cursor: 'pointer',
          fontFamily: 'var(--font-main)', transition: 'var(--transition)',
        }}
          onMouseEnter={e => e.currentTarget.style.background = 'var(--danger-light)'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
          <LogOut size={17} /> Logout
        </button>
      </div>
    </aside>
  );

  return (
    <>
      {/* Hamburger button — only visible on mobile */}
      <button onClick={() => setMobileOpen(true)} style={{
        position: 'fixed', top: 12, left: 12, zIndex: 150,
        background: 'var(--bg-card)', border: '1px solid var(--border)',
        borderRadius: 10, width: 40, height: 40, display: 'flex',
        alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
        boxShadow: 'var(--shadow)', color: 'var(--text-primary)',
      }} className="hamburger-btn">
        <Menu size={20} />
      </button>

      {/* Overlay — mobile only */}
      {mobileOpen && (
        <div onClick={() => setMobileOpen(false)} style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
          zIndex: 199, backdropFilter: 'blur(2px)',
        }} className="sidebar-overlay" />
      )}

      {/* Desktop sidebar — always visible */}
      <div className="desktop-sidebar">
        <SidebarContent />
      </div>

      {/* Mobile sidebar — slides in */}
      {mobileOpen && (
        <div className="mobile-sidebar" style={{ position: 'fixed', inset: 0, zIndex: 200, pointerEvents: 'none' }}>
          <div style={{ pointerEvents: 'all', width: 240, height: '100%', animation: 'slideIn 0.25s ease' }}>
            <SidebarContent />
          </div>
        </div>
      )}

      <style>{`
        .hamburger-btn { display: none; }
        .sidebar-overlay { display: none; }
        .mobile-sidebar { display: none; }

        @media (max-width: 768px) {
          .hamburger-btn { display: flex !important; }
          .desktop-sidebar { display: none; }
          .mobile-sidebar { display: block !important; }
          .sidebar-overlay { display: block !important; }
        }

        @keyframes slideIn {
          from { transform: translateX(-100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
      `}</style>
    </>
  );
}

