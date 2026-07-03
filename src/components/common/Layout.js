


import React from 'react';
import Sidebar from './Sidebar';
import TopBar from './TopBar';

export default function Layout({ children }) {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg)' }}>
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }} className="main-content">
        <TopBar />
        <main style={{ flex: 1, padding: '24px 20px', marginTop: 56, minWidth: 0 }} className="page-padding">
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            {children}
          </div>
        </main>
      </div>

      <style>{`
        @media (min-width: 769px) {
          .main-content {
            margin-left: 240px !important;
          }
        }
        @media (max-width: 768px) {
          .main-content {
            margin-left: 0 !important;
          }
          main {
            padding: 16px !important;
            margin-top: 56px !important;
          }
        }
      `}</style>
    </div>
  );
}

