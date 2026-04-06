'use client';

import React, { useState } from 'react';
import Navbar from '@/components/layout/Navbar';

const SERVICES = [
  { id: 'MAINTENANCE', label: 'ROUTINE MAINTENANCE', icon: '🛠️' },
  { id: '4X4_CARE', label: '4X4 SPECIALIST CARE', icon: '🏔️' },
  { id: 'DIAGNOSTICS', label: 'DIAGNOSTICS', icon: '💻' },
  { id: 'OVERHAUL', label: 'V8/ENGINE OVERHAUL', icon: '🔥' },
];

export default function BookingPage() {
  const [selectedService, setSelectedService] = useState('');
  const [date, setDate] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Navbar />
      <div style={{ maxWidth: '800px', margin: '4rem auto', padding: '2rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h1 className="metallic-text" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>RESERVE YOUR SLOT</h1>
          <p className="text-secondary">Select your specialist service and preferred date. Our team will confirm within 2 hours.</p>
        </div>

        {submitted ? (
          <div className="glass-card" style={{ textAlign: 'center', padding: '4rem' }}>
            <h2 className="metallic-text" style={{ color: 'var(--primary-green)', marginBottom: '1rem' }}>BOOKING REQUESTED</h2>
            <p className="text-secondary">Your request for {selectedService} on {date} has been sent to our Master Technicians.</p>
            <button 
              onClick={() => setSubmitted(false)}
              className="btn-primary" 
              style={{ marginTop: '2rem' }}
            >
              BOOK ANOTHER
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div>
              <label className="brand-font" style={{ fontSize: '0.8rem', display: 'block', marginBottom: '1rem', color: 'var(--primary-green)' }}>
                1. SELECT SERVICE
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
                {SERVICES.map((s) => (
                  <div 
                    key={s.id}
                    onClick={() => setSelectedService(s.id)}
                    style={{ 
                      padding: '1.5rem', 
                      borderRadius: '12px', 
                      border: `1px solid ${selectedService === s.id ? 'var(--primary-green)' : 'var(--glass-border)'}`,
                      background: selectedService === s.id ? 'rgba(0, 100, 0, 0.1)' : 'transparent',
                      cursor: 'pointer',
                      textAlign: 'center',
                      transition: 'var(--transition-smooth)'
                    }}
                  >
                    <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{s.icon}</div>
                    <div style={{ fontSize: '0.7rem', fontWeight: 'bold', color: selectedService === s.id ? 'white' : 'var(--text-secondary)' }}>
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
              <div>
                <label className="brand-font" style={{ fontSize: '0.8rem', display: 'block', marginBottom: '1rem', color: 'var(--primary-green)' }}>
                  2. PREFERRED DATE
                </label>
                <input 
                  type="date" 
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  style={{ 
                    width: '100%', 
                    padding: '1rem', 
                    background: 'var(--surface-dark)', 
                    border: '1px solid var(--glass-border)', 
                    borderRadius: '8px',
                    color: 'white',
                    fontFamily: 'inherit'
                  }} 
                />
              </div>
              <div>
                <label className="brand-font" style={{ fontSize: '0.8rem', display: 'block', marginBottom: '1rem', color: 'var(--primary-green)' }}>
                  3. VEHICLE VIN
                </label>
                <input 
                  type="text" 
                  placeholder="Optional for quick start"
                  style={{ 
                    width: '100%', 
                    padding: '1rem', 
                    background: 'var(--surface-dark)', 
                    border: '1px solid var(--glass-border)', 
                    borderRadius: '8px',
                    color: 'white',
                    fontFamily: 'inherit'
                  }} 
                />
              </div>
            </div>

            <div>
              <label className="brand-font" style={{ fontSize: '0.8rem', display: 'block', marginBottom: '1rem', color: 'var(--primary-green)' }}>
                4. NOTES / SYMPTOMS
              </label>
              <textarea 
                rows={4}
                placeholder="Describe your engine noise, suspension issues, etc."
                style={{ 
                  width: '100%', 
                  padding: '1rem', 
                  background: 'var(--surface-dark)', 
                  border: '1px solid var(--glass-border)', 
                  borderRadius: '8px',
                  color: 'white',
                  fontFamily: 'inherit',
                  resize: 'none'
                }} 
              />
            </div>

            <button 
              type="submit" 
              className="btn-primary" 
              disabled={!selectedService}
              style={{ width: '100%', padding: '1.5rem', opacity: !selectedService ? 0.5 : 1 }}
            >
              CONFIRM BOOKING REQUEST
            </button>
          </form>
        )}
      </div>
    </>
  );
}
