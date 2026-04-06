'use client';

import React from 'react';
import Image from 'next/image';

interface GalleryProps {
  findings?: string;
  jobType?: string;
}

export default function ProcessProofGallery({ findings, jobType }: GalleryProps) {
  return (
    <div style={{ padding: '2rem 1rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <h3 className="brand-font" style={{ fontSize: '1rem', color: 'var(--primary-green)', letterSpacing: '2px' }}>
        PROCESS PROOF: {jobType || 'V8 OVERHAUL'}
      </h3>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        <div className="glass-card" style={{ 
          padding: '0.5rem', 
          borderRadius: '16px', 
          position: 'relative', 
          aspectRatio: '16/9'
        }}>
          <Image src="/assets/repairs.png" alt="Before" fill style={{ objectFit: 'cover', borderRadius: '12px', filter: 'grayscale(1) brightness(0.6)' }} />
          <div style={{ 
            position: 'absolute', 
            top: '1rem', 
            left: '1rem', 
            background: 'rgba(255,0,0,0.8)', 
            padding: '4px 12px', 
            borderRadius: '4px' 
          }}>
            BEFORE
          </div>
        </div>

        <div className="glass-card" style={{ 
          padding: '0.5rem', 
          borderRadius: '16px', 
          position: 'relative', 
          aspectRatio: '16/9',
          border: '1px solid var(--primary-green)'
        }}>
          <Image src="/assets/routine_maintenance.png" alt="After" fill style={{ objectFit: 'cover', borderRadius: '12px' }} />
          <div style={{ 
            position: 'absolute', 
            top: '1rem', 
            left: '1rem', 
            background: 'rgba(0,100,0,0.8)', 
            padding: '4px 12px', 
            borderRadius: '4px' 
          }}>
            AFTER: CLINICAL PRECISION
          </div>
        </div>
      </div>

      <div className="glass-card" style={{ padding: '1.5rem', marginTop: '1rem', borderLeft: '4px solid var(--primary-green)' }}>
        <p className="text-secondary" style={{ fontSize: '0.8rem', lineHeight: '1.6' }}>
          <strong>Transparency Report</strong>: {findings || 'Technician diagnostics in progress. Final workshop findings will be logged here upon 5-stage verification.'}
        </p>
      </div>
    </div>
  );
}
