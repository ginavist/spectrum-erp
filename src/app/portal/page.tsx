'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import ProgressBar from '@/components/customer/ProgressBar';
import ProcessProofGallery from '@/components/customer/ProcessProofGallery';
import FleetDashboard from '@/components/customer/FleetDashboard';
import FinancialHistory from '@/components/customer/FinancialHistory';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import QuoteApproval from '@/components/customer/QuoteApproval';

function PortalContent() {
  const searchParams = useSearchParams();
  const isGuest = searchParams.get('guest') === 'true';
  const [userData, setUserData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(!isGuest);

  useEffect(() => {
    if (!isGuest) {
      const fetchProfile = async () => {
        try {
          const resp = await fetch('/api/portal/profile');
          const data = await resp.json();
          if (resp.ok) setUserData(data);
        } catch (err) {
          console.error('Failed to load profile', err);
        } finally {
          setIsLoading(false);
        }
      };
      fetchProfile();
    }
  }, [isGuest]);

  if (isGuest) {
    return (
      <main style={{ padding: '8rem 2rem 4rem', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <h1 className="metallic-text" style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>SPECTRUM <span style={{ color: 'var(--primary-green)' }}>INSIGHTS</span></h1>
          <p className="brand-font" style={{ fontSize: '0.8rem', color: 'white', letterSpacing: '4px' }}>EXPERT AUTOMOTIVE GUIDANCE | OPEN ACCESS</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '6rem' }}>
          <div className="glass-card" style={{ padding: '2.5rem', borderTop: '4px solid var(--primary-green)' }}>
            <h3 className="brand-font" style={{ fontSize: '1rem', color: 'var(--primary-green)', marginBottom: '1.5rem' }}>01 / THE GUD STANDARD</h3>
            <p className="text-secondary" style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>
              Why we only use GUD Filters: In Harare's dust and heat, cheap filters fail 40% faster. Spectrum guarantees 100% genuine GUD protection for every oil change.
            </p>
          </div>
          <div className="glass-card" style={{ padding: '2.5rem', borderTop: '4px solid var(--accent-red)' }}>
            <h3 className="brand-font" style={{ fontSize: '1rem', color: 'var(--accent-red)', marginBottom: '1.5rem' }}>02 / V8 LONGEVITY</h3>
            <p className="text-secondary" style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>
              Your V8 engine requires specific diagnostic sweeps every 10,000km to prevent injector carbon build-up. Common in Land Cruiser and Defender 70 series.
            </p>
          </div>
          <div className="glass-card" style={{ padding: '2.5rem', borderTop: '4px solid white' }}>
            <h3 className="brand-font" style={{ fontSize: '1rem', color: 'white', marginBottom: '1.5rem' }}>03 / 24HR FOCUS</h3>
            <p className="text-secondary" style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>
              Our workflow is optimized for speed without compromise. Once onboarded, your vehicle enters a high-precision pipeline designed for a 24-hour turnaround.
            </p>
          </div>
        </div>

        <section style={{ textAlign: 'center', background: 'rgba(255,255,255,0.02)', padding: '5rem 2rem', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
          <h2 className="brand-font" style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>READY TO <span style={{ color: 'var(--primary-green)' }}>ONBOARD?</span></h2>
          <p className="text-secondary" style={{ maxWidth: '600px', margin: '0 auto 3rem', fontSize: '0.9rem' }}>
            To view live workshop progress, GPS tracking, and hi-res proof of repair for your specific vehicle, please sign in or register your fleet.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
            <Link href="/portal/login" className="btn-primary" style={{ padding: '1rem 3rem', textDecoration: 'none' }}>MEMBER LOGIN</Link>
            <Link href="/portal/register" style={{ padding: '1rem 3rem', color: 'white', border: '1px solid rgba(255,255,255,0.1)', textDecoration: 'none', borderRadius: '4px' }}>NEW CLIENT SIGN UP</Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main style={{ padding: '8rem 2rem 4rem', maxWidth: '1400px', margin: '0 auto' }}>
      {/* Welcome & Financial Snapshot */}
      <div style={{ display: 'flex', gap: '2rem', marginBottom: '4rem' }}>
        <div style={{ flex: 1 }}>
          <h1 className="metallic-text" style={{ fontSize: '3rem', marginBottom: '0.5rem', textTransform: 'uppercase' }}>
            WELCOME, {isLoading ? '...' : (userData?.name || 'VALUED CLIENT')}
          </h1>
          <p className="brand-font" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', letterSpacing: '4px' }}>
            MY SPECTRUM HUB | SPECTRUM IGNITION MOTORS
          </p>

          <div style={{ display: 'flex', gap: '1.5rem', marginTop: '2rem' }}>
             <Link href="/portal/profile" className="glass-card" style={{ padding: '0.8rem 1.5rem', fontSize: '0.75rem', textDecoration: 'none', color: 'white', fontWeight: 'bold' }}>
               MANAGE MY PROFILE
             </Link>
             <button 
               onClick={() => window.location.href = '/'}
               style={{ 
                 padding: '0.8rem 1.5rem', 
                 fontSize: '0.75rem', 
                 background: 'rgba(255,255,255,0.05)', 
                 border: '1px solid var(--glass-border)', 
                 borderRadius: '12px', 
                 color: 'var(--accent-red)', 
                 fontWeight: 'bold',
                 cursor: 'pointer'
               }}
             >
               LOG OUT
             </button>
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <div className="glass-card" style={{ padding: '1.5rem 2.5rem', borderLeft: '4px solid var(--primary-green)', minWidth: '220px' }}>
            <div style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>LIFETIME SPEND (PAID)</div>
            <div style={{ fontSize: '1.5rem', fontWeight: '900', color: 'white' }}>${userData?.financials?.totalSpend?.toFixed(2) || '0.00'}</div>
          </div>
          <div className="glass-card" style={{ padding: '1.5rem 2.5rem', borderLeft: '4px solid var(--accent-red)', minWidth: '220px' }}>
            <div style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>OUTSTANDING BALANCE</div>
            <div style={{ fontSize: '1.5rem', fontWeight: '900', color: 'var(--accent-red)' }}>${userData?.financials?.outstanding?.toFixed(2) || '0.00'}</div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '3rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
          {/* Active Progress */}
          <section>
            <h2 className="brand-font" style={{ fontSize: '0.9rem', marginBottom: '2rem', color: 'white' }}>LIVE SERVICE PROGRESS [#{userData?.activeJobId || 'SIM-8842'}]</h2>
            <ProgressBar 
              currentStage={userData?.vehicles?.[0]?.progress > 90 ? 3 : 1} 
              technician={{ name: 'Atipaishe' }}
            />
          </section>

          {/* New Financial Ledger */}
          <section>
            <FinancialHistory history={userData?.financials?.history} />
          </section>

          {/* Fleet Status */}
          <section>
            <FleetDashboard 
              vehicles={userData?.vehicles} 
              isCorporate={userData?.type === 'COMPANY'}
            />
          </section>
        </div>

        <aside style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {/* Assigned Engineer Card */}
          <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'center', border: '1px solid var(--primary-green)' }}>
            <div style={{ position: 'relative', width: '50px', height: '50px', borderRadius: '50%', overflow: 'hidden', border: '1px solid var(--primary-green)' }}>
              <Image 
                src="/assets/engineer.png" 
                alt="Lead Engineer" 
                fill 
                sizes="50px"
                style={{ objectFit: 'cover' }} 
              />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '0.6rem', color: 'var(--text-secondary)' }}>ASSIGNED LEAD ENGINEER</div>
              <div className="brand-font" style={{ fontSize: '0.9rem', color: 'var(--primary-green)' }}>ENG. EVERIGHT MANYERE</div>
            </div>
          </div>

          {/* Process Proof Gallery Preview */}
          <section>
            <ProcessProofGallery 
              findings={userData?.activeJobFindings} 
              jobType={userData?.vehicles?.[0]?.vehicle?.toUpperCase()} 
            />
          </section>

          {/* Quote Approval Breakdown */}
          <section>
            <QuoteApproval 
              jobId={userData?.activeJobId || 'SIM-8842'} 
              total={655.00} 
              specificTerms={userData?.activeJobTerms || "V8 SPECIALIST OVERHAUL: Includes 6-month engine casing warranty. All GUD filters replaced with serialized genuine parts."}
            />
          </section>

          <div className="glass-card" style={{ padding: '2rem', border: '1px solid var(--accent-red)' }}>
            <h3 className="brand-font" style={{ fontSize: '0.8rem', marginBottom: '1.5rem', color: 'var(--accent-red)' }}>INSTANT PAYMENT</h3>
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <div style={{ flex: 1, padding: '0.8rem', background: '#34495e', borderRadius: '4px', textAlign: 'center', fontSize: '0.6rem' }}>ECOCASH</div>
              <div style={{ flex: 1, padding: '0.8rem', background: '#34495e', borderRadius: '4px', textAlign: 'center', fontSize: '0.6rem' }}>BANK PAY</div>
            </div>
            <button className="btn-sos" style={{ width: '100%', fontSize: '0.8rem' }}>SETTLE INVOICE</button>
          </div>
        </aside>
      </div>
    </main>
  );
}

export default function ClientPortal() {
  return (
    <>
      <Navbar />
      <Suspense fallback={<div style={{ padding: '10rem', textAlign: 'center', color: 'white' }}>SYNCING SPECTRUM DATA...</div>}>
         <PortalContent />
      </Suspense>
      <footer style={{ padding: '4rem 2rem', textAlign: 'center', borderTop: '1px solid var(--glass-border)' }}>
        <p className="text-secondary" style={{ fontSize: '0.7rem' }}>© 2026 SPECTRUM IGNITION MOTORS | YOUR DRIVE, OUR PRECISION.</p>
      </footer>
    </>
  );
}
