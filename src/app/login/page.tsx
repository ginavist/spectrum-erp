'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function LoginGateway() {
  return (
    <main style={{ 
      minHeight: '100vh', 
      background: 'var(--background-dark)', 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center',
      padding: '2rem'
    }}>
      {/* 3D LOGO */}
      <div style={{ position: 'relative', width: '120px', height: '120px', marginBottom: '3rem' }}>
        <Image src="/assets/logo_3d.png" alt="Spectrum Logo" fill style={{ objectFit: 'contain' }} />
      </div>

      <h1 className="brand-font" style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'white', letterSpacing: '4px' }}>
        SYSTEM ACCESS <span style={{ color: 'var(--primary-green)' }}>GATEWAY</span>
      </h1>
      <p className="text-secondary" style={{ fontSize: '0.8rem', marginBottom: '4rem' }}>
        SELECT YOUR ACCESS PORTAL TO CONTINUE
      </p>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
        gap: '2.5rem',
        maxWidth: '900px',
        width: '100%'
      }}>
        {/* CUSTOMER PORTAL TILE */}
        <Link href="/portal" style={{ textDecoration: 'none' }}>
          <div className="glass-card login-tile" style={{ 
            padding: '3rem 2rem', 
            textAlign: 'center',
            border: '1px solid var(--glass-border)',
            transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
            cursor: 'pointer',
            height: '100%'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>🌍</div>
            <h2 className="brand-font" style={{ fontSize: '1.2rem', color: 'white', marginBottom: '1rem' }}>CLIENT HUB</h2>
            <p className="text-secondary" style={{ fontSize: '0.75rem', lineHeight: '1.6' }}>
              Access your Digital Glovebox, track vehicle progress, and settle invoices via EcoCash.
            </p>
            <div className="hover-indicator" style={{ 
              marginTop: '2rem', 
              fontSize: '0.7rem', 
              fontWeight: 'bold', 
              color: 'var(--primary-green)',
              textTransform: 'uppercase',
              letterSpacing: '2px'
            }}>
              Enter Transparency Portal →
            </div>
          </div>
        </Link>

        {/* STAFF/ADMIN PORTAL TILE */}
        <Link href="/erp" style={{ textDecoration: 'none' }}>
          <div className="glass-card login-tile-admin" style={{ 
            padding: '3rem 2rem', 
            textAlign: 'center',
            border: '1px solid var(--glass-border)',
            transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
            cursor: 'pointer',
            height: '100%'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>⚙️</div>
            <h2 className="brand-font" style={{ fontSize: '1.2rem', color: 'white', marginBottom: '1rem' }}>STAFF ERP</h2>
            <p className="text-secondary" style={{ fontSize: '0.75rem', lineHeight: '1.6' }}>
              Internal control center for SOS Dispatch, active engine overhauls, and inventory monitoring.
            </p>
            <div className="hover-indicator" style={{ 
              marginTop: '2rem', 
              fontSize: '0.7rem', 
              fontWeight: 'bold', 
              color: 'var(--accent-red)',
              textTransform: 'uppercase',
              letterSpacing: '2px'
            }}>
              Access Admin Dashboard →
            </div>
          </div>
        </Link>
      </div>

      <style jsx>{`
        .login-tile:hover {
          transform: translateY(-10px);
          border-color: var(--primary-green);
          box-shadow: 0 20px 40px rgba(0, 100, 0, 0.2);
        }
        .login-tile-admin:hover {
          transform: translateY(-10px);
          border-color: var(--accent-red);
          box-shadow: 0 20px 40px rgba(255, 0, 0, 0.1);
        }
        .login-tile:hover .hover-indicator,
        .login-tile-admin:hover .hover-indicator {
          letter-spacing: 4px;
          transition: letter-spacing 0.3s ease;
        }
      `}</style>

      <Link href="/" style={{ marginTop: '4rem', color: 'var(--text-secondary)', fontSize: '0.8rem', textDecoration: 'none' }}>
        ← BACK TO SHOWROOM
      </Link>
    </main>
  );
}
