'use client';

import React from 'react';

const MOCK_INVENTORY = [
  { sku: 'GUD-LR-V8', name: 'Z160 Oil Filter', brand: 'GUD', quantity: 42, reorderLevel: 20, cost: 15.50 },
  { sku: 'SCH-DF-4X', name: 'Heavy Duty Fuel Filter', brand: 'Schneider', quantity: 12, reorderLevel: 15, cost: 28.00 },
  { sku: 'GUD-TS-01', name: 'Air Filter Toyota Hilux', brand: 'GUD', quantity: 8, reorderLevel: 10, cost: 12.00 },
  { sku: 'SCH-BR-HD', name: 'Ceramic Brake Pads', brand: 'Schneider', quantity: 25, reorderLevel: 10, cost: 45.00 },
];

export default function InventoryPage() {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <h1 className="metallic-text" style={{ fontSize: '2rem' }}>SMART INVENTORY</h1>
        <button className="btn-primary">+ ADD STOCK</button>
      </div>

      <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead style={{ background: 'rgba(255, 255, 255, 0.05)' }}>
            <tr>
              <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontSize: '0.8rem' }}>SKU</th>
              <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontSize: '0.8rem' }}>PART NAME</th>
              <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontSize: '0.8rem' }}>BRAND</th>
              <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontSize: '0.8rem' }}>STOCK</th>
              <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontSize: '0.8rem' }}>STATUS</th>
              <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontSize: '0.8rem' }}>ACTION</th>
            </tr>
          </thead>
          <tbody>
            {MOCK_INVENTORY.map((item) => {
              const isLow = item.quantity <= item.reorderLevel;
              return (
                <tr key={item.sku} style={{ borderBottom: '1px solid var(--glass-border)', transition: 'var(--transition-smooth)' }}>
                  <td style={{ padding: '1rem', fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--primary-green)' }}>{item.sku}</td>
                  <td style={{ padding: '1rem', fontSize: '0.9rem' }}>{item.name}</td>
                  <td style={{ padding: '1rem' }}>
                    <span style={{ 
                      padding: '0.2rem 0.6rem', 
                      borderRadius: '4px', 
                      background: item.brand === 'GUD' ? 'rgba(0, 100, 0, 0.1)' : 'rgba(255, 0, 0, 0.1)',
                      color: item.brand === 'GUD' ? 'var(--primary-green)' : 'var(--accent-red)',
                      fontSize: '0.7rem',
                      fontWeight: 'bold',
                      border: `1px solid ${item.brand === 'GUD' ? 'var(--primary-green)' : 'var(--accent-red)'}`
                    }}>
                      {item.brand}
                    </span>
                  </td>
                  <td style={{ padding: '1rem', fontWeight: 'bold' }}>{item.quantity}</td>
                  <td style={{ padding: '1rem' }}>
                    {isLow ? (
                      <span style={{ color: 'var(--accent-red)', fontSize: '0.7rem', fontWeight: 'bold' }}>
                        ⚠️ LOW STOCK (Reorder at {item.reorderLevel})
                      </span>
                    ) : (
                      <span style={{ color: 'var(--primary-green)', fontSize: '0.7rem', fontWeight: 'bold' }}>
                        ✓ OPTIMAL
                      </span>
                    )}
                  </td>
                  <td style={{ padding: '1rem' }}>
                    <button style={{ 
                      background: 'transparent', 
                      border: '1px solid var(--glass-border)', 
                      color: 'var(--text-secondary)',
                      padding: '0.4rem 0.8rem',
                      borderRadius: '4px',
                      fontSize: '0.7rem',
                      cursor: 'pointer'
                    }}>
                      REORDER
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: '2rem', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>STOCK VALUE</div>
          <div className="metallic-text" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>$12,450.00</div>
        </div>
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>PENDING ORDERS</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent-red)' }}>5</div>
        </div>
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>GENUINE RATIO</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary-green)' }}>100%</div>
        </div>
      </div>
    </div>
  );
}
