'use client';

import React from 'react';

interface FinancialRecord {
  date: string;
  jobId: string;
  vehicle: string;
  service: string;
  amount: number;
  status: string;
}

interface FinancialProps {
  history?: FinancialRecord[];
}

export default function FinancialHistory({ history }: FinancialProps) {
  const data = history || [];

  return (
    <div className="glass-card" style={{ padding: '2.5rem', border: '1px solid rgba(255,255,255,0.05)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h3 className="brand-font" style={{ fontSize: '1rem', color: 'white', letterSpacing: '2px' }}>SERVICE FINANCIAL LEDGER</h3>
        <div style={{ fontSize: '0.6rem', color: 'var(--text-secondary)' }}>AUDIT TRAIL GS-304</div>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <th style={{ padding: '1rem 0.5rem', fontSize: '0.6rem', color: 'var(--text-secondary)' }}>DATE</th>
              <th style={{ padding: '1rem 0.5rem', fontSize: '0.6rem', color: 'var(--text-secondary)' }}>JOB ID</th>
              <th style={{ padding: '1rem 0.5rem', fontSize: '0.6rem', color: 'var(--text-secondary)' }}>SERVICE DESCRIPTION</th>
              <th style={{ padding: '1rem 0.5rem', fontSize: '0.6rem', color: 'var(--text-secondary)', textAlign: 'right' }}>AMOUNT</th>
              <th style={{ padding: '1rem 0.5rem', fontSize: '0.6rem', color: 'var(--text-secondary)', textAlign: 'center' }}>STATUS</th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 && (
              <tr>
                <td colSpan={5} style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
                  NO FINANCIAL RECORDS FOUND FOR THIS FLEET.
                </td>
              </tr>
            )}
            {data.map((record, i) => (
              <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)', transition: 'background 0.3s ease' }}>
                <td style={{ padding: '1rem 0.5rem', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                  {new Date(record.date).toLocaleDateString('en-GB')}
                </td>
                <td style={{ padding: '1rem 0.5rem', fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--primary-green)' }}>
                  {record.jobId}
                </td>
                <td style={{ padding: '1rem 0.5rem', fontSize: '0.8rem' }}>
                  {record.service}
                </td>
                <td style={{ padding: '1rem 0.5rem', fontSize: '0.8rem', textAlign: 'right', fontWeight: 'bold' }}>
                  ${record.amount.toFixed(2)}
                </td>
                <td style={{ padding: '1rem 0.5rem', textAlign: 'center' }}>
                  <span style={{ 
                    fontSize: '0.6rem', 
                    padding: '4px 10px', 
                    borderRadius: '20px',
                    fontWeight: 'bold',
                    background: record.status === 'PAID' ? 'rgba(0,255,0,0.1)' : (record.status === 'UNPAID' ? 'rgba(255,0,0,0.1)' : 'rgba(255,215,0,0.1)'),
                    color: record.status === 'PAID' ? 'var(--primary-green)' : (record.status === 'UNPAID' ? 'var(--accent-red)' : '#FFD700')
                  }}>
                    {record.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: '2rem', textAlign: 'right' }}>
        <p style={{ fontSize: '0.6rem', color: 'var(--text-secondary)' }}>
          * ALL RECORDS ARE ELECTRONICALLY VERIFIED AGAINST SPECTRUM WORKMANSHIP GUARANTEE.
        </p>
      </div>
    </div>
  );
}
