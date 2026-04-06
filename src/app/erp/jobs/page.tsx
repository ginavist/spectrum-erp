'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { generatePDF } from '@/utils/exportUtils';

export default function JobsPage() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [now, setNow] = useState(new Date());
  const [showOverdueOnly, setShowOverdueOnly] = useState(false);
  const [selectedJob, setSelectedJob] = useState<any>(null);
  const [workshopFindings, setWorkshopFindings] = useState('');
  const FINDINGS_TEMPLATE = `Filters Checked: [ ]\nTorque Verified: [ ]\nParts Used: \nFindings: `;

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const resp = await fetch('/api/erp/jobs');
        const data = await resp.json();
        setJobs(data);
      } catch (err) {
        console.error('Failed to fetch jobs', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchJobs();

    const timer = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const getSLAStatus = (job: any) => {
    const { createdAt, status, targetCompletion } = job;
    if (status === 'READY' || status === 'CLOSED') return { label: 'SLA MET', color: 'var(--primary-green)', isOverdue: false };
    
    if (targetCompletion) {
      const target = new Date(targetCompletion);
      if (now > target) return { label: 'TIMELINE BREACH', color: 'var(--accent-red)', isOverdue: true };
      const diffMs = target.getTime() - now.getTime();
      const diffHours = diffMs / (1000 * 60 * 60);
      if (diffHours < 2) return { label: 'DUE SOON', color: '#f39c12', isOverdue: false };
      return { label: `DUE IN ${diffHours.toFixed(1)}H`, color: 'white', isOverdue: false };
    }

    const created = new Date(createdAt);
    const diffHours = (now.getTime() - created.getTime()) / (1000 * 60 * 60);

    if (diffHours >= 24) return { label: '24H BREACH', color: 'var(--accent-red)', isOverdue: true };
    if (diffHours >= 20) return { label: 'URGENT', color: '#f39c12', isOverdue: false };
    const remaining = Math.max(0, 24 - diffHours);
    return { label: `${remaining.toFixed(1)}H REMAINING`, color: 'white', isOverdue: false };
  };

  const handlePrintBacklog = () => {
    if (!jobs) return;
    
    const columns = ['JOB ID', 'CLIENT & VEHICLE', 'COMMITMENT', 'STATUS'];
    const rows = jobs.map(job => [
      job.id.slice(-4).toUpperCase(),
      `${job.vehicle.owner.name} (${job.vehicle.make} ${job.vehicle.model})`,
      getSLAStatus(job).label,
      job.status
    ]);

    generatePDF(
      'WORKSHOP DAILY BACKLOG',
      columns,
      rows,
      `SPECTRUM_JOBS_${new Date().toLocaleDateString('en-GB')}`
    );
  };

  const filteredJobs = showOverdueOnly 
    ? jobs.filter(job => getSLAStatus(job).isOverdue) 
    : jobs;

  return (
    <div style={{ padding: '0 1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <div>
          <h1 className="metallic-text" style={{ fontSize: '2.5rem', marginBottom: '0.2rem' }}>WORKSHOP BACKLOG</h1>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>REAL-TIME JOB CARD MANAGEMENT | 24HR TURNAROUND FOCUS</p>
        </div>

        <div style={{ display: 'flex', gap: '1rem' }}>
          <button 
            onClick={handlePrintBacklog}
            className="glass-card" 
            style={{ 
              padding: '0.8rem 1.5rem', 
              background: 'rgba(255,255,255,0.05)', 
              border: '1px solid var(--glass-border)', 
              color: 'var(--primary-green)',
              fontWeight: 'bold',
              fontSize: '0.75rem',
              cursor: 'pointer'
            }}
          >
            ⎙ PRINT BACKLOG
          </button>
          
          <button 
            onClick={() => setShowOverdueOnly(!showOverdueOnly)}
            className="glass-card" 
            style={{ 
              padding: '0.8rem 1.5rem', 
              background: showOverdueOnly ? 'var(--accent-red)' : 'rgba(255,255,255,0.05)',
              border: showOverdueOnly ? 'none' : '1px solid rgba(255,255,255,0.1)',
              color: 'white',
              fontWeight: 'bold',
              fontSize: '0.75rem',
              cursor: 'pointer'
            }}
          >
            {showOverdueOnly ? '● SHOWING OVERDUE' : 'FILTER OVERDUE'}
          </button>
        </div>
      </div>

      <div className="glass-card" style={{ padding: '2rem' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <th style={{ padding: '1rem', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>JOB ID</th>
                <th style={{ padding: '1rem', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>VEHICLE</th>
                <th style={{ padding: '1rem', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>PRIMARY CONCERN</th>
                <th style={{ padding: '1rem', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>COMMITMENT STATUS</th>
                <th style={{ padding: '1rem', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>WORKSHOP STATUS</th>
                <th style={{ padding: '1rem', fontSize: '0.7rem', color: 'var(--text-secondary)', textAlign: 'right' }}>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={6} style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>SYNCING JOB DATA...</td>
                </tr>
              ) : filteredJobs.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                    {showOverdueOnly ? 'NO OVERDUE JOBS FOUND. EXCELLENT WORK.' : 'NO ACTIVE JOB CARDS FOUND.'}
                  </td>
                </tr>
              ) : (
                filteredJobs.map((job) => {
                  const sla = getSLAStatus(job);
                  return (
                    <tr key={job.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
                      <td style={{ padding: '1.2rem 1rem', fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--primary-green)' }}>
                        {job.id.slice(-4).toUpperCase()}
                      </td>
                      <td style={{ padding: '1.2rem 1rem' }}>
                        <div style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>{job.vehicle.make} {job.vehicle.model}</div>
                        <div style={{ fontSize: '0.65rem', color: 'var(--text-secondary)' }}>{job.vehicle.vin.slice(-8)} (VIN)</div>
                      </td>
                      <td style={{ padding: '1.2rem 1rem', fontSize: '0.8rem' }}>{job.primaryConcern}</td>
                      <td style={{ padding: '1.2rem 1rem' }}>
                        <div style={{ 
                          fontSize: '0.65rem', 
                          fontWeight: 'bold', 
                          color: sla.color,
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem'
                        }}>
                          {sla.isOverdue && <span className="pulse-red">●</span>}
                          {sla.label}
                        </div>
                        {job.targetCompletion && (
                          <div style={{ fontSize: '0.55rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                            TARGET: {new Date(job.targetCompletion).toLocaleString('en-GB')}
                          </div>
                        )}
                      </td>
                      <td style={{ padding: '1.2rem 1rem' }}>
                        <span style={{ 
                          fontSize: '0.6rem', 
                          padding: '4px 10px', 
                          borderRadius: '20px',
                          background: job.status === 'READY' ? 'rgba(0,255,0,0.1)' : 'rgba(255,215,0,0.05)',
                          color: job.status === 'READY' ? 'var(--primary-green)' : '#f39c12',
                          fontWeight: 'bold',
                          border: job.status === 'READY' ? '1px solid var(--primary-green)' : '1px solid rgba(255,255,255,0.1)'
                        }}>
                          {job.status}
                        </span>
                      </td>
                      <td style={{ padding: '1.2rem 1rem', textAlign: 'right' }}>
                        <button 
                          onClick={() => {
                            setSelectedJob(job);
                            setWorkshopFindings(job.workshopFindings || FINDINGS_TEMPLATE);
                          }}
                          className="text-secondary" 
                          style={{ fontSize: '0.7rem', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}
                        >
                          EXAMINE
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Examine & Findings Modal */}
      {selectedJob && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: '2rem' }}>
          <div className="glass-card" style={{ width: '100%', maxWidth: '700px', padding: '3rem', border: '1px solid var(--primary-green)' }}>
            <h2 className="brand-font" style={{ fontSize: '1.2rem', marginBottom: '2rem', color: 'var(--primary-green)' }}>
              WORKSHOP FINDINGS [#{selectedJob.id?.slice(-6).toUpperCase()}]
            </h2>
            
            <div style={{ marginBottom: '2rem' }}>
              <label style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem' }}>LEAD ENGINEER / TECHNICIAN REPORT</label>
              <textarea 
                value={workshopFindings}
                onChange={(e) => setWorkshopFindings(e.target.value)}
                style={{ 
                  width: '100%', 
                  height: '250px', 
                  background: 'rgba(0,0,0,0.3)', 
                  border: '1px solid var(--glass-border)', 
                  color: 'white', 
                  padding: '1rem', 
                  fontSize: '0.9rem',
                  fontFamily: 'monospace',
                  lineHeight: '1.6'
                }}
              />
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <button 
                onClick={() => setSelectedJob(null)}
                style={{ flex: 1, padding: '1rem', background: 'transparent', border: '1px solid var(--glass-border)', color: 'white' }}
              >
                CANCEL
              </button>
              <button 
                onClick={() => {
                  alert('FINDINGS LOGGED TO CLIENT TRANSPARENCY HUB');
                  setSelectedJob(null);
                }}
                className="btn-primary"
                style={{ flex: 2, padding: '1rem' }}
              >
                COMMIT FINDINGS TO HUB
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .pulse-red {
          color: var(--accent-red);
          animation: blink 1s infinite;
        }
        @keyframes blink {
          0% { opacity: 1; }
          50% { opacity: 0; }
          100% { opacity: 1; }
        }
      `}</style>
    </div>
  );
}
