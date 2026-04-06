'use client';

import React, { useEffect, useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Link from 'next/link';

export default function ProfileSettings() {
  const [userData, setUserData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const resp = await fetch('/api/portal/profile');
        const data = await resp.json();
        setUserData(data);
      } catch (err) {
        console.error('Failed to load profile', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProfile();
  }, []);

  return (
    <>
      <Navbar />
      <main style={{ padding: '8rem 2rem 4rem', maxWidth: '800px', margin: '0 auto' }}>
        <div style={{ marginBottom: '4rem' }}>
          <Link href="/portal" style={{ fontSize: '0.8rem', color: 'var(--primary-green)', textDecoration: 'none' }}>← BACK TO HUB</Link>
          <h1 className="metallic-text" style={{ fontSize: '2.5rem', marginTop: '1rem', marginBottom: '0.5rem' }}>MY PROFILE</h1>
          <p className="brand-font" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', letterSpacing: '4px' }}>IDENTITY & FLEET SETTINGS</p>
        </div>

        <div className="glass-card" style={{ padding: '3rem', border: '1px solid rgba(255,255,255,0.05)' }}>
          <form style={{ display: 'grid', gap: '2.5rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>FULL NAME / COMPANY</label>
                <input 
                  type="text" defaultValue={userData?.name}
                  style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>PRIMARY EMAIL</label>
                <input 
                  type="email" defaultValue={userData?.email} disabled
                  style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text-secondary)' }}
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>WHATSAPP / MOBILE NUMBER</label>
              <input 
                type="text" defaultValue={userData?.phone}
                style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>PHYSICAL ADDRESS (FOR SOS/TOWING)</label>
              <textarea 
                defaultValue={userData?.address}
                style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', minHeight: '100px' }}
              />
            </div>

            {userData?.type === 'COMPANY' && (
              <div className="glass-card" style={{ padding: '2rem', border: '1px dashed rgba(255,255,255,0.1)' }}>
                <h3 className="brand-font" style={{ fontSize: '0.7rem', marginBottom: '1.5rem', color: 'var(--primary-green)' }}>CORPORATE FOCAL POINTS</h3>
                {userData.contacts?.map((c: any, i: number) => (
                  <div key={i} style={{ fontSize: '0.8rem', color: 'white', marginBottom: '0.5rem' }}>
                    <strong>{c.name}</strong> — {c.role} ({c.phone})
                  </div>
                ))}
              </div>
            )}

            <button type="button" className="btn-primary" style={{ padding: '1.2rem', width: '200px' }}>UPDATE IDENTITY</button>
          </form>
        </div>

        <div style={{ marginTop: '3rem', padding: '2rem', border: '1px solid var(--accent-red)', borderRadius: '4px', background: 'rgba(255,0,0,0.02)' }}>
          <h3 className="brand-font" style={{ fontSize: '0.7rem', color: 'var(--accent-red)', marginBottom: '1rem' }}>SENSITIVE ACTIONS</h3>
          <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Requesting a full account deletion will purge all fleet history and financial records.</p>
          <button style={{ background: 'none', border: '1px solid var(--accent-red)', color: 'var(--accent-red)', padding: '0.5rem 1rem', fontSize: '0.6rem', cursor: 'pointer' }}>REQUEST ACCOUNT PURGE</button>
        </div>
      </main>
      <footer style={{ padding: '4rem 2rem', textAlign: 'center', borderTop: '1px solid var(--glass-border)' }}>
        <p className="text-secondary" style={{ fontSize: '0.7rem' }}>© 2026 SPECTRUM IGNITION MOTORS | SECURE PORTAL GATEWAY</p>
      </footer>
    </>
  );
}
