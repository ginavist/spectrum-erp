'use client';

import React, { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import { useRouter } from 'next/navigation';

export default function RegisterVehicle() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    make: '',
    model: '',
    year: new Date().getFullYear(),
    vin: '',
    engineConfig: '',
    mileage: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    alert('MACHINERY SUBMITTED FOR SPECTRUM VERIFICATION');
    router.push('/portal');
  };

  return (
    <main style={{ background: 'var(--bg-dark)', minHeight: '100vh', padding: '10rem 2rem 4rem' }}>
      <Navbar />
      
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h1 className="metallic-text" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>ONBOARD <span style={{ color: 'var(--primary-green)' }}>MACHINERY</span></h1>
          <p className="brand-font" style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', letterSpacing: '3px' }}>SPECTRUM FLEET REGISTRATION</p>
        </div>

        <form onSubmit={handleSubmit} className="glass-card" style={{ padding: '3rem', border: '1px solid var(--glass-border)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
            <div>
              <label style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem' }}>MAKE</label>
              <input 
                type="text" 
                placeholder="e.g. TOYOTA" 
                style={{ width: '100%', padding: '0.8rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: 'white' }}
                required
              />
            </div>
            <div>
              <label style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem' }}>MODEL</label>
              <input 
                type="text" 
                placeholder="e.g. PRADO V8" 
                style={{ width: '100%', padding: '0.8rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: 'white' }}
                required
              />
            </div>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem' }}>VIN / CHASSIS NUMBER</label>
            <input 
              type="text" 
              placeholder="17-CHARACTER IDENTIFIER" 
              style={{ width: '100%', padding: '0.8rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: 'white', textTransform: 'uppercase' }}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '3rem' }}>
            <div>
              <label style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem' }}>ENGINE CONFIG</label>
              <select style={{ width: '100%', padding: '0.8rem', background: 'var(--bg-dark)', border: '1px solid var(--glass-border)', color: 'white' }}>
                <option>V8 DIESEL</option>
                <option>V8 PETROL</option>
                <option>INLINE-6</option>
                <option>V6 TURBO</option>
                <option>OTHER</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem' }}>CURRENT MILEAGE</label>
              <input 
                type="number" 
                placeholder="KM" 
                style={{ width: '100%', padding: '0.8rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: 'white' }}
                required
              />
            </div>
          </div>

          <button type="submit" className="btn-primary" style={{ width: '100%', padding: '1.2rem', letterSpacing: '2px' }}>
            REGISTER FOR INSPECTION
          </button>
          
          <button 
            type="button" 
            onClick={() => router.back()}
            style={{ width: '100%', marginTop: '1rem', padding: '1rem', background: 'transparent', color: 'var(--text-secondary)', border: 'none', fontSize: '0.7rem' }}
          >
            CANCEL & RETURN
          </button>
        </form>

        <div style={{ marginTop: '3rem', textAlign: 'center' }}>
          <p style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', fontStyle: 'italic' }}>
            Note: All machinery must undergo a physical VIN verification at our Harare workshop within 48 hours of digital registration.
          </p>
        </div>
      </div>
    </main>
  );
}
