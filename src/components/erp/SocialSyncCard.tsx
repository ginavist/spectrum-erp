'use client';

import React, { useState } from 'react';

const SocialSyncCard: React.FC<{ projectId: string; title: string }> = ({ projectId, title }) => {
  const [platforms, setPlatforms] = useState<string[]>(['INSTAGRAM']);
  const [tone, setTone] = useState('TECHNICAL');
  const [isSyncing, setIsSyncing] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const tones = {
    TECHNICAL: `Another V8 Overhaul completed in 24 hours at Spectrum. 100% Genuine GUD filtration and Schneider diagnostic tools used for factory-grade precision. #SpectrumEngineering #V8Specialists`,
    LUXURY: `Mechanical Luxe redefined. We've just restored this pristine ${title} to its showroom glory at our Willowvale Rd facility. #ReinventingYourRide #HarareLuxuryCars`,
    EMERGENCY: `From critical failure to certified performance. Another 24-hour rescue success by Eng. Manyere's team. #SpectrumSOS #HarareRoadsideAssistance`
  };

  const handleSync = async () => {
    setIsSyncing(true);
    setFeedback(null);
    
    try {
      const response = await fetch('/api/marketing/social-sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          galleryId: projectId,
          platforms,
          caption: tones[tone as keyof typeof tones],
          watermark: true
        })
      });

      const data = await response.json();
      if (response.ok) {
        setFeedback("🔥 BLAST INITIATED: Posting to selected channels.");
      } else {
        throw new Error(data.error);
      }
    } catch (err: any) {
      setFeedback(`❌ Error: ${err.message}`);
    } finally {
      setIsSyncing(false);
    }
  };

  const togglePlatform = (p: string) => {
    setPlatforms(prev => prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p]);
  };

  return (
    <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '1rem' }}>
      <h4 className="brand-font" style={{ fontSize: '0.8rem', color: 'var(--primary-green)', marginBottom: '1rem' }}>
        MARKETING & SOCIAL SYNC: {title}
      </h4>
      
      <div style={{ marginBottom: '1.5rem' }}>
        <div style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>POSTING TONE</div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {Object.keys(tones).map(t => (
            <button 
              key={t}
              onClick={() => setTone(t)}
              style={{ 
                fontSize: '0.6rem', 
                padding: '0.3rem 0.6rem', 
                background: tone === t ? 'white' : 'transparent',
                color: tone === t ? 'black' : 'white',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <div style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>CHANNELS</div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          {['INSTAGRAM', 'FACEBOOK', 'LINKEDIN'].map(p => (
            <label key={p} style={{ fontSize: '0.7rem', display: 'flex', alignItems: 'center', gap: '0.3rem', cursor: 'pointer' }}>
              <input type="checkbox" checked={platforms.includes(p)} onChange={() => togglePlatform(p)} />
              {p}
            </label>
          ))}
        </div>
      </div>

      <div style={{ 
        background: 'rgba(0,0,0,0.3)', 
        padding: '0.8rem', 
        fontSize: '0.7rem', 
        borderRadius: '4px', 
        color: 'var(--text-secondary)',
        marginBottom: '1.5rem',
        fontStyle: 'italic',
        lineHeight: '1.4'
      }}>
        "{tones[tone as keyof typeof tones]}"
      </div>

      <button 
        onClick={handleSync}
        disabled={isSyncing || platforms.length === 0}
        className="btn-primary" 
        style={{ width: '100%', fontSize: '0.7rem', padding: '0.8rem', opacity: isSyncing ? 0.6 : 1 }}
      >
        {isSyncing ? 'SYNCING...' : 'SAVE & BLAST TO SOCIAL MEDIA'}
      </button>

      {feedback && (
        <div style={{ marginTop: '1rem', fontSize: '0.65rem', color: feedback.includes('❌') ? 'var(--accent-red)' : '#39FF14' }}>
          {feedback}
        </div>
      )}
    </div>
  );
};

export default SocialSyncCard;
