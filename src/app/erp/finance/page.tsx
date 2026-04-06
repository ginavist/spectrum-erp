'use client';

import React, { useEffect, useState } from 'react';

export default function FinanceDashboard() {
  const [accounts, setAccounts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchFinance = async () => {
      try {
        const resp = await fetch('/api/erp/finance/ledger'); // Generic ledger fetch
        const data = await resp.json();
        setAccounts(data);
      } catch (err) {
        console.error('Failed to fetch finance data', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchFinance();
  }, []);

  const getGroup = (type: string) => accounts.filter(a => a.type === type);
  const sumGroup = (type: string) => getGroup(type).reduce((sum, a) => sum + a.balance, 0);

  const totalAssets = sumGroup('ASSET');
  const totalLiabilities = sumGroup('LIABILITY');
  const totalEquity = sumGroup('EQUITY');
  const totalRevenue = sumGroup('REVENUE');
  const totalExpenses = sumGroup('EXPENSE');
  const netIncome = totalRevenue - totalExpenses;

  return (
    <div style={{ padding: '0 1rem' }}>
      <div style={{ marginBottom: '3rem' }}>
        <h1 className="metallic-text" style={{ fontSize: '2.5rem', marginBottom: '0.2rem' }}>IFRS FINANCIAL HUB</h1>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>AUDIT-READY | ACCRUAL-BASED | FORENSIC ACCOUNTING</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem', marginBottom: '3rem' }}>
        {/* KPI: LIQUIDITY */}
        <div className="glass-card" style={{ padding: '2rem' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>CURRENT RATIO (IAS 1)</div>
          <div style={{ fontSize: '2rem', fontWeight: '900', color: 'var(--primary-green)' }}>
            {(totalAssets / (totalLiabilities || 1)).toFixed(2)}
          </div>
          <div style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Benchmark: &gt; 1.50</div>
        </div>

        {/* KPI: PROFITABILITY */}
        <div className="glass-card" style={{ padding: '2rem' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>GROSS MARGIN %</div>
          <div style={{ fontSize: '2rem', fontWeight: '900', color: 'white' }}>
            {((totalRevenue - totalExpenses) / (totalRevenue || 1) * 100).toFixed(1)}%
          </div>
          <div style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>IFRS Profitability Index</div>
        </div>

        {/* KPI: RECEIVABLES */}
        <div className="glass-card" style={{ padding: '2rem' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>ACCURUAL REVENUE</div>
          <div style={{ fontSize: '2rem', fontWeight: '900', color: '#f39c12' }}>
            ${totalRevenue.toLocaleString()}
          </div>
          <div style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Recognized vs Paid</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        {/* BALANCE SHEET (IAS 1) */}
        <div className="glass-card" style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
            STATEMENT OF FINANCIAL POSITION
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--primary-green)' }}>ASSETS</div>
            {getGroup('ASSET').map(a => (
              <div key={a.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                <span>{a.name}</span>
                <span style={{ fontWeight: 'bold' }}>${a.balance.toLocaleString()}</span>
              </div>
            ))}
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '0.5rem', display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
              <span>TOTAL ASSETS</span>
              <span>${totalAssets.toLocaleString()}</span>
            </div>

            <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--accent-red)', marginTop: '1rem' }}>LIABILITIES & EQUITY</div>
            {getGroup('LIABILITY').map(a => (
              <div key={a.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                <span>{a.name}</span>
                <span style={{ fontWeight: 'bold' }}>${a.balance.toLocaleString()}</span>
              </div>
            ))}
            {getGroup('EQUITY').map(a => (
              <div key={a.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                <span>{a.name}</span>
                <span style={{ fontWeight: 'bold' }}>${a.balance.toLocaleString()}</span>
              </div>
            ))}
             <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontStyle: 'italic' }}>
                <span>RETAINED EARNINGS (Current)</span>
                <span>${netIncome.toLocaleString()}</span>
              </div>
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '0.5rem', display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
              <span>TOTAL LIABILITIES & EQUITY</span>
              <span>${(totalLiabilities + totalEquity + netIncome).toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* INCOME STATEMENT (IFRS 15) */}
        <div className="glass-card" style={{ padding: '2rem', background: 'rgba(0,0,0,0.4)' }}>
          <h3 style={{ fontSize: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
            STATEMENT OF PROFIT OR LOSS
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>OPERATING REVENUE</div>
            {getGroup('REVENUE').map(a => (
              <div key={a.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                <span>{a.name}</span>
                <span style={{ fontWeight: 'bold', color: 'var(--primary-green)' }}>${a.balance.toLocaleString()}</span>
              </div>
            ))}

            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '1rem' }}>OPERATING EXPENSES</div>
            {getGroup('EXPENSE').map(a => (
              <div key={a.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                <span>{a.name}</span>
                <span style={{ fontWeight: 'bold', color: 'var(--accent-red)' }}>(${a.balance.toLocaleString()})</span>
              </div>
            ))}

            <div style={{ marginTop: '2rem', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1rem', fontWeight: 'bold' }}>
                <span className="metallic-text">NET INCOME</span>
                <span style={{ color: netIncome >= 0 ? 'var(--primary-green)' : 'var(--accent-red)' }}>
                  ${netIncome.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
