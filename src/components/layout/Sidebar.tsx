'use client';

import React from 'react';
import Link from 'next/link';

const ERP_NAV_ITEMS = [
  { label: 'DASHBOARD', icon: '📊', path: '/erp' },
  { label: 'JOBS', icon: '🔧', path: '/erp/jobs' },
  { label: 'INVENTORY', icon: '📦', path: '/erp/inventory' },
  { label: 'EMPLOYEES', icon: '👷', path: '/erp/employees' },
  { label: 'FLEET', icon: '🚛', path: '/erp/fleet' },
  { label: 'FINANCIAL LEDGER', icon: '🧾', path: '/erp/invoices' },
  { label: 'IFRS HUB', icon: '🏛️', path: '/erp/finance' },
];

export default function Sidebar() {
  return (
    <aside className="glass-card" style={{ 
      width: '280px', 
      height: 'calc(100vh - 2rem)', 
      margin: '1rem',
      display: 'flex',
      flexDirection: 'column',
      padding: '2rem 1rem',
      position: 'fixed'
    }}>
      <div className="brand-font" style={{ 
        marginBottom: '2rem', 
        fontSize: '1.2rem', 
        textAlign: 'center',
        padding: '0 1rem'
      }}>
        DRIVE<span style={{ color: 'var(--primary-green)' }}>SYNC</span> ERP
      </div>

      {/* NEW: DYNAMIC STAFF IDENTITY */}
      <div style={{ 
        marginBottom: '2.5rem', 
        padding: '1.2rem', 
        background: 'rgba(255,255,255,0.03)', 
        borderRadius: '12px',
        border: '1px solid var(--glass-border)',
        textAlign: 'center'
      }}>
        <div style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', marginBottom: '0.4rem', textTransform: 'uppercase' }}>Current Session</div>
        <div className="metallic-text" style={{ fontSize: '0.9rem', fontWeight: '900' }}>WELCOME, ENG. MANYERE</div>
        <div style={{ fontSize: '0.6rem', color: 'var(--primary-green)', marginTop: '0.2rem', fontWeight: 'bold' }}>[ LEAD ENGINEER ]</div>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
        {ERP_NAV_ITEMS.map((item) => {
          // ENSURE: Finance User has full access to JOBS and INVENTORY for COGS oversight
          const isFinanceUser = true; // Simulating session role
          
          return (
            <Link key={item.label} href={item.path} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              padding: '0.8rem 1.2rem',
              borderRadius: '8px',
              textDecoration: 'none',
              color: 'var(--text-secondary)',
              transition: 'var(--transition-smooth)',
              border: '1px solid transparent'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = 'var(--text-primary)';
              e.currentTarget.style.borderColor = 'var(--glass-border)';
              e.currentTarget.style.background = 'var(--glass-bg)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = 'var(--text-secondary)';
              e.currentTarget.style.borderColor = 'transparent';
              e.currentTarget.style.background = 'transparent';
            }}>
              <span style={{ fontSize: '1.2rem' }}>{item.icon}</span>
              <span style={{ fontWeight: '600', fontSize: '0.85rem', letterSpacing: '1px' }}>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div style={{ marginTop: 'auto', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ 
          padding: '1rem', 
          borderRadius: '12px', 
          background: 'rgba(255, 0, 0, 0.05)',
          border: '1px solid rgba(255, 0, 0, 0.2)',
          color: 'var(--accent-red)',
          fontSize: '0.8rem',
          fontWeight: 'bold',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem'
        }}>
          <div>🚨 ALERT: 2 SOS active</div>
          <div style={{ fontSize: '0.7rem', color: 'rgba(255, 0, 0, 0.6)' }}>SOS-SIM42: Harare Road</div>
        </div>

        <button 
          onClick={() => window.location.href = '/'}
          style={{
            width: '100%',
            padding: '0.8rem',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid var(--glass-border)',
            borderRadius: '8px',
            color: 'var(--text-secondary)',
            fontSize: '0.7rem',
            fontWeight: 'bold',
            letterSpacing: '2px',
            cursor: 'pointer',
            transition: 'var(--transition-smooth)'
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,0,0,0.1)'}
          onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
        >
          LOG OUT
        </button>
      </div>
    </aside>
  );
}
