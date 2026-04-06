'use client';

import React from 'react';
import { useRouter } from 'next/navigation';

interface FleetProps {
  vehicles?: {
    id: string;
    vehicle: string;
    status: string;
    progress: number;
    cost: string;
  }[]
  isCorporate?: boolean;
}

export default function FleetDashboard({ vehicles, isCorporate }: FleetProps) {
  const router = useRouter();
  const data = vehicles || [];
  
  const inProgress = data.filter(v => v.status !== 'READY');
  const finished = data.filter(v => v.status === 'READY');

  const renderSection = (title: string, list: any[], color: string) => (
    <div style={{ marginBottom: '2rem' }}>
      <div className="brand-font" style={{ fontSize: '0.7rem', color, marginBottom: '1.2rem', letterSpacing: '2px' }}>{title} ({list.length})</div>
      <div style={{ display: 'grid', gap: '1rem' }}>
        {list.map(v => (
          <div key={v.id} className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '2rem' }}>
            <div style={{ width: '80px', fontSize: '0.7rem', color: 'var(--primary-green)', fontWeight: 'bold' }}>{v.id}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>{v.vehicle}</div>
              <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', marginTop: '0.8rem' }}>
                <div style={{ width: `${v.progress}%`, height: '100%', background: v.status === 'READY' ? 'var(--primary-green)' : 'var(--accent-red)', transition: 'width 1s ease' }} />
              </div>
            </div>
            <div style={{ width: '100px', textAlign: 'right' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>{v.cost}</div>
              <div style={{ fontSize: '0.6rem', color: v.status === 'READY' ? 'var(--primary-green)' : 'var(--text-secondary)' }}>{v.status}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div style={{ padding: '2rem 1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <h3 className="brand-font" style={{ fontSize: '1rem', color: 'var(--primary-green)' }}>
          {isCorporate ? 'CORPORATE FLEET TRACKER' : 'MY VEHICLE REPAIR STATUS'}
        </h3>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button 
            className="btn-primary" 
            style={{ fontSize: '0.65rem' }}
            onClick={() => router.push('/portal/fleet/register')}
          >
            + REGISTER VEHICLE
          </button>
          {isCorporate && (
            <button className="btn-primary" style={{ fontSize: '0.65rem' }}>CONSOLIDATED BILLING</button>
          )}
        </div>
      </div>

      {inProgress.length > 0 && renderSection('ACTIVE IN WORKSHOP', inProgress, 'var(--accent-red)')}
      {finished.length > 0 && renderSection('FINISHED / READY FOR PICKUP', finished, 'var(--primary-green)')}

      {data.length === 0 && (
        <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textAlign: 'center', padding: '2rem', border: '1px dashed rgba(255,255,255,0.05)' }}>
          NO MACHINERY REGISTERED. ONBOARD YOUR VEHICLE TO START.
        </p>
      )}
    </div>
  );
}
