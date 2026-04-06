'use client';

import React from 'react';

interface KPIProps {
  loading?: boolean;
  stats?: {
    activeJobs: number;
    pendingQuotes: number;
    inventoryAlerts: number;
    inventoryLabel: string;
  }
}

export default function KPIGrid({ stats, loading }: KPIProps) {
  const data = stats || {
    activeJobs: 0,
    pendingQuotes: 0,
    inventoryAlerts: 0,
    inventoryLabel: 'Connecting to Live Data...'
  };

  return (
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
      gap: '1.5rem',
      marginBottom: '3rem'
    }}>
      <div className={`glass-card ${loading ? 'loading-pulse' : ''}`} style={{ padding: '2rem', borderLeft: '4px solid var(--primary-green)' }}>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>ACTIVE WORKSHOP JOBS</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ fontSize: '2.5rem', fontWeight: '900', color: loading ? 'transparent' : 'white', background: loading ? 'rgba(255,255,255,0.05)' : 'none', borderRadius: '4px', minWidth: '40px' }}>{data.activeJobs}</div>
          <div className="pulse-dot" style={{ width: '12px', height: '12px', background: 'var(--primary-green)' }}></div>
        </div>
        <div style={{ fontSize: '0.65rem', color: 'var(--primary-green)', marginTop: '0.5rem', fontWeight: 'bold' }}>
          ENGINE OVERHAULS & DIAGNOSTICS ACTIVE
        </div>
      </div>

      <div className={`glass-card ${loading ? 'loading-pulse' : ''}`} style={{ padding: '2rem', borderLeft: '4px solid var(--accent-red)' }}>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>CRITICAL STOCK ALERTS</div>
        <div style={{ fontSize: '2.5rem', fontWeight: '900', color: loading ? 'transparent' : 'var(--accent-red)', background: loading ? 'rgba(255,255,255,0.05)' : 'none', borderRadius: '4px', minWidth: '40px' }}>{data.inventoryAlerts}</div>
        <div style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
          {loading ? 'ANALYZING LAYERS...' : data.inventoryLabel}
        </div>
      </div>

      <div className={`glass-card ${loading ? 'loading-pulse' : ''}`} style={{ padding: '2rem', borderLeft: '4px solid #f39c12' }}>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>PENDING INTAKE QUOTES</div>
        <div style={{ fontSize: '2.5rem', fontWeight: '900', color: loading ? 'transparent' : 'white', background: loading ? 'rgba(255,255,255,0.05)' : 'none', borderRadius: '4px', minWidth: '40px' }}>{data.pendingQuotes}</div>
        <div style={{ fontSize: '0.65rem', color: '#f39c12', marginTop: '0.5rem', fontWeight: 'bold' }}>
          AWAITING CLIENT SERVICE APPROVAL
        </div>
      </div>

      <style jsx>{`
        .loading-pulse {
          position: relative;
          overflow: hidden;
        }
        .loading-pulse::after {
          content: "";
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent);
          animation: loading 1.5s infinite;
        }
        @keyframes loading {
          0% { left: -100%; }
          100% { left: 100%; }
        }
        .pulse-dot {
          border-radius: 50%;
          box-shadow: 0 0 10px var(--primary-green);
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.5); opacity: 0.5; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
