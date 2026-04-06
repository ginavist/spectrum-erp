'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function ERPLogin() {
  const [authMethod, setAuthMethod] = useState<'KEY' | 'EMAIL'>('KEY');
  const [input, setInput] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulation: Accepting 1234 for key or any email/pass for demo
    if (authMethod === 'KEY' && input === '1234') {
      window.location.href = '/erp';
    } else if (authMethod === 'EMAIL' && input.length > 5 && password.length > 3) {
      window.location.href = '/erp';
    } else {
      alert('INVALID SECURITY CREDENTIALS. CONTACT CTO.');
    }
  };

  return (
    <main style={{ minHeight: '100vh', background: 'var(--background-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div style={{ width: '100%', maxWidth: '450px' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <Image src="/assets/spectrum_3d_logo.png" alt="Logo" width={90} height={90} style={{ marginBottom: '1.5rem', filter: 'grayscale(0.5)' }} />
          <h1 className="brand-font" style={{ fontSize: '1.8rem', letterSpacing: '10px', color: 'white' }}>DRIVE-SYNC <span style={{ color: 'var(--accent-red)' }}>ERP</span></h1>
          <p style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '2px' }}>Staff Terminal Access</p>
        </div>

        <div className="glass-card" style={{ padding: '3rem', borderTop: '4px solid var(--accent-red)' }}>
          
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2.5rem' }}>
            <button 
              onClick={() => setAuthMethod('KEY')} 
              style={{ flex: 1, padding: '0.6rem', background: authMethod === 'KEY' ? 'var(--accent-red)' : 'rgba(255,255,255,0.05)', border: 'none', color: 'white', cursor: 'pointer', fontSize: '0.6rem' }}
            >
              ENGINEER KEY
            </button>
            <button 
              onClick={() => setAuthMethod('EMAIL')} 
              style={{ flex: 1, padding: '0.6rem', background: authMethod === 'EMAIL' ? 'var(--accent-red)' : 'rgba(255,255,255,0.05)', border: 'none', color: 'white', cursor: 'pointer', fontSize: '0.6rem' }}
            >
              EMAIL / PASS
            </button>
          </div>

          <form onSubmit={handleLogin}>
            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                {authMethod === 'KEY' ? 'INTERNAL ENGINEER KEY' : 'EMPLOYEE EMAIL'}
              </label>
              <input 
                type={authMethod === 'KEY' ? 'password' : 'email'} required 
                value={input} onChange={e => setInput(e.target.value)}
                placeholder={authMethod === 'KEY' ? '••••' : 'manyere.e@spectrum.local'}
                style={{ width: '100%', padding: '1.2rem', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', letterSpacing: authMethod === 'KEY' ? '10px' : 'normal' }}
              />
            </div>

            {authMethod === 'EMAIL' && (
              <div className="form-group" style={{ marginBottom: '2rem' }}>
                <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>SECURE PASSWORD</label>
                <input 
                  type="password" required value={password} onChange={e => setPassword(e.target.value)}
                  style={{ width: '100%', padding: '1.2rem', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }}
                />
              </div>
            )}

            <button type="submit" className="glass-card" style={{ width: '100%', padding: '1.2rem', border: '1px solid var(--accent-red)', color: 'white', fontWeight: 'bold', fontSize: '0.9rem', cursor: 'pointer' }}>
              {authMethod === 'KEY' ? 'INITIALIZE FAST SYNC' : 'SECURE SYNC TERMINAL'}
            </button>
          </form>
        </div>

        <div style={{ marginTop: '3rem', textAlign: 'center' }}>
          <Link href="/" style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textDecoration: 'none' }}>← BACK TO MAIN SHOWROOM</Link>
        </div>

      </div>
    </main>
  );
}
