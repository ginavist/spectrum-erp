'use client';

import React, { useState } from 'react';

const SERVICE_OPTIONS = [
  { id: 'routine', label: 'Routine Maintenance (Premium Fluids)' },
  { id: 'mechanical', label: 'Mechanical Repairs (V8/Drivetrain)' },
  { id: 'diagnostics', label: 'Advanced Diagnostics (Electrical Faults)' },
  { id: 'specialist', label: '4x4 Styling & Specialist Care' },
];

export default function IntakeForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    vin: '',
    make: '',
    model: '',
    year: '2024',
    engineConfig: 'V8 Diesel',
    mileage: '',
    primaryConcern: '',
    customQuote: '',
    clientType: 'INDIVIDUAL' as 'INDIVIDUAL' | 'COMPANY',
    requestedServices: [] as string[],
    contacts: [] as { name: string; role: string; phone: string }[],
    consent: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isReturning, setIsReturning] = useState(false);
  const [clientHistory, setClientHistory] = useState<any>(null);
  const [msg, setMsg] = useState('');

  const checkExistingClient = async (val: string) => {
    if (val.length < 5) return;
    try {
      const resp = await fetch(`/api/erp/lookup?q=${encodeURIComponent(val)}`);
      const data = await resp.json();
      if (data.found) {
        setIsReturning(true);
        setClientHistory(data.user);
        setFormData(prev => ({
          ...prev,
          fullName: data.user.name,
          phone: data.user.phone || prev.phone,
          email: data.user.email || prev.email,
          address: data.user.address || prev.address || '',
          clientType: (data.user.type || 'INDIVIDUAL') as any,
          contacts: data.user.contacts || []
        }));
      }
    } catch (err) {
      console.error('Lookup failed', err);
    }
  };

  const addContact = () => {
    setFormData({...formData, contacts: [...formData.contacts, { name: '', role: 'Manager', phone: '' }]});
  };

  const updateContact = (index: number, field: string, val: string) => {
    const newContacts = [...formData.contacts];
    (newContacts[index] as any)[field] = val;
    setFormData({...formData, contacts: newContacts});
  };

  const removeContact = (index: number) => {
    setFormData({...formData, contacts: formData.contacts.filter((_, i) => i !== index)});
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMsg('');

    try {
      const resp = await fetch('/api/erp/onboard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await resp.json();
      if (resp.ok) {
        setMsg('✅ CLIENT ONBOARDED. JOB CARD #'+data.jobId+' CREATED.');
      } else {
        setMsg('❌ ERROR: ' + data.error);
      }
    } catch (err) {
      setMsg('❌ SYSTEM ERROR: ' + String(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: clientHistory ? '1fr 380px' : '1fr', gap: '2rem', maxWidth: '1400px', margin: '0 auto' }}>
      
      <div className="glass-card" style={{ padding: '3rem', border: '1px solid var(--glass-border)' }}>
        <form onSubmit={handleSubmit}>
          
          {/* CLIENT TYPE TOGGLE */}
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
            <button 
              type="button"
              onClick={() => setFormData({...formData, clientType: 'INDIVIDUAL'})}
              style={{ 
                flex: 1, padding: '0.8rem', 
                background: formData.clientType === 'INDIVIDUAL' ? 'var(--primary-green)' : 'rgba(255,255,255,0.05)',
                border: 'none', color: 'white', fontWeight: 'bold', cursor: 'pointer'
              }}
            >
              INDIVIDUAL CLIENT
            </button>
            <button 
              type="button"
              onClick={() => setFormData({...formData, clientType: 'COMPANY'})}
              style={{ 
                flex: 1, padding: '0.8rem', 
                background: formData.clientType === 'COMPANY' ? 'var(--primary-green)' : 'rgba(255,255,255,0.05)',
                border: 'none', color: 'white', fontWeight: 'bold', cursor: 'pointer'
              }}
            >
              COMPANY / FLEET
            </button>
          </div>

          {/* SECTION 1: ENTITY DETAILS */}
          <div style={{ marginBottom: '3rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 className="brand-font" style={{ fontSize: '1.2rem', color: 'var(--primary-green)', letterSpacing: '2px', margin: 0 }}>
                01 / {formData.clientType === 'COMPANY' ? 'CORPORATE ENTITY' : 'PRIMARY CONTACT'}
              </h2>
              {isReturning && (
                <span style={{ fontSize: '0.6rem', background: 'var(--primary-green)', color: 'white', padding: '4px 12px', borderRadius: '20px', fontWeight: 'bold' }}>
                  RETURNING {formData.clientType} ⚡
                </span>
              )}
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div className="form-group">
                <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>PRIMARY PHONE (WHATSAPP)</label>
                <input 
                  type="tel" required value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                  onBlur={e => checkExistingClient(e.target.value)}
                  placeholder="+263..."
                  style={{ width: '100%', padding: '0.8rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }}
                />
              </div>
              <div className="form-group">
                <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>PRIMARY EMAIL</label>
                <input 
                  type="email" required value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  onBlur={e => checkExistingClient(e.target.value)}
                  placeholder="admin@client.co.zw"
                  style={{ width: '100%', padding: '0.8rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }}
                />
              </div>
              <div className="form-group">
                <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>{formData.clientType === 'COMPANY' ? 'BUSINESS NAME' : 'FULL NAME'}</label>
                <input 
                  type="text" required value={formData.fullName}
                  onChange={e => setFormData({...formData, fullName: e.target.value})}
                  style={{ width: '100%', padding: '0.8rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }}
                />
              </div>
              <div className="form-group">
                <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>PHYSICAL LOCATION</label>
                <input 
                  type="text" value={formData.address}
                  onChange={e => setFormData({...formData, address: e.target.value})}
                  style={{ width: '100%', padding: '0.8rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }}
                />
              </div>
            </div>
          </div>

          {/* CORPORATE CONTACTS (DYNAMIC) */}
          {formData.clientType === 'COMPANY' && (
            <div style={{ marginBottom: '3rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3 className="brand-font" style={{ fontSize: '0.9rem', color: 'white' }}>SECONDARY CONTACTS</h3>
                <button type="button" onClick={addContact} style={{ background: 'none', border: '1px solid var(--primary-green)', color: 'var(--primary-green)', padding: '5px 15px', cursor: 'pointer', fontSize: '0.6rem' }}>+ ADD PERSON</button>
              </div>
              
              {formData.contacts.map((c, i) => (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 40px', gap: '1rem', marginBottom: '1rem', alignItems: 'end' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.6rem', color: 'var(--text-secondary)' }}>NAME</label>
                    <input value={c.name} onChange={e => updateContact(i, 'name', e.target.value)} style={{ width: '100%', padding: '0.6rem', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.6rem', color: 'var(--text-secondary)' }}>POSITION</label>
                    <input value={c.role} onChange={e => updateContact(i, 'role', e.target.value)} style={{ width: '100%', padding: '0.6rem', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.6rem', color: 'var(--text-secondary)' }}>PHONE</label>
                    <input value={c.phone} onChange={e => updateContact(i, 'phone', e.target.value)} style={{ width: '100%', padding: '0.6rem', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }} />
                  </div>
                  <button type="button" onClick={() => removeContact(i)} style={{ background: 'none', border: 'none', color: 'var(--accent-red)', cursor: 'pointer', fontSize: '1.2rem' }}>×</button>
                </div>
              ))}
            </div>
          )}

          {/* SECTION 2: MACHINE ELEMENT */}
          <div style={{ marginBottom: '3rem' }}>
            <h2 className="brand-font" style={{ fontSize: '1.2rem', color: 'white', marginBottom: '1.5rem', letterSpacing: '2px' }}>
              02 / MACHINE ELEMENT
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem' }}>
              <div className="form-group">
                <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>VIN (VEHICLE ID)</label>
                <input 
                  type="text" required value={formData.vin}
                  onChange={e => setFormData({...formData, vin: e.target.value})}
                  style={{ width: '100%', padding: '0.8rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }}
                />
              </div>
              <div className="form-group">
                <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>MAKE / MODEL</label>
                <input type="text" required value={formData.make} onChange={e => setFormData({...formData, make: e.target.value})} style={{ width: '100%', padding: '0.8rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }} />
              </div>
              <div className="form-group">
                <label style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>ENGINE CONFIG</label>
                <select value={formData.engineConfig} onChange={e => setFormData({...formData, engineConfig: e.target.value})} style={{ width: '100%', padding: '0.8rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }}>
                  <option value="V8 Diesel">V8 Diesel</option>
                  <option value="Inline-6 Petrol">Inline-6 Petrol</option>
                  <option value="V6 Turbo">V6 Turbo</option>
                </select>
              </div>
            </div>
          </div>

          <button type="submit" disabled={isSubmitting} className="btn-primary" style={{ width: '100%', padding: '1.5rem' }}>
            {isSubmitting ? 'INITIALIZING...' : 'ONBOARD CLIENT & MACHINE'}
          </button>
        </form>
      </div>

      {clientHistory && (
        <aside className="glass-card" style={{ padding: '2rem', border: `1px solid ${clientHistory.lifetimeValue > 5000 ? 'var(--accent-red)' : 'var(--primary-green)'}` }}>
          <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
             <p style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>LIFETIME VALUE (VIP STATUS)</p>
             <div style={{ 
               fontSize: '1.8rem', 
               fontWeight: 'bold', 
               color: clientHistory.lifetimeValue > 5000 ? '#FFD700' : 'var(--primary-green)',
               textShadow: '0 0 10px rgba(0,255,0,0.2)'
             }}>
               ${clientHistory.lifetimeValue?.toFixed(2) || '0.00'}
             </div>
             {clientHistory.lifetimeValue > 5000 && (
               <div style={{ fontSize: '0.5rem', color: '#FFD700', fontWeight: 'bold', letterSpacing: '2px', marginTop: '5px' }}>★ RACING GOLD VIP ★</div>
             )}
          </div>

          <h3 className="brand-font" style={{ fontSize: '0.7rem', color: 'var(--primary-green)', marginBottom: '1.5rem' }}>HISTORY: {clientHistory.name}</h3>
          
          <div style={{ marginBottom: '2rem' }}>
            <p style={{ fontSize: '0.5rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Current Fleet ({clientHistory.vehicles?.length})</p>
            {clientHistory.vehicles?.map((v: any) => (
              <div key={v.vin} style={{ padding: '0.8rem 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ fontSize: '0.7rem', fontWeight: 'bold' }}>{v.make} {v.model}</div>
                <div style={{ fontSize: '0.5rem', color: 'var(--text-secondary)' }}>VIN: {v.vin}</div>
              </div>
            ))}
          </div>

          <div>
            <p style={{ fontSize: '0.5rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Financial Oversight</p>
            {clientHistory.jobCards?.map((jc: any) => (
              <div key={jc.id} style={{ padding: '0.8rem 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontSize: '0.6rem' }}>Job #{jc.id.slice(-4)}</div>
                <div style={{ 
                  fontSize: '0.5rem', 
                  color: jc.invoice?.status === 'PAID' ? 'var(--primary-green)' : 'var(--accent-red)',
                  fontWeight: 'bold'
                }}>
                  {jc.invoice?.status || 'UNPAID'}
                </div>
              </div>
            ))}
          </div>
        </aside>
      )}

    </div>
  );
}
