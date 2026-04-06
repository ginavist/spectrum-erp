'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function PortalRegister() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    clientType: 'INDIVIDUAL' as 'INDIVIDUAL' | 'COMPANY',
    vin: '',
    make: '',
    model: '',
    year: '2024',
    engineConfig: 'V8 Diesel',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [msg, setMsg] = useState('');

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMsg('');

    try {
      const resp = await fetch('/api/portal/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await resp.json();
      if (resp.ok) {
        setStep(3); // Success
      } else {
        setMsg('❌ REGISTRATION FAILED: ' + data.error);
      }
    } catch (err) {
      setMsg('❌ SYSTEM OFFLINE: PLEASE TRY AGAIN LATER.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main style={{ minHeight: '100vh', background: 'var(--background-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div style={{ width: '100%', maxWidth: '600px' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <Image src="/assets/spectrum_3d_logo.png" alt="Logo" width={100} height={100} style={{ marginBottom: '1rem' }} />
          <h1 className="brand-font" style={{ fontSize: '1.8rem', letterSpacing: '8px', color: 'white' }}>DRIVE-SYNC <span style={{ color: 'var(--primary-green)' }}>PORTAL</span></h1>
          <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '2px' }}>Initialize Your Fleet Membership</p>
        </div>

        <div className="glass-card" style={{ padding: '3rem', position: 'relative' }}>
          
          {step === 1 && (
            <div>
              <h2 className="brand-font" style={{ fontSize: '0.9rem', color: 'var(--primary-green)', marginBottom: '2rem' }}>01 / PROFILE SETUP</h2>
              <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                <button onClick={() => setFormData({...formData, clientType: 'INDIVIDUAL'})} style={{ flex: 1, padding: '0.8rem', background: formData.clientType === 'INDIVIDUAL' ? 'var(--primary-green)' : 'rgba(255,255,255,0.05)', border: 'none', color: 'white', cursor: 'pointer' }}>INDIVIDUAL</button>
                <button onClick={() => setFormData({...formData, clientType: 'COMPANY'})} style={{ flex: 1, padding: '0.8rem', background: formData.clientType === 'COMPANY' ? 'var(--primary-green)' : 'rgba(255,255,255,0.05)', border: 'none', color: 'white', cursor: 'pointer' }}>COMPANY</button>
              </div>

              <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontSize: '0.6rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>{formData.clientType === 'COMPANY' ? 'COMPANY NAME' : 'FULL NAME'}</label>
                <input type="text" required value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})} style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }} />
              </div>

              <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontSize: '0.6rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>WHATSAPP NUMBER</label>
                <input type="tel" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} placeholder="+263..." style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }} />
              </div>

              <div className="form-group" style={{ marginBottom: '2rem' }}>
                <label style={{ display: 'block', fontSize: '0.6rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>EMAIL ADDRESS</label>
                <input type="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} placeholder="membership@client.com" style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }} />
              </div>

              <button onClick={() => setStep(2)} className="btn-primary" style={{ width: '100%', padding: '1.2rem' }}>NEXT: ADD VEHICLE</button>
            </div>
          )}

          {step === 2 && (
            <form onSubmit={handleRegister}>
              <h2 className="brand-font" style={{ fontSize: '0.9rem', color: 'var(--primary-green)', marginBottom: '2rem' }}>02 / INITIAL VEHICLE</h2>
              
              <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontSize: '0.6rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>VIN (VEHICLE ID NUMBER)</label>
                <input type="text" required value={formData.vin} onChange={e => setFormData({...formData, vin: e.target.value})} placeholder="UNIQUE MACHINERY ID" style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
                <div className="form-group">
                  <label style={{ display: 'block', fontSize: '0.6rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>MAKE / MODEL</label>
                  <input type="text" required value={formData.make} onChange={e => setFormData({...formData, make: e.target.value})} placeholder="e.g. LAND ROVER" style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }} />
                </div>
                <div className="form-group">
                  <label style={{ display: 'block', fontSize: '0.6rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>ENGINE</label>
                  <select value={formData.engineConfig} onChange={e => setFormData({...formData, engineConfig: e.target.value})} style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }}>
                    <option value="V8 Diesel">V8 DIESEL</option>
                    <option value="Inline-6 Petrol">I6 PETROL</option>
                    <option value="V6 Turbo">V6 TURBO</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <button type="button" onClick={() => setStep(1)} className="glass-card" style={{ flex: 1, padding: '1.2rem', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }}>BACK</button>
                <button type="submit" disabled={isSubmitting} className="btn-primary" style={{ flex: 2, padding: '1.2rem' }}>
                  {isSubmitting ? 'VERIFYING...' : 'COMPLETE REGISTRATION'}
                </button>
              </div>
            </form>
          )}

          {step === 3 && (
            <div style={{ textAlign: 'center', padding: '2rem 0' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>⚡</div>
              <h2 className="brand-font" style={{ fontSize: '1.2rem', color: 'var(--primary-green)', marginBottom: '1rem' }}>MEMBERSHIP INITIALIZED</h2>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '2rem' }}>A WhatsApp verification link has been sent to your primary number. Once verified, you can access your Digital Glovebox.</p>
              <Link href="/portal" className="btn-primary" style={{ display: 'inline-block', padding: '1rem 2rem', textDecoration: 'none' }}>ENTER PORTAL</Link>
            </div>
          )}

          {msg && <p style={{ marginTop: '2rem', textAlign: 'center', color: 'var(--accent-red)', fontSize: '0.7rem' }}>{msg}</p>}

        </div>

        <div style={{ marginTop: '2rem', textAlign: 'center' }}>
          <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>ALREADY A MEMBER? <Link href="/portal/login" style={{ color: 'white', fontWeight: 'bold' }}>SIGN IN</Link></p>
        </div>

      </div>
    </main>
  );
}
