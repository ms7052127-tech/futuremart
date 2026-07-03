import React, { useState, useEffect, useRef } from 'react';
import { Bell } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

export default function NotificationBell() {
    const navigate = useNavigate();
    const [count, setCount] = useState(0);
    const [notifications, setNotifications] = useState([]);
    const [open, setOpen] = useState(false);
    const ref = useRef();

    // Close on outside click
    useEffect(() => {
        const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    // Poll unread count every 10 seconds
    useEffect(() => {
        const fetchCount = () => {
            api.get('/notifications/unread-count')
                .then(r => setCount(r.data.data.count))
                .catch(() => { });
        };
        fetchCount();
        const interval = setInterval(fetchCount, 10000);
        return () => clearInterval(interval);
    }, []);

    const openPanel = async () => {
        setOpen(!open);
        if (!open) {
            try {
                const r = await api.get('/notifications');
                setNotifications(r.data.data);
                // Mark all read
                await api.patch('/notifications/mark-all-read');
                setCount(0);
            } catch { }
        }
    };

    const timeAgo = (date) => {
        const diff = Math.floor((Date.now() - new Date(date)) / 1000);
        if (diff < 60) return 'just now';
        if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
        if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
        return `${Math.floor(diff / 86400)}d ago`;
    };

    return (
        <div ref={ref} style={{ position: 'relative' }}>
            {/* Bell button */}
            <button onClick={openPanel} style={{
                position: 'relative', background: 'var(--gray-100)', border: '1px solid var(--gray-200)',
                borderRadius: 10, width: 38, height: 38, display: 'flex', alignItems: 'center',
                justifyContent: 'center', cursor: 'pointer', transition: 'var(--transition)',
            }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--gray-200)'}
                onMouseLeave={e => e.currentTarget.style.background = 'var(--gray-100)'}
            >
                <Bell size={18} style={{ color: 'var(--gray-600)' }} />
                {count > 0 && (
                    <span style={{
                        position: 'absolute', top: -6, right: -6,
                        background: 'var(--danger)', color: 'white',
                        borderRadius: '50%', width: 18, height: 18,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 10, fontWeight: 800, border: '2px solid white',
                    }}>{count > 9 ? '9+' : count}</span>
                )}
            </button>

            {/* Dropdown panel */}
            {open && (
                <div style={{
                    position: 'fixed', top: 70, right: 'auto', left: 250, width: 320,
                    background: 'white', borderRadius: 'var(--radius-lg)',
                    boxShadow: 'var(--shadow-lg)', border: '1px solid var(--gray-200)',
                    zIndex: 500, overflow: 'hidden', animation: 'fadeIn 0.15s ease',
                }}>
                    {/* Header */}
                    <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--gray-100)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h3 style={{ fontSize: 14, fontWeight: 700, color: 'var(--gray-800)' }}>Notifications</h3>
                        {notifications.length > 0 && (
                            <span style={{ fontSize: 11, color: 'var(--gray-400)' }}>{notifications.length} total</span>
                        )}
                    </div>

                    {/* List */}
                    <div style={{ maxHeight: 360, overflowY: 'auto' }}>
                        {notifications.length === 0 ? (
                            <div style={{ padding: '32px 16px', textAlign: 'center', color: 'var(--gray-400)' }}>
                                <Bell size={28} style={{ marginBottom: 8, opacity: 0.3 }} />
                                <p style={{ fontSize: 13, fontWeight: 600 }}>No notifications yet</p>
                            </div>
                        ) : (
                            notifications.map((n) => (
                                <div key={n._id} onClick={() => {
                                    setOpen(false);
                                    navigate('/customer/orders');
                                }} style={{
                                    padding: '12px 16px', borderBottom: '1px solid var(--gray-50)',
                                    background: n.isRead ? 'white' : 'var(--primary-light)',
                                    transition: 'var(--transition)', cursor: 'pointer',
                                }}
                                    onMouseEnter={e => e.currentTarget.style.background = 'var(--gray-50)'}
                                    onMouseLeave={e => e.currentTarget.style.background = n.isRead ? 'white' : 'var(--primary-light)'}
                                >
                                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--gray-800)', marginBottom: 3 }}>{n.title}</div>
                                    <div style={{ fontSize: 12, color: 'var(--gray-500)', lineHeight: 1.5 }}>{n.message}</div>
                                    <div style={{ fontSize: 11, color: 'var(--gray-400)', marginTop: 4 }}>{timeAgo(n.createdAt)}</div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
