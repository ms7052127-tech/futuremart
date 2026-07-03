import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { Home, Sun, Moon, LogOut } from 'lucide-react';
import NotificationBell from './NotificationBell';

export default function TopBar() {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const roleColors = { admin: '#1a56db', vendor: '#7c3aed', customer: '#059669' };
  const color = roleColors[user?.role] || '#1a56db';
  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <>
      <div style={{
        position: 'fixed', top: 0, right: 0, height: 56, zIndex: 90,
        background: 'var(--bg-card)', borderBottom: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 16px', boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
        transition: 'background 0.3s ease, left 0.3s ease',
      }} className="topbar">

        {/* Left */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button onClick={() => navigate('/')} style={{
            display: 'flex', alignItems: 'center', gap: 6, background: 'var(--bg-hover)',
            border: '1px solid var(--border)', borderRadius: 8, padding: '5px 10px',
            fontSize: 13, fontWeight: 500, color: 'var(--text-muted)', cursor: 'pointer',
            transition: 'var(--transition)', fontFamily: 'var(--font-main)',
          }}
            onMouseEnter={e => { e.currentTarget.style.background = color + '12'; e.currentTarget.style.color = color; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'var(--bg-hover)'; e.currentTarget.style.color = 'var(--text-muted)'; }}
          >
            <Home size={14} /> <span className="hide-mobile">Home</span>
          </button>

          {/* About/Contact links - hidden on small mobile */}
          <div className="nav-links-desktop">
            {[{ label: 'About', href: '/#about' }, { label: 'Contact', href: '/#contact' }].map(link => (
              <a key={link.label} href={link.href} style={{
                padding: '5px 12px', fontSize: 13, fontWeight: 500,
                color: 'var(--text-muted)', textDecoration: 'none',
                borderRadius: 8, transition: 'var(--transition)',
              }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--bg-hover)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-muted)'; }}
              >{link.label}</a>
            ))}
          </div>
        </div>

        {/* Right */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {/* Dark mode */}
          <button onClick={toggleTheme} style={{
            background: 'var(--bg-hover)', border: '1px solid var(--border)',
            borderRadius: 8, width: 34, height: 34, display: 'flex',
            alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
            transition: 'var(--transition)', color: 'var(--text-muted)',
          }} title={isDark ? 'Light Mode' : 'Dark Mode'}>
            {isDark ? <Sun size={15} style={{ color: '#f59e0b' }} /> : <Moon size={15} />}
          </button>

          {/* Notifications */}
          <NotificationBell />

          {/* Profile */}
          <button onClick={() => navigate('/profile')} style={{
            display: 'flex', alignItems: 'center', gap: 6, background: 'var(--bg-hover)',
            border: '1px solid var(--border)', borderRadius: 8, padding: '5px 10px',
            cursor: 'pointer', transition: 'var(--transition)', fontFamily: 'var(--font-main)',
          }}
            onMouseEnter={e => { e.currentTarget.style.background = color + '12'; e.currentTarget.style.borderColor = color; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'var(--bg-hover)'; e.currentTarget.style.borderColor = 'var(--border)'; }}
          >
            <div style={{ width: 22, height: 22, borderRadius: '50%', background: color + '20', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color }}>{user?.name?.[0]?.toUpperCase()}</div>
            <span className="hide-mobile" style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', maxWidth: 80, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user?.name}</span>
          </button>

          {/* Logout */}
          <button onClick={handleLogout} style={{
            background: 'transparent', border: '1px solid var(--border)',
            borderRadius: 8, width: 34, height: 34, display: 'flex',
            alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
            transition: 'var(--transition)', color: 'var(--danger)',
          }} title="Logout"
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--danger-light)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}>
            <LogOut size={15} />
          </button>
        </div>
      </div>

      <style>{`
        .topbar {
          left: 240px;
        }
        .nav-links-desktop { display: flex; }
        .hide-mobile { display: inline; }

        @media (max-width: 768px) {
          .topbar {
            left: 0 !important;
            padding: 0 12px 0 56px !important;
          }
          .nav-links-desktop { display: none !important; }
          .hide-mobile { display: none !important; }
        }
      `}</style>
    </>
  );
}
