'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const resp = await fetch('/api/erp/employees');
        const data = await resp.json();
        setEmployees(data);
      } catch (err) {
        console.error('Failed to fetch employees', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchEmployees();
  }, []);

  return (
    <div style={{ padding: '0 1rem' }}>
      <div style={{ marginBottom: '3rem' }}>
        <h1 className="metallic-text" style={{ fontSize: '2.5rem', marginBottom: '0.2rem' }}>TEAM COORDINATION</h1>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>WORKSHOP STAFF ROSTER | ASSIGNMENT OVERSIGHT</p>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', 
        gap: '2.5rem' 
      }}>
        {isLoading ? (
          <div style={{ gridColumn: '1 / -1', padding: '5rem', textAlign: 'center', color: 'var(--text-secondary)' }}>SYNCING TEAM DATA...</div>
        ) : employees.length === 0 ? (
          <div style={{ gridColumn: '1 / -1', padding: '5rem', textAlign: 'center', color: 'var(--text-secondary)' }}>NO EMPLOYEES REGISTERED IN SYSTEM.</div>
        ) : (
          employees.map((emp) => (
            <div key={emp.id} className="glass-card" style={{ padding: '2rem', border: '1px solid rgba(255,255,255,0.05)', position: 'relative' }}>
              <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem' }}>
                <span style={{ 
                  fontSize: '0.6rem', 
                  padding: '4px 12px', 
                  borderRadius: '20px',
                  background: emp.status === 'AVAILABLE' ? 'rgba(0,255,0,0.1)' : 'rgba(255,165,0,0.1)',
                  color: emp.status === 'AVAILABLE' ? 'var(--primary-green)' : '#f39c12',
                  fontWeight: 'bold',
                  border: '1px solid rgba(255,255,255,0.1)'
                }}>
                  {emp.status}
                </span>
              </div>

              <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', marginBottom: '2rem' }}>
                <div style={{ position: 'relative', width: '70px', height: '70px', borderRadius: '50%', overflow: 'hidden', border: '2px solid var(--primary-green)' }}>
                  <Image src={emp.role === 'LEAD_ENGINEER' ? '/assets/engineer.png' : '/assets/technician.png'} alt={emp.name} fill style={{ objectFit: 'cover' }} />
                </div>
                <div>
                  <h3 className="brand-font" style={{ fontSize: '1rem', color: 'white', marginBottom: '0.2rem' }}>{emp.name}</h3>
                  <div style={{ fontSize: '0.7rem', color: 'var(--primary-green)', fontWeight: 'bold' }}>{emp.role.replace('_', ' ')}</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', borderTop: '1px solid rgba(255,255,255,0.02)', paddingTop: '1.5rem' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>ACTIVE ASSIGNMENTS</div>
                  <div style={{ fontSize: '1.5rem', fontWeight: '900', color: 'white' }}>{emp.activeJobs}</div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>EMAIL</div>
                  <div style={{ fontSize: '0.7rem', color: 'white' }}>{emp.email}</div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
