import React from 'react';
import Navbar from '@/components/layout/Navbar';
import BeforeAfterSlider from '@/components/customer/BeforeAfterSlider';
import Link from 'next/link';

interface GalleryProject {
  id: string;
  title: string;
  category: string;
  description: string;
  beforeImage: string;
  afterImage: string;
  specs: {
    lead: string;
    parts: string;
    time: string;
    ref: string;
  };
}

const projects: GalleryProject[] = [
  {
    id: '1',
    title: 'LAND CRUISER PRADO J150 OVERHAUL',
    category: 'TOYOTA',
    description: '150,000km Major Engine Teardown & Reconstruction. Restoring factory compression and cooling efficiency.',
    beforeImage: '/assets/rusty_v8_engine_before_1775533000596.png',
    afterImage: '/assets/mechanical_repairs_v8_1775305289931.png',
    specs: {
      lead: 'Eng. Everight Manyere',
      parts: 'Genuine GUD / Schneider',
      time: '24 Hours',
      ref: 'SIM-0988-V'
    }
  },
  {
    id: '2',
    title: 'DEFENDER EXPEDITION DRIVETRAIN',
    category: 'LAND ROVER',
    description: 'Heavy-duty 4x4 differential replacement and gearbox tuning for off-road reliability in the Eastern Highlands.',
    beforeImage: '/assets/rusty_v8_engine_before_1775533000596.png', // Fallback for demo
    afterImage: '/assets/4x4_specialist_prado_1775305256369.png',
    specs: {
      lead: 'Atipaishe',
      parts: 'Genuine Land Rover HD',
      time: '48 Hours',
      ref: 'SIM-1022-X'
    }
  },
  {
    id: '3',
    title: 'MERCEDES-BENZ GLE DIAGNOSTICS',
    category: 'MERCEDES',
    description: 'Advanced ECU sensor fault tracing and circuit restoration to eliminate limp-mode failures.',
    beforeImage: '/assets/rusty_v8_engine_before_1775533000596.png', // Fallback for demo
    afterImage: '/assets/advanced_diagnostics_tablet_1775305274351.png',
    specs: {
      lead: 'Eng. Everight Manyere',
      parts: 'Bosch / Mercedes OEM',
      time: '12 Hours',
      ref: 'SIM-0844-E'
    }
  }
];

export default function GalleryPage() {
  return (
    <main style={{ minHeight: '100vh', background: '#050705', color: 'white' }}>
      <Navbar />
      
      <header style={{ padding: '6rem 2rem 2rem', textAlign: 'center' }}>
        <h1 className="brand-font" style={{ fontSize: '3rem', marginBottom: '1rem', letterSpacing: '4px' }}>
          PROVEN <span style={{ color: 'var(--primary-green)' }}>PERFORMANCE</span>
        </h1>
        <p className="text-secondary" style={{ maxWidth: '600px', margin: '0 auto', fontSize: '0.9rem', lineHeight: '1.6' }}>
          Witness the "Spectrum Transformation." From critical failure to precision performance, 
          these case studies are the audited evidence of our engineering excellence.
        </p>
        
        {/* FILTERS */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '3rem', flexWrap: 'wrap' }}>
          <div className="filter-tag active">ALL</div>
          <div className="filter-tag">LAND ROVER</div>
          <div className="filter-tag">TOYOTA</div>
          <div className="filter-tag">MERCEDES</div>
          <div className="filter-tag">V8 SPECIALIST</div>
        </div>
      </header>

      <section style={{ padding: '2rem', maxWidth: '1400px', margin: '0 auto' }}>
        <div className="gallery-grid">
          {projects.map((project) => (
            <div key={project.id} className="gallery-card">
              <BeforeAfterSlider 
                beforeImage={project.beforeImage} 
                afterImage={project.afterImage} 
              />
              
              <div style={{ padding: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <span style={{ fontSize: '0.7rem', fontWeight: '900', color: 'var(--primary-green)', letterSpacing: '1px' }}>
                    {project.category}
                  </span>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                    REF: {project.specs.ref}
                  </span>
                </div>
                
                <h3 className="brand-font" style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>{project.title}</h3>
                <p className="text-secondary" style={{ fontSize: '0.85rem', lineHeight: '1.7', marginBottom: '2rem' }}>
                  {project.description}
                </p>
                
                <div style={{ 
                  background: 'rgba(255,255,255,0.03)', 
                  padding: '1.5rem', 
                  borderRadius: '8px', 
                  border: '1px solid rgba(255,255,255,0.05)' 
                }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', fontSize: '0.75rem' }}>
                    <div>
                      <div style={{ color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>LEAD ENGINEER</div>
                      <div style={{ fontWeight: '700' }}>{project.specs.lead}</div>
                    </div>
                    <div>
                      <div style={{ color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>PARTS VERIFIED</div>
                      <div style={{ fontWeight: '700', color: 'var(--primary-green)' }}>{project.specs.parts}</div>
                    </div>
                    <div>
                      <div style={{ color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>TURNAROUND</div>
                      <div style={{ fontWeight: '700' }}>{project.specs.time}</div>
                    </div>
                    <div>
                      <div style={{ color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>STATUS</div>
                      <div style={{ fontWeight: '700', color: '#39FF14' }}>CERTIFIED ✨</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section style={{ padding: '8rem 2rem', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <h2 className="brand-font" style={{ fontSize: '2rem', marginBottom: '2rem' }}>
          SEE THE DIFFERENCE <span style={{ color: 'var(--primary-green)' }}>PRECISION</span> MAKES
        </h2>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
          <Link href="/booking" className="btn-primary" style={{ textDecoration: 'none' }}>SCHEDULE SERVICE</Link>
          <button className="btn-sos" onClick={() => (window as any).triggerSOSRescue?.()}>SOS BREAKDOWN</button>
        </div>
      </section>

      <footer style={{ padding: '4rem 2rem', textAlign: 'center', background: '#000', color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
        &copy; 2026 SPECTRUM IGNITION MOTORS. <br />
        REINVENTING YOUR RIDE IN STYLE.
      </footer>
    </main>
  );
}
