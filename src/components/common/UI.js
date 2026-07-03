import React from 'react';
import { Loader2 } from 'lucide-react';

export const Card = ({ children, style = {}, ...props }) => (
  <div style={{
    background: 'white', borderRadius: 'var(--radius)', border: '1px solid var(--gray-200)',
    boxShadow: 'var(--shadow)', padding: 24, ...style
  }} {...props}>{children}</div>
);

export const Button = ({ children, variant = 'primary', size = 'md', loading, style = {}, ...props }) => {
  const variants = {
    primary: { background: 'var(--primary)', color: 'white', border: 'none' },
    secondary: { background: 'var(--gray-100)', color: 'var(--gray-700)', border: '1px solid var(--gray-200)' },
    danger: { background: 'var(--danger)', color: 'white', border: 'none' },
    success: { background: 'var(--success)', color: 'white', border: 'none' },
    ghost: { background: 'transparent', color: 'var(--gray-600)', border: '1px solid var(--gray-300)' },
    warning: { background: 'var(--warning)', color: 'white', border: 'none' },
  };
  const sizes = {
    sm: { padding: '6px 12px', fontSize: 13 },
    md: { padding: '9px 18px', fontSize: 14 },
    lg: { padding: '12px 24px', fontSize: 15 },
  };
  return (
    <button disabled={loading || props.disabled} style={{
      ...variants[variant], ...sizes[size], borderRadius: 'var(--radius-sm)',
      fontWeight: 600, cursor: 'pointer', display: 'inline-flex', alignItems: 'center',
      gap: 6, transition: 'var(--transition)', opacity: (loading || props.disabled) ? 0.6 : 1,
      fontFamily: 'var(--font-main)', ...style
    }}
      onMouseEnter={e => { if (!loading && !props.disabled) e.currentTarget.style.filter = 'brightness(0.92)'; }}
      onMouseLeave={e => { e.currentTarget.style.filter = ''; }}
      {...props}
    >
      {loading && <Loader2 size={14} style={{ animation: 'spin 1s linear infinite' }} />}
      {children}
    </button>
  );
};

export const Input = ({ label, error, style = {}, containerStyle = {}, ...props }) => (
  <div style={{ ...containerStyle }}>
    {label && <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--gray-700)', marginBottom: 6 }}>{label}</label>}
    <input style={{
      width: '100%', padding: '9px 12px', borderRadius: 'var(--radius-sm)',
      border: `1px solid ${error ? 'var(--danger)' : 'var(--gray-300)'}`,
      fontSize: 14, color: 'var(--gray-800)', background: 'white',
      outline: 'none', transition: 'var(--transition)', ...style
    }}
      onFocus={e => e.target.style.borderColor = 'var(--primary)'}
      onBlur={e => e.target.style.borderColor = error ? 'var(--danger)' : 'var(--gray-300)'}
      {...props}
    />
    {error && <p style={{ fontSize: 12, color: 'var(--danger)', marginTop: 4 }}>{error}</p>}
  </div>
);

export const Select = ({ label, error, children, style = {}, containerStyle = {}, ...props }) => (
  <div style={{ ...containerStyle }}>
    {label && <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--gray-700)', marginBottom: 6 }}>{label}</label>}
    <select style={{
      width: '100%', padding: '9px 12px', borderRadius: 'var(--radius-sm)',
      border: `1px solid ${error ? 'var(--danger)' : 'var(--gray-300)'}`,
      fontSize: 14, color: 'var(--gray-800)', background: 'white',
      outline: 'none', transition: 'var(--transition)', ...style
    }}
      onFocus={e => e.target.style.borderColor = 'var(--primary)'}
      onBlur={e => e.target.style.borderColor = error ? 'var(--danger)' : 'var(--gray-300)'}
      {...props}
    >{children}</select>
    {error && <p style={{ fontSize: 12, color: 'var(--danger)', marginTop: 4 }}>{error}</p>}
  </div>
);

export const Badge = ({ children, color = 'gray', style = {} }) => {
  const colors = {
    gray: { bg: 'var(--gray-100)', text: 'var(--gray-600)' },
    blue: { bg: 'var(--primary-light)', text: 'var(--primary)' },
    green: { bg: 'var(--success-light)', text: 'var(--success)' },
    red: { bg: 'var(--danger-light)', text: 'var(--danger)' },
    yellow: { bg: 'var(--warning-light)', text: '#92400e' },
    purple: { bg: '#ede9fe', text: '#7c3aed' },
  };
  const c = colors[color] || colors.gray;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', padding: '3px 10px',
      borderRadius: 20, fontSize: 12, fontWeight: 600,
      background: c.bg, color: c.text, ...style
    }}>{children}</span>
  );
};

export const Spinner = ({ size = 24 }) => (
  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: 40 }}>
    <Loader2 size={size} style={{ animation: 'spin 1s linear infinite', color: 'var(--primary)' }} />
  </div>
);

export const PageHeader = ({ title, subtitle, action }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
    <div>
      <h1 style={{ fontSize: 24, fontWeight: 700, color: 'var(--gray-900)', fontFamily: 'var(--font-display)' }}>{title}</h1>
      {subtitle && <p style={{ color: 'var(--gray-500)', fontSize: 14, marginTop: 4 }}>{subtitle}</p>}
    </div>
    {action && <div>{action}</div>}
  </div>
);

export const StatCard = ({ label, value, icon: Icon, color = 'var(--primary)', sub }) => (
  <Card style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
    <div style={{ width: 44, height: 44, borderRadius: 10, background: color + '18', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
      <Icon size={20} style={{ color }} />
    </div>
    <div>
      <div style={{ fontSize: 26, fontWeight: 700, color: 'var(--gray-900)', lineHeight: 1.2 }}>{value}</div>
      <div style={{ fontSize: 13, color: 'var(--gray-500)', marginTop: 2 }}>{label}</div>
      {sub && <div style={{ fontSize: 12, color, marginTop: 2, fontWeight: 500 }}>{sub}</div>}
    </div>
  </Card>
);

export const EmptyState = ({ icon: Icon, title, subtitle }) => (
  <div style={{ textAlign: 'center', padding: '60px 20px' }}>
    {Icon && <Icon size={48} style={{ color: 'var(--gray-300)', marginBottom: 12 }} />}
    <h3 style={{ fontSize: 16, fontWeight: 600, color: 'var(--gray-600)', marginBottom: 6 }}>{title}</h3>
    {subtitle && <p style={{ fontSize: 14, color: 'var(--gray-400)' }}>{subtitle}</p>}
  </div>
);

export const Table = ({ headers, children, style = {} }) => (
  <div style={{ overflowX: 'auto', ...style }}>
    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        <tr style={{ borderBottom: '2px solid var(--gray-100)' }}>
          {headers.map((h, i) => (
            <th key={i} style={{ padding: '10px 14px', textAlign: 'left', fontSize: 12, fontWeight: 700, color: 'var(--gray-500)', textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>{children}</tbody>
    </table>
  </div>
);

export const Tr = ({ children, onClick, style = {} }) => (
  <tr onClick={onClick} style={{
    borderBottom: '1px solid var(--gray-100)', transition: 'var(--transition)',
    cursor: onClick ? 'pointer' : 'default', ...style
  }}
    onMouseEnter={e => { if (onClick) e.currentTarget.style.background = 'var(--gray-50)'; }}
    onMouseLeave={e => { e.currentTarget.style.background = ''; }}
  >{children}</tr>
);

export const Td = ({ children, style = {} }) => (
  <td style={{ padding: '12px 14px', fontSize: 14, color: 'var(--gray-700)', ...style }}>{children}</td>
);

export const Modal = ({ open, onClose, title, children, width = 500 }) => {
  if (!open) return null;
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(2px)' }} />
      <div style={{ background: 'white', borderRadius: 'var(--radius-lg)', padding: 28, width: '100%', maxWidth: width, position: 'relative', zIndex: 1, boxShadow: 'var(--shadow-lg)', animation: 'fadeIn 0.2s ease', maxHeight: '90vh', overflowY: 'auto' }}>
        {title && <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--gray-900)', marginBottom: 20, fontFamily: 'var(--font-display)' }}>{title}</h2>}
        {children}
      </div>
    </div>
  );
};

export const statusBadge = (status) => {
  const map = {
    placed: 'blue', confirmed: 'purple', packed: 'yellow',
    shipped: 'yellow', delivered: 'green', cancelled: 'red',
    pending: 'yellow', approved: 'green', rejected: 'red',
    active: 'green', inactive: 'gray',
    paid: 'green', unpaid: 'red', refunded: 'gray',
  };
  return <Badge color={map[status] || 'gray'}>{status}</Badge>;
};
