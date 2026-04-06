'use client';

import React from 'react';

const MOCK_SOS = [
  { id: 'SOS-001', client: 'Broken V8', location: 'Willowvale Rd', eta: '14 mins', status: 'DISPATCHED' },
  { id: 'SOS-002', client: 'Jeep Overheat', location: 'Samora Machel Ave', eta: '22 mins', status: 'PENDING' },
];

export default function SOSDispatch() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(400px, 1fr) 350px', gap: '2rem', marginBottom: '3rem' }}>
      {/* Harare Map Simulation */}
      <div className="glass-card" style={{ 
        height: '400px', 
        position: 'relative', 
        background: '#0a0d0a',
        padding: '0.5rem',
        border: '1px solid var(--primary-green)'
      }}>
        <div style={{ position: 'absolute', top: '1rem', left: '1rem', zIndex: 1, color: 'var(--primary-green)', fontSize: '0.7rem' }}>
          LIVE HARARE RECOVERY TRACKING
        </div>
        <div style={{ 
          width: '100%', 
          height: '100%', 
          background: 'repeating-linear-gradient(90deg, transparent, transparent 19px, rgba(0, 100, 0, 0.1) 20px), repeating-linear-gradient(0deg, transparent, transparent 19px, rgba(0, 100, 0, 0.1) 20px)',
          position: 'relative'
        }}>
          {/* Simulated Tow Truck Icon */}
          <div style={{ 
            position: 'absolute', 
            top: '40%', 
            left: '60%', 
            width: '40px', 
            height: '40px', 
            background: 'var(--accent-red)', 
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 20px var(--accent-red)'
          }}>
            🚛
          </div>
          <div style={{ position: 'absolute', top: '40%', left: '40%', color: 'var(--primary-green)', fontSize: '1rem' }}>📍</div>
        </div>
      </div>

      {/* SOS List */}
      <div className="glass-card" style={{ padding: '2rem' }}>
        <h3 className="brand-font" style={{ fontSize: '1rem', color: 'var(--accent-red)', marginBottom: '1.5rem' }}>ACTIVE SOS REQUESTS</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {MOCK_SOS.map(sos => (
            <div key={sos.id} style={{ 
              padding: '1rem', 
              border: '1px solid var(--glass-border)', 
              borderRadius: '8px',
              background: 'rgba(255,0,0,0.05)' 
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span className="brand-font" style={{ fontSize: '0.7rem', color: 'var(--accent-red)' }}>{sos.id}</span>
                <span style={{ fontSize: '0.6rem', color: 'white', background: 'var(--accent-red)', padding: '2px 6px', borderRadius: '4px' }}>{sos.status}</span>
              </div>
              <div style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>{sos.client}</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Location: {sos.location}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--primary-green)', marginTop: '0.5rem' }}>ETA: {sos.eta}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
