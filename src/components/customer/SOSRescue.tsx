'use client';

import React, { useState } from 'react';

export default function SOSRescue() {
  const [status, setStatus] = useState<'IDLE' | 'LOCATING' | 'SENT' | 'ERROR'>('IDLE');
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);

  const handleSOS = () => {
    setStatus('LOCATING');
    
    if (!navigator.geolocation) {
      setStatus('ERROR');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setLocation({ lat: latitude, lng: longitude });
        
        // Simulate API call to ERP
        setTimeout(() => {
          setStatus('SENT');
          console.log(`SOS SENT: Lat ${latitude}, Lng ${longitude}`);
        }, 1500);
      },
      () => {
        setStatus('ERROR');
      }
    );
  };

  return (
    <div className="glass-card" style={{ maxWidth: '400px', width: '100%' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h2 className="metallic-text" style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>EMERGENCY RESCUE</h2>
        <p className="text-secondary" style={{ fontSize: '0.8rem' }}>
          One-tap GPS sharing. Our nearest recovery vehicle will be dispatched immediately.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
        <button 
          onClick={handleSOS}
          className="btn-sos" 
          disabled={status === 'LOCATING' || status === 'SENT'}
          style={{ 
            width: '150px', 
            height: '150px', 
            borderRadius: '50%', 
            fontSize: '1.5rem',
            opacity: (status === 'LOCATING' || status === 'SENT') ? 0.7 : 1
          }}
        >
          {status === 'IDLE' && 'SOS'}
          {status === 'LOCATING' && '...'}
          {status === 'SENT' && '✓'}
          {status === 'ERROR' && '!'}
        </button>

        {status === 'LOCATING' && (
          <p className="brand-font" style={{ fontSize: '0.7rem', color: 'var(--primary-green)' }}>
            ACQUIRING SAT-LINK...
          </p>
        )}

        {status === 'SENT' && (
          <div style={{ textAlign: 'center', animation: 'fadeIn 0.5s ease' }}>
            <p className="brand-font" style={{ fontSize: '0.8rem', color: 'var(--primary-green)', marginBottom: '0.5rem' }}>
              RESCUE DISPATCHED
            </p>
            <p className="text-secondary" style={{ fontSize: '0.7rem' }}>
              Reference: SIM-REF-{Math.floor(Math.random() * 10000)}<br />
              ETA: 18 Minutes
            </p>
          </div>
        )}

        {status === 'ERROR' && (
          <p style={{ fontSize: '0.7rem', color: 'var(--accent-red)' }}>
            GPS FAILED. PLEASE CALL +263 77X XXX XXX
          </p>
        )}
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
