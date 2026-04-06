'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import IntakeForm from '@/components/erp/IntakeForm';

export default function NewClientOnboarding() {
  return (
    <main style={{ minHeight: '100vh', background: 'var(--background-dark)', padding: '2rem' }}>
      {/* HEADER */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '3rem',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
        paddingBottom: '1.5rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ position: 'relative', width: '60px', height: '60px' }}>
            <Image src="/assets/logo_3d.png" alt="SIM Logo" fill style={{ objectFit: 'contain' }} />
          </div>
          <div>
            <h1 className="brand-font" style={{ fontSize: '1.8rem', color: 'white', letterSpacing: '4px', margin: 0 }}>
              NEW CLIENT <span style={{ color: 'var(--primary-green)' }}>ONBOARDING</span>
            </h1>
            <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '0.3rem', textTransform: 'uppercase', letterSpacing: '2px' }}>
              Drive-Sync ERP v2.0 | Front Desk Operational Access
            </p>
          </div>
        </div>
        
        <div style={{ textAlign: 'right' }}>
          <p style={{ fontSize: '0.8rem', color: 'white', fontWeight: 'bold', margin: 0 }}>FORM ADMIN: L. DUBE</p>
          <p style={{ fontSize: '0.6rem', color: 'var(--text-secondary)' }}>SESSION ID: SIM-INTAKE-7742</p>
        </div>
      </div>

      {/* FORM CONTAINER */}
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <IntakeForm />
      </div>

      {/* FOOTER NAV */}
      <div style={{ marginTop: '4rem', textAlign: 'center' }}>
        <Link href="/erp" style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', textDecoration: 'none' }}>
          ← BACK TO CONTROL CENTER
        </Link>
      </div>
    </main>
  );
}
