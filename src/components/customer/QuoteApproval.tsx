'use client';

import React, { useState } from 'react';

interface QuoteItem {
  id: string;
  description: string;
  category: 'PART' | 'LABOR';
  amount: number;
}

interface QuoteProps {
  jobId: string;
  items?: QuoteItem[];
  total: number;
  specificTerms?: string;
}

export default function QuoteApproval({ jobId, items, total, specificTerms }: QuoteProps) {
  const [isApproved, setIsApproved] = useState(false);
  const [isAgreed, setIsAgreed] = useState(false);

  const mockItems: QuoteItem[] = items || [
    { id: '1', description: 'GUD Oil Filter - 1VD-FTV Specialist', category: 'PART', amount: 85.00 },
    { id: '2', description: 'V8 Overhaul Labor - 5 Stage Process', category: 'LABOR', amount: 450.00 },
    { id: '3', description: 'Engine Spices & Seals', category: 'PART', amount: 120.00 },
  ];

  const totalAmount = mockItems.reduce((sum, item) => sum + item.amount, 0);

  if (isApproved) {
    return (
      <div className="glass-card" style={{ padding: '2rem', border: '1px solid var(--primary-green)', textAlign: 'center' }}>
        <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>✓</div>
        <h3 className="brand-font" style={{ fontSize: '0.8rem', color: 'var(--primary-green)' }}>QUOTE APPROVED</h3>
        <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
          Job #{jobId} is now authorized for workshop entry.
        </p>
      </div>
    );
  }

  return (
    <div className="glass-card" style={{ padding: '2rem' }}>
      <h3 className="brand-font" style={{ fontSize: '0.8rem', marginBottom: '1.5rem', color: 'var(--primary-green)' }}>
        PRE-WORK QUOTE BREAKDOWN [#{jobId}]
      </h3>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', marginBottom: '2rem' }}>
        {mockItems.map((item) => (
          <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', paddingBottom: '0.5rem', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
            <span style={{ color: item.category === 'PART' ? 'var(--text-primary)' : 'var(--primary-green)' }}>
              {item.description}
            </span>
            <span style={{ fontWeight: 'bold' }}>${item.amount.toFixed(2)}</span>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1rem', fontWeight: '900', marginBottom: '2rem' }}>
        <span className="metallic-text">TOTAL AUTHORIZATION</span>
        <span style={{ color: 'var(--primary-green)' }}>${totalAmount.toFixed(2)}</span>
      </div>

      <div style={{ 
        padding: '1rem', 
        background: 'rgba(255,255,255,0.02)', 
        borderRadius: '8px', 
        marginBottom: '1.5rem', 
        borderLeft: '3px solid var(--primary-green)',
        height: '110px',
        overflowY: 'auto',
        fontSize: '0.6rem',
        color: 'var(--text-secondary)',
        lineHeight: '1.6'
      }}>
        <strong style={{ color: 'white', display: 'block', marginBottom: '0.5rem' }}>SPECTRUM TERMS & CONDITIONS</strong>
        {specificTerms ? (
          <div style={{ whiteSpace: 'pre-wrap' }}>{specificTerms}</div>
        ) : (
          <>
            1. All V8 Overhauls carry a 6-month structural warranty.<br/>
            2. Parts once fitted are non-refundable.<br/>
            3. Spectrum Ignition Motors is not liable for indirect losses due to vehicle downtime.<br/>
            4. IFRS COMPLIANCE: Revenue is recognized upon Job Closure (IFRS 15).<br/>
            5. Payment is due within 48 hours of 'READY' status.
          </>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '2rem' }}>
        <input 
          type="checkbox" 
          id="tc-check" 
          checked={isAgreed} 
          onChange={(e) => setIsAgreed(e.target.checked)}
          style={{ width: '18px', height: '18px', accentColor: 'var(--primary-green)' }}
        />
        <label htmlFor="tc-check" style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>
          I HAVE READ AND AGREE TO THE SPECTRUM TERMS & CONDITIONS
        </label>
      </div>

      <button 
        className="btn-primary" 
        disabled={!isAgreed}
        style={{ 
          width: '100%', 
          padding: '1.2rem', 
          fontSize: '0.8rem', 
          letterSpacing: '2px',
          opacity: isAgreed ? 1 : 0.3,
          cursor: isAgreed ? 'pointer' : 'not-allowed'
        }}
        onClick={() => setIsApproved(true)}
      >
        APPROVE & SIGN WORK ORDER
      </button>
    </div>
  );
}
