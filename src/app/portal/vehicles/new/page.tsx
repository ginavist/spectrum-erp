'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function ClientAddVehicle() {
  const [formData, setFormData] = useState({
    vin: '',
    make: '',
    model: '',
    year: '',
    engineConfig: 'V8 Diesel',
    mileage: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [msg, setMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMsg('');

    try {
      // Simulate submission of new vehicle for logged in client
      const resp = await fetch('/api/erp/onboard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          email: 'client@spectrum.co.zw', // Mock current user
          fullName: 'K. Mutasa',
          primaryConcern: 'Self-Registered via Portal',
          requestedServices: []
        }),
      });

      const data = await resp.json();
      if (resp.ok) {
        setMsg('✅ VEHICLE REGISTERED. OUR FRONT DESK WILL VERIFY UPON ARRIVAL.');
      } else {
        setMsg('❌ ERROR: ' + data.error);
      }
    } catch (err) {
      setMsg('❌ SYSTEM ERROR: ' + String(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main style={{ minHeight: '100vh', background: 'var(--background-dark)', padding: '2rem' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 className="brand-font" style={{ fontSize: '1.5rem', color: 'white', marginBottom: '2rem', letterSpacing: '4px' }}>
          ADD VEHICLE TO <span style={{ color: 'var(--primary-green)' }}>MY FLEET</span>
        </h1>

        <div className="glass-card" style={{ padding: '2rem', border: '1px solid rgba(255,255,255,0.1)' }}>
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '2rem' }}>
              <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>VIN (VEHICLE ID NUMBER)</label>
              <input 
                type="text" required value={formData.vin}
                onChange={e => setFormData({...formData, vin: e.target.value})}
                placeholder="PROVE YOUR VEHICLE'S IDENTITY"
                style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>MAKE / MODEL</label>
                <input type="text" required value={formData.make} onChange={e => setFormData({...formData, make: e.target.value})} style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>ENGINE CONFIG</label>
                <select value={formData.engineConfig} onChange={e => setFormData({...formData, engineConfig: e.target.value})} style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }}>
                  <option value="V8 Diesel">V8 Diesel</option>
                  <option value="Inline-6 Petrol">Inline-6 Petrol</option>
                  <option value="V6 Turbo">V6 Turbo</option>
                </select>
              </div>
            </div>

            <button disabled={isSubmitting} type="submit" className="btn-primary" style={{ width: '100%', padding: '1.2rem' }}>
              {isSubmitting ? 'VERIFYING...' : 'REGISTER VEHICLE'}
            </button>
          </form>

          {msg && <p style={{ marginTop: '2rem', textAlign: 'center', color: msg.includes('❌') ? 'var(--accent-red)' : 'var(--primary-green)', fontSize: '0.8rem' }}>{msg}</p>}
        </div>

        <div style={{ marginTop: '2rem', textAlign: 'center' }}>
          <Link href="/portal" style={{ color: 'var(--text-secondary)', fontSize: '0.7rem', textDecoration: 'none' }}>
            ← BACK TO MY PORTAL
          </Link>
        </div>
      </div>
    </main>
  );
}
