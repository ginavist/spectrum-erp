'use client';

import React, { useEffect, useState } from 'react';
import { generatePDF, exportToExcel } from '@/utils/exportUtils';

export default function InvoicesPage() {
  const [data, setData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchInvoices = async () => {
      try {
        const resp = await fetch('/api/erp/invoices');
        const d = await resp.json();
        setData(d);
      } catch (err) {
        console.error('Failed to fetch invoices', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchInvoices();
  }, []);

  const handlePrintInvoice = (inv: any) => {
    const columns = ['DESCRIPTION', 'DETAILS', 'UNIT', 'AMOUNT'];
    const rows = [
      ['Service Reference', inv.id.toUpperCase(), '1', `$${inv.amount.toFixed(2)}`],
      ['Vehicle Identity', `${inv.jobCard.vehicle.make} ${inv.jobCard.vehicle.model}`, '-', '-'],
      ['Owner Profile', inv.jobCard.vehicle.owner.name, '-', '-'],
    ];

    generatePDF(
      'TAX INVOICE', 
      columns, 
      rows, 
      `INV-${inv.id.slice(-6).toUpperCase()}`, 
      true
    );
  };

  const handleExportLedger = () => {
    if (!data?.invoices) return;
    
    // Human-readable labels as requested
    const humanData = data.invoices.map((inv: any) => ({
      'Invoice Code': inv.id.slice(-6).toUpperCase(),
      'Client Name': inv.jobCard.vehicle.owner.name,
      'Vehicle': `${inv.jobCard.vehicle.make} ${inv.jobCard.vehicle.model}`,
      'Service Date': new Date(inv.createdAt).toLocaleDateString('en-GB'),
      'Amount (USD)': inv.amount,
      'Payment Status': inv.status
    }));

    exportToExcel(humanData, `SPECTRUM_LEDGER_${new Date().toLocaleDateString('en-GB')}`);
  };

  return (
    <div style={{ padding: '0 1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem' }}>
        <div>
          <h1 className="metallic-text" style={{ fontSize: '2.5rem', marginBottom: '0.2rem' }}>FINANCIAL LEDGER</h1>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>BILLING & REVENUE TRACKING | AUDIT-READY</p>
          <button 
            onClick={handleExportLedger}
            style={{ 
              marginTop: '1rem', 
              fontSize: '0.7rem', 
              background: 'rgba(255,255,255,0.05)', 
              border: '1px solid var(--glass-border)', 
              color: 'var(--primary-green)', 
              padding: '0.5rem 1.5rem', 
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            ↓ DOWNLOAD EXCEL LEDGER
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
          <div className="glass-card" style={{ padding: '1rem 1.5rem', borderLeft: '4px solid var(--primary-green)' }}>
            <div style={{ fontSize: '0.55rem', color: 'var(--text-secondary)' }}>DAILY PAID</div>
            <div style={{ fontSize: '1.2rem', fontWeight: '900', color: 'white' }}>
              ${data?.stats?.dailyRevenue?.toFixed(2) || '0.00'}
            </div>
          </div>
          <div className="glass-card" style={{ padding: '1rem 1.5rem', borderLeft: '4px solid var(--primary-green)' }}>
            <div style={{ fontSize: '0.55rem', color: 'var(--text-secondary)' }}>MONTHLY PAID</div>
            <div style={{ fontSize: '1.2rem', fontWeight: '900', color: 'white' }}>
              ${data?.stats?.monthlyRevenue?.toFixed(2) || '0.00'}
            </div>
          </div>
          <div className="glass-card" style={{ padding: '1rem 1.5rem', borderLeft: '4px solid #f39c12' }}>
            <div style={{ fontSize: '0.55rem', color: 'var(--text-secondary)' }}>TOTAL PAID</div>
            <div style={{ fontSize: '1.2rem', fontWeight: '900', color: 'white' }}>
              ${data?.stats?.totalRevenue?.toFixed(2) || '0.00'}
            </div>
          </div>
          <div className="glass-card" style={{ padding: '1rem 1.5rem', borderLeft: '4px solid var(--accent-red)' }}>
            <div style={{ fontSize: '0.55rem', color: 'var(--text-secondary)' }}>OUTSTANDING</div>
            <div style={{ fontSize: '1.2rem', fontWeight: '900', color: 'var(--accent-red)' }}>
              ${data?.stats?.pendingRevenue?.toFixed(2) || '0.00'}
            </div>
          </div>
        </div>
      </div>

      <div className="glass-card" style={{ padding: '2rem' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <th style={{ padding: '1rem', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>INVOICE ID</th>
                <th style={{ padding: '1rem', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>CLIENT & VEHICLE</th>
                <th style={{ padding: '1rem', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>DATE</th>
                <th style={{ padding: '1rem', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>AMOUNT</th>
                <th style={{ padding: '1rem', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>STATUS</th>
                <th style={{ padding: '1rem', fontSize: '0.7rem', color: 'var(--text-secondary)', textAlign: 'right' }}>ACTION</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={6} style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>SYNCING LEDGER...</td>
                </tr>
              ) : !data?.invoices || data.invoices.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>NO FINANCIAL RECORDS FOUND.</td>
                </tr>
              ) : (
                data.invoices.map((inv: any) => (
                  <tr key={inv.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
                    <td style={{ padding: '1.2rem 1rem' }}>
                      <div style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>#{inv.id.slice(-6).toUpperCase()}</div>
                    </td>
                    <td style={{ padding: '1.2rem 1rem' }}>
                      <div style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>{inv.jobCard.vehicle.owner.name}</div>
                      <div style={{ fontSize: '0.65rem', color: 'var(--text-secondary)' }}>{inv.jobCard.vehicle.make} {inv.jobCard.vehicle.model}</div>
                    </td>
                    <td style={{ padding: '1.2rem 1rem', fontSize: '0.8rem' }}>
                      {new Date(inv.createdAt).toLocaleDateString('en-GB')}
                    </td>
                    <td style={{ padding: '1.2rem 1rem', fontSize: '0.9rem', fontWeight: 'bold' }}>
                      ${inv.amount.toFixed(2)}
                    </td>
                    <td style={{ padding: '1.2rem 1rem' }}>
                      <span style={{ 
                        fontSize: '0.6rem', 
                        padding: '4px 10px', 
                        borderRadius: '20px',
                        background: inv.status === 'PAID' ? 'rgba(0,255,0,0.1)' : 'rgba(255,0,0,0.1)',
                        color: inv.status === 'PAID' ? 'var(--primary-green)' : 'var(--accent-red)',
                        fontWeight: 'bold',
                        border: '1px solid rgba(255,255,255,0.1)'
                      }}>
                        {inv.status}
                      </span>
                    </td>
                    <td style={{ padding: '1.2rem 1rem', textAlign: 'right' }}>
                      <button 
                        onClick={() => handlePrintInvoice(inv)}
                        style={{ fontSize: '0.7rem', background: 'var(--primary-green)', border: 'none', color: 'black', padding: '0.4rem 1rem', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
                      >
                        PRINT INVOICE
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
