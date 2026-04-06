'use client';

import React, { useEffect, useState } from 'react';
import { exportToExcel } from '@/utils/exportUtils';

export default function FleetPage() {
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchFleet = async () => {
      try {
        const resp = await fetch('/api/erp/fleet');
        const data = await resp.json();
        setVehicles(data);
      } catch (err) {
        console.error('Failed to fetch fleet', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchFleet();
  }, []);

  const handleExportRegistry = () => {
    if (!vehicles) return;
    
    // Human-readable labels for the machinery registry
    const registryData = vehicles.map(v => ({
      'Registry ID': v.vin.slice(-5).toUpperCase(),
      'VIN Number': v.vin,
      'Manufacturer': v.make,
      'Model': v.model,
      'Production Year': v.year,
      'Engine Spec': v.engineNumber || 'V8 STANDARD',
      'Client Owner': v.owner.name,
      'Owner Type': v.owner.type,
      'Last Workshop Status': v.jobCards[0]?.status || 'IDLE'
    }));

    exportToExcel(registryData, `SPECTRUM_FLEET_REGISTRY_${new Date().toLocaleDateString('en-GB')}`);
  };

  return (
    <div style={{ padding: '0 1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <div>
          <h1 className="metallic-text" style={{ fontSize: '2.5rem', marginBottom: '0.2rem' }}>MACHINERY HUB</h1>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>TOTAL FLEET OVERSIGHT | CLIENT VEHICLE REGISTRY</p>
        </div>
        
        <button 
          onClick={handleExportRegistry}
          className="glass-card" 
          style={{ 
            padding: '0.8rem 2rem', 
            background: 'rgba(255,255,255,0.05)', 
            border: '1px solid var(--glass-border)', 
            color: 'var(--primary-green)',
            fontWeight: 'bold',
            fontSize: '0.8rem',
            cursor: 'pointer'
          }}
        >
          ↓ EXCEL REGISTRY EXPORT
        </button>
      </div>

      <div className="glass-card" style={{ padding: '2rem' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <th style={{ padding: '1rem', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>REG/VIN</th>
                <th style={{ padding: '1rem', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>MACHINERY</th>
                <th style={{ padding: '1rem', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>CLIENT OWNER</th>
                <th style={{ padding: '1rem', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>LATEST STATUS</th>
                <th style={{ padding: '1rem', fontSize: '0.7rem', color: 'var(--text-secondary)', textAlign: 'right' }}>ENGINE TYPE</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={5} style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>SCANNING FLEET...</td>
                </tr>
              ) : vehicles.length === 0 ? (
                <tr>
                  <td colSpan={5} style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>NO REGISTERED MACHINERY FOUND.</td>
                </tr>
              ) : (
                vehicles.map((v) => (
                  <tr key={v.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
                    <td style={{ padding: '1.2rem 1rem' }}>
                      <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--primary-green)' }}>{v.vin.slice(-5).toUpperCase()}</div>
                      <div style={{ fontSize: '0.6rem', color: 'var(--text-secondary)' }}>{v.vin}</div>
                    </td>
                    <td style={{ padding: '1.2rem 1rem' }}>
                      <div style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>{v.make} {v.model}</div>
                      <div style={{ fontSize: '0.65rem', color: 'white' }}>{v.year} EDITION</div>
                    </td>
                    <td style={{ padding: '1.2rem 1rem' }}>
                      <div style={{ fontSize: '0.8rem' }}>{v.owner.name}</div>
                      <div style={{ fontSize: '0.6rem', color: 'var(--primary-green)' }}>{v.owner.type} PROFILE</div>
                    </td>
                    <td style={{ padding: '1.2rem 1rem' }}>
                      <div style={{ fontSize: '0.75rem', color: 'white' }}>{v.jobCards[0]?.status || 'IDLE'}</div>
                      <div style={{ fontSize: '0.6rem', color: 'var(--text-secondary)' }}>Last Activity: {v.jobCards[0] ? new Date(v.jobCards[0].updatedAt).toLocaleDateString() : 'None'}</div>
                    </td>
                    <td style={{ padding: '1.2rem 1rem', textAlign: 'right', fontSize: '0.8rem', fontWeight: 'bold' }}>
                      {v.engineNumber || 'V8 STANDARD'}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
