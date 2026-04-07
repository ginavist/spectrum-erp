import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  return (
    <nav className="glass-card" style={{ 
      margin: '1rem', 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center',
      padding: '1rem 2rem',
      position: 'sticky',
      top: '1rem',
      zIndex: 100,
      borderRadius: '50px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div style={{ 
          position: 'relative',
          width: '50px', 
          height: '50px',
        }}>
          <Image 
            src="/assets/logo_3d.png" 
            alt="SIM Logo" 
            fill 
            style={{ objectFit: 'contain' }}
          />
        </div>
        <Link href="/" className="brand-font" style={{ fontSize: '1.2rem', fontWeight: '900', color: 'white' }}>
          SPECTRUM <span style={{ color: 'var(--primary-green)' }}>IGNITION</span>
        </Link>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
        <Link href="/portal/login" className="metallic-text" style={{ fontWeight: '600' }}>CLIENT HUB</Link>
        <Link href="/gallery" className="text-secondary" style={{ fontSize: '0.9rem' }}>PROJECTS</Link>
        <Link href="/booking" className="text-secondary" style={{ fontSize: '0.9rem' }}>BOOK SERVICE</Link>
        <Link href="/erp/login" className="brand-font" style={{ fontSize: '0.8rem', color: 'white', textDecoration: 'none', border: '1px solid rgba(255,255,255,0.1)', padding: '5px 15px', borderRadius: '4px' }}>STAFF LOGIN</Link>
        <button className="btn-sos" onClick={() => (window as any).triggerSOSRescue?.()}>SOS</button>
      </div>
    </nav>
  );
}
