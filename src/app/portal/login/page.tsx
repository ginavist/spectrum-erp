'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function PortalLogin() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate auth logic
    setTimeout(() => {
      window.location.href = '/portal';
    }, 1500);
  };

  return (
    <main style={{ minHeight: '100vh', background: 'var(--background-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div style={{ width: '100%', maxWidth: '450px' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <Image src="/assets/spectrum_3d_logo.png" alt="Logo" width={80} height={80} style={{ marginBottom: '1.5rem' }} />
          <h1 className="brand-font" style={{ fontSize: '1.5rem', letterSpacing: '6px', color: 'white' }}>MY VEHICLE <span style={{ color: 'var(--primary-green)' }}>HUB</span></h1>
          <p style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '2px' }}>Personal Service & Fleet Records</p>
        </div>

        <div className="glass-card" style={{ padding: '3rem', border: '1px solid var(--glass-border)' }}>
          <form onSubmit={handleLogin}>
            <div className="form-group" style={{ marginBottom: '2rem' }}>
              <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>MEMBER EMAIL</label>
              <input 
                type="email" required value={email} onChange={e => setEmail(e.target.value)}
                placeholder="client@spectrum.co.zw"
                style={{ width: '100%', padding: '1.2rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }}
              />
            </div>

            <div className="form-group" style={{ marginBottom: '2.5rem' }}>
              <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>ACCESS KEY (PIN)</label>
              <input 
                type="password" required placeholder="••••"
                style={{ width: '100%', padding: '1.2rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', letterSpacing: '10px' }}
              />
            </div>

            <button disabled={isLoading} type="submit" className="btn-primary" style={{ width: '100%', padding: '1.2rem' }}>
              {isLoading ? 'VERIFYING GEARS...' : 'ACCESS GLOVEBOX'}
            </button>
          </form>

          <div style={{ marginTop: '3rem', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '2rem' }}>
             <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>NEW TO SPECTRUM IGNITION MOTORS?</p>
            <Link href="/portal/register" className="glass-card" style={{ display: 'block', padding: '1rem', border: '1px solid var(--primary-green)', color: 'var(--primary-green)', textDecoration: 'none', fontWeight: 'bold', fontSize: '0.8rem' }}>
               NEW CLIENT SIGN UP
             </Link>
          </div>
        </div>

        <div style={{ marginTop: '2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <Link href="/portal?guest=true" style={{ fontSize: '0.7rem', color: 'var(--primary-green)', textDecoration: 'none', fontWeight: 'bold' }}>SKIP AND BROWSE SERVICE TIPS</Link>
          <Link href="/" style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textDecoration: 'none' }}>← BACK TO MAIN SHOWROOM</Link>
        </div>

      </div>
    </main>
  );
}
