'use client';

import React from 'react';

interface ProgressBarProps {
  currentStage: number; // 0 to 3
  technician?: {
    name: string;
    avatar?: string;
  };
}

const STAGES = [
  { id: 'DIAGNOSTICS', label: 'DIAGNOSTICS', icon: '🔍' },
  { id: 'OVERHAUL', label: 'V8 OVERHAUL', icon: '⚙️' },
  { id: 'TESTING', label: 'TESTING', icon: '📈' },
  { id: 'READY', label: 'READY FOR PICKUP', icon: '🔑' },
];

export default function ProgressBar({ currentStage, technician }: ProgressBarProps) {
  return (
    <div style={{ padding: '2rem 0', width: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative', marginBottom: '2rem' }}>
        {/* Connection Line */}
        <div style={{ 
          position: 'absolute', 
          top: '50%', 
          left: 0, 
          width: '100%', 
          height: '2px', 
          background: 'rgba(255,255,255,0.1)', 
          zIndex: 0,
          transform: 'translateY(-50%)' 
        }} />
        <div style={{ 
          position: 'absolute', 
          top: '50%', 
          left: 0, 
          width: `${(currentStage / (STAGES.length - 1)) * 100}%`, 
          height: '2px', 
          background: 'var(--primary-green)', 
          zIndex: 1,
          transform: 'translateY(-50%)',
          transition: 'width 1s ease-in-out',
          boxShadow: '0 0 10px var(--primary-green)'
        }} />

        {STAGES.map((stage, index) => {
          const isActive = index <= currentStage;
          const isPulse = index === currentStage;
          
          return (
            <div key={stage.id} style={{ 
              position: 'relative', 
              zIndex: 2, 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center',
              gap: '1rem'
            }}>
              <div style={{ 
                width: '60px', 
                height: '60px', 
                borderRadius: '50%', 
                background: isActive ? 'var(--primary-green)' : '#1a1a1a',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem',
                border: `2px solid ${isActive ? 'var(--primary-green)' : 'rgba(255,255,255,0.1)'}`,
                boxShadow: isActive ? '0 0 20px rgba(0,255,0,0.3)' : 'none',
                transition: 'all 0.5s ease',
                animation: isPulse ? 'pulse-green 2s infinite' : 'none'
              }}>
                {isActive ? '✓' : stage.icon}
              </div>
              <div className="brand-font" style={{ 
                fontSize: '0.6rem', 
                color: isActive ? 'white' : 'var(--text-secondary)',
                letterSpacing: '1px'
              }}>
                {stage.label}
              </div>
            </div>
          );
        })}
      </div>

      {technician && (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '1rem' }}>
          <div className="glass-card" style={{ padding: '0.6rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.8rem', border: '1px solid var(--primary-green)' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary-green)', boxShadow: '0 0 5px var(--primary-green)' }} />
            <div style={{ fontSize: '0.65rem', color: 'var(--text-secondary)' }}>ASSIGNED TECHNICIAN: <span style={{ color: 'white', fontWeight: 'bold' }}>{technician.name.toUpperCase()}</span></div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes pulse-green {
          0% { box-shadow: 0 0 0 0 rgba(0, 100, 0, 0.7); }
          70% { box-shadow: 0 0 0 15px rgba(0, 100, 0, 0); }
          100% { box-shadow: 0 0 0 0 rgba(0, 100, 0, 0); }
        }
      `}</style>
    </div>
  );
}
