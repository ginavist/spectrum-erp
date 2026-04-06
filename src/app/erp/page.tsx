'use client';

import React, { useEffect, useState } from 'react';
import KPIGrid from '@/components/erp/KPIGrid';
import SOSDispatch from '@/components/erp/SOSDispatch';
import Image from 'next/image';
import Link from 'next/link';

const KANBAN_STAGES = [
  { id: 'PENDING', label: 'PENDING', color: 'var(--glass-border)' },
  { id: 'IN_PROGRESS', label: 'IN PROGRESS', color: 'var(--primary-green)' },
  { id: 'TESTING', label: 'TESTING', color: '#f39c12' },
  { id: 'READY', label: 'READY FOR PICKUP', color: 'white' },
];

export default function ERPDashboard() {
  const [data, setData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const resp = await fetch('/api/erp/dashboard');
        const d = await resp.json();
        setData(d);
      } catch (err) {
        console.error('Failed to fetch dashboard data', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  return (
    <div style={{ padding: '0 1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <div>
          <h1 className="metallic-text" style={{ fontSize: '2.5rem', marginBottom: '0.2rem' }}>CONTROL CENTER</h1>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>SPECTRUM IGNITION MOTORS | ERP v1.2</p>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>{data?.user?.name || 'SYNCING STAFF...'}</div>
            <div style={{ fontSize: '0.6rem', color: 'var(--primary-green)', fontWeight: 'bold', border: '1px solid var(--primary-green)', padding: '2px 8px', borderRadius: '4px', display: 'inline-block' }}>
              {data?.user?.role || 'AUTHORIZED'}
            </div>
          </div>
          <div style={{ position: 'relative', width: '50px', height: '50px', borderRadius: '50%', overflow: 'hidden', border: '2px solid var(--primary-green)' }}>
            <Image 
              src="/assets/engineer.png" 
              alt="Admin" 
              fill 
              sizes="50px"
              style={{ objectFit: 'cover' }} 
            />
          </div>
        </div>
      </div>

      <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '2.5rem', display: 'flex', gap: '1.5rem' }}>
        <Link href="/erp/clients/new" className="btn-primary" style={{ padding: '0.8rem 2rem', textDecoration: 'none', border: 'none', textAlign: 'center' }}>
          + NEW CLIENT ONBOARDING
        </Link>
        <button className="glass-card" style={{ border: '1px solid rgba(255,255,255,0.1)', padding: '0.8rem 2rem', fontSize: '0.8rem' }}>
          GENERATE REVENUE REPORT
        </button>
      </div>

      <KPIGrid stats={data?.stats} loading={isLoading} />
      
      <SOSDispatch />

      <div style={{ marginBottom: '2rem', opacity: isLoading ? 0.5 : 1 }}>
        <h2 className="brand-font" style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>WORKSHOP PIPELINE {isLoading && '(SYNCING...)'}</h2>
        
        {!isLoading && (!data?.jobs || data.jobs.length === 0) && (
          <div className="glass-card" style={{ padding: '4rem', textAlign: 'center', border: '1px dashed rgba(255,255,255,0.1)' }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>NO ACTIVE JOB CARDS IN QUEUE. USE THE '+ NEW CLIENT' ACTION TO INITIALIZE WORK.</p>
          </div>
        )}

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(4, 1fr)', 
          gap: '1.5rem',
          minHeight: '400px'
        }}>
          {KANBAN_STAGES.map((stage) => (
            <div key={stage.id} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="brand-font" style={{ 
                fontSize: '0.7rem', 
                color: stage.color, 
                padding: '0.5rem',
                background: 'rgba(255,255,255,0.02)',
                borderBottom: `2px solid ${stage.id === 'PENDING' ? 'transparent' : stage.color}`,
                marginBottom: '1rem',
                letterSpacing: '2px'
              }}>
                {stage.label}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {data?.jobs?.filter((job: any) => job.status === stage.id).map((job: any) => (
                  <div key={job.id} className="glass-card" style={{ padding: '1.2rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.6rem', marginBottom: '0.8rem' }}>
                      <span style={{ color: 'var(--primary-green)', fontWeight: 'bold' }}>{job.id}</span>
                      <span style={{ color: 'var(--text-secondary)' }}>{job.tech}</span>
                    </div>
                    <div style={{ fontWeight: 'bold', fontSize: '0.9rem', marginBottom: '0.2rem' }}>{job.vehicle}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{job.service}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
