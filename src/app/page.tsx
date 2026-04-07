import Navbar from '@/components/layout/Navbar';
import Link from 'next/link';
import Image from 'next/image';
import EditorialTile from '@/components/customer/EditorialTile';
import TestimonialCard from '@/components/customer/TestimonialCard';

export default function Home() {
  return (
    <>
      {/* 1. THE DIGITAL SHOWROOM: HERO SECTION */}
      <header style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
        <Navbar />
        
        {/* Cinematic Video Background Placeholder */}
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1 }}>
          <Image 
            src="/assets/repairs.png" 
            alt="Workshop Diagnostics" 
            fill 
            sizes="100vw"
            style={{ objectFit: 'cover', filter: 'brightness(0.35)' }} 
            priority
          />
          <div style={{ 
            position: 'absolute', 
            top: 0, 
            left: 0, 
            width: '100%', 
            height: '100%', 
            background: 'radial-gradient(circle at center, transparent 0%, rgba(0,0,0,0.9) 100%)' 
          }} />
        </div>

        <div style={{ 
          height: '100%', 
          display: 'flex', 
          flexDirection: 'column', 
          justifyContent: 'center', 
          alignItems: 'center', 
          textAlign: 'center',
          padding: '0 2rem'
        }}>
          <h1 className="metallic-text" style={{ 
            fontSize: 'clamp(2.5rem, 10vw, 6rem)', 
            fontWeight: '900', 
            lineHeight: '0.9',
            marginBottom: '1rem',
            textShadow: '0 10px 30px rgba(0,0,0,0.5)'
          }}>
            REINVENTING YOUR <br />
            <span style={{ color: 'var(--primary-green)' }}>RIDE IN STYLE.</span>
          </h1>
          
          <p className="brand-font" style={{ 
            fontSize: '1.2rem', 
            color: 'white', 
            marginBottom: '3rem',
            letterSpacing: '4px'
          }}>
            HARARE'S PREMIER 4X4 & LUXURY ENGINEERING SPECIALISTS. <br />
            <span style={{ color: 'var(--accent-red)', fontWeight: 'bold' }}>24-HOUR TURNAROUND FOCUS.</span>
          </p>

          <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '4rem' }}>
            <Link href="/booking" className="btn-primary" style={{ padding: '1.2rem 3.5rem', fontSize: '1.1rem' }}>
              BOOK SERVICE
            </Link>
          </div>

          <div style={{ 
            display: 'flex', 
            gap: '3rem', 
            background: 'rgba(255,255,255,0.02)', 
            padding: '1.5rem 3rem', 
            borderRadius: '100px', 
            backdropFilter: 'blur(10px)',
            border: '1px solid var(--glass-border)'
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: '900', color: 'var(--primary-green)' }}>10+</div>
              <div style={{ fontSize: '0.6rem', color: 'var(--text-secondary)' }}>YEARS EXPERIENCE</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: '900', color: 'var(--primary-green)' }}>500+</div>
              <div style={{ fontSize: '0.6rem', color: 'var(--text-secondary)' }}>VEHICLES SERVICED</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: '900', color: 'var(--primary-green)' }}>100%</div>
              <div style={{ fontSize: '0.6rem', color: 'var(--text-secondary)' }}>GENUINE PARTS</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: '900', color: 'var(--primary-green)' }}>24hr</div>
              <div style={{ fontSize: '0.6rem', color: 'var(--text-secondary)' }}>AVG. TURNAROUND</div>
            </div>
          </div>
        </div>

        {/* SOS PULSATING BUTTON */}
        {/* SOS PULSATING BUTTON - FUNCTIONAL TRIGGER */}
        <a 
          href="https://wa.me/263778374596?text=🚨%20URGENT%20EMERGENCY%3A%20I%20have%20a%20vehicle%20breakdown%20and%20need%20immediate%20assistance.%20Please%20respond%20now." 
          target="_blank"
          rel="noopener noreferrer"
          className="btn-sos" 
          style={{ 
            position: 'fixed', 
            bottom: '2rem', 
            right: '2rem', 
            zIndex: 9999, /* Boosted to avoid Netlify/Overlay blocks */
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '1.2rem 2.5rem',
            textDecoration: 'none',
            color: 'white'
          }}
        >
          <span style={{ fontSize: '1.5rem' }}>🚨</span>
          SOS BREAKDOWN & TOWING
        </a>
      </header>

      {/* 2. THE TRUST FACTOR: EDITORIAL GRID */}
      <section style={{ padding: '8rem 2rem', background: '#050705' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <h2 className="brand-font" style={{ textAlign: 'center', marginBottom: '4rem', fontSize: '2rem' }}>
            ENGINEERED <span style={{ color: 'var(--primary-green)' }}>PRECISION</span>
          </h2>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '2rem' 
          }}>
            <EditorialTile 
              title="ROUTINE MAINTENANCE" 
              imagePath="/assets/routine_maintenance.png" 
              description="Premium Fluids, Genuine GUD/Schneider Filters. Essential longevity for your vehicle."
            />
            <EditorialTile 
              title="4X4 SPECIALISTS" 
              imagePath="/assets/4x4_specialist.png" 
              description="Expert care for Land Rover Defender, Toyota Prado, & All 4x4 Drivetrains."
            />
            <EditorialTile 
              title="ADVANCED DIAGNOSTICS" 
              imagePath="/assets/diagnostics.png" 
              description="Computer Diagnostics & Electrical Fault Tracing using the latest industrial tablets."
            />
            <EditorialTile 
              title="MECHANICAL REPAIRS" 
              imagePath="/assets/repairs.png" 
              description="Engine Overhauls, Transmission, Brakes, & Full Drivetrain restoration."
            />
          </div>

          <div style={{ marginTop: '5rem', textAlign: 'center' }}>
            <p className="text-secondary" style={{ marginBottom: '2rem', fontSize: '0.9rem' }}>
              SPECIALISTS IN MERCEDES-BENZ · TOYOTA · NISSAN · FORD · RENAULT · AUDI · INFINITI · HONDA · LAND ROVER · BMW
            </p>
          </div>
        </div>
      </section>

      {/* 3. TESTIMONIALS SECTION */}
      <section style={{ padding: '8rem 2rem', background: 'var(--background-dark)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 className="brand-font" style={{ textAlign: 'center', marginBottom: '4rem', fontSize: '2rem' }}>
            TRUSTED BY <span style={{ color: 'var(--primary-green)' }}>HUNDREDS</span>
          </h2>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
            gap: '2rem' 
          }}>
            <TestimonialCard 
              quote="The team diagnosed an electrical fault two other garages completely missed. Professional, honest, and fast."
              author="S. Moyo"
              location="Harare"
            />
            <TestimonialCard 
              quote="My Land Rover had major suspension issues. Spectrum had it running perfectly within a day. Truly impressive."
              author="T. Chikwanda"
              location="Harare"
            />
            <TestimonialCard 
              quote="We serviced our fleet of 8 vehicles here. They were transparent about every cost and delivered on time."
              author="K. Mutasa"
              location="Fleet Manager"
            />
            <TestimonialCard 
              quote="Best Mercedes specialist I have found in Zimbabwe. They know these vehicles inside out."
              author="R. Dube"
              location="Harare"
            />
          </div>
        </div>
      </section>

      {/* 4. THE PEOPLE BEHIND EVERY REPAIR (TEAM) */}
      <section style={{ padding: '8rem 2rem', background: '#050705' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 className="brand-font" style={{ textAlign: 'center', marginBottom: '4rem', fontSize: '2rem' }}>
            THE PEOPLE BEHIND <span style={{ color: 'var(--primary-green)' }}>EVERY REPAIR</span>
          </h2>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', 
            gap: '4rem' 
          }}>
            <div className="glass-card" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
              <div style={{ position: 'relative', width: '150px', height: '150px', borderRadius: '50%', overflow: 'hidden', border: '3px solid var(--primary-green)' }}>
                <Image src="/assets/engineer.png" alt="Eng. Everight Manyere" fill sizes="150px" style={{ objectFit: 'cover' }} />
              </div>
              <div style={{ flex: 1 }}>
                <div className="brand-font" style={{ color: 'var(--primary-green)', marginBottom: '0.5rem' }}>ENG. EVERIGHT MANYERE</div>
                <div style={{ fontSize: '0.7rem', color: 'white', fontWeight: 'bold', marginBottom: '0.5rem' }}>FOUNDER & LEAD ENGINEER</div>
                <p className="text-secondary" style={{ fontSize: '0.8rem', lineHeight: '1.4' }}>
                  10+ years in automotive engineering. Specialist in engine rebuilds, 4x4 work, and advanced diagnostics.
                </p>
              </div>
            </div>

            <div className="glass-card" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
              <div style={{ position: 'relative', width: '150px', height: '150px', borderRadius: '50%', overflow: 'hidden', border: '3px solid var(--primary-green)' }}>
                <Image src="/assets/technician.png" alt="Atipaishe Manyere" fill sizes="150px" style={{ objectFit: 'cover' }} />
              </div>
              <div style={{ flex: 1 }}>
                <div className="brand-font" style={{ color: 'var(--primary-green)', marginBottom: '0.5rem' }}>ATIPAISHE MANYERE</div>
                <div style={{ fontSize: '0.7rem', color: 'white', fontWeight: 'bold', marginBottom: '0.5rem' }}>TECHNICIAN</div>
                <p className="text-secondary" style={{ fontSize: '0.8rem', lineHeight: '1.4' }}>
                  Maintenance specialist. Known for attention to detail across all vehicle makes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FOOTER & CONTACT */}
      <footer style={{ 
        padding: '6rem 2rem 3rem', 
        borderTop: '1px solid var(--glass-border)',
        background: 'var(--background-dark)'
      }}>
        <div style={{ 
          maxWidth: '1200px', 
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '4rem',
          textAlign: 'left',
          marginBottom: '4rem'
        }}>
          <div>
            <div className="brand-font" style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>
              SPECTRUM <span style={{ color: 'var(--primary-green)' }}>IGNITION</span>
            </div>
            <p className="text-secondary" style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>
              Willowvale Road, Harare, Zimbabwe <br />
              Mon – Sat: 7:00 AM – 6:00 PM <br />
              <strong style={{ color: 'white' }}>everightmanyere05@gmail.com</strong>
            </p>
          </div>
          
          <div>
            <h4 className="brand-font" style={{ fontSize: '0.8rem', marginBottom: '1.5rem', color: 'var(--primary-green)' }}>EMERGENCY CONTACTS</h4>
            <div style={{ fontSize: '0.9rem', color: 'white', lineHeight: '2' }}>
              Eng. Everight: +263 778 374 596 <br />
              Atipaishe: +263 782 101 480
            </div>
            
            <div className="social-icon-box">
              <a href="https://www.facebook.com/everight.manyere.5" target="_blank" rel="noopener noreferrer" className="social-icon" title="Follow us on Facebook">
                <svg viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href="https://wa.me/263778374596?text=🚨%20URGENT%20SOS%20-%20Everight" target="_blank" rel="noopener noreferrer" className="social-icon" title="Everight - Emergency 1">
                <svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
              </a>
              <a href="https://wa.me/263782101480?text=🚨%20URGENT%20SOS%20-%20Atipaishe" target="_blank" rel="noopener noreferrer" className="social-icon" title="Atipaishe - Emergency 2">
                <svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="brand-font" style={{ fontSize: '0.8rem', marginBottom: '1.5rem', color: 'var(--primary-green)' }}>WORKMANSHIP GUARANTEE</h4>
            <p className="text-secondary" style={{ fontSize: '0.8rem', lineHeight: '1.6' }}>
              Every repair is backed by our promise. If any issue related to our work arises, we address it at no additional cost.
            </p>
          </div>
        </div>

        <p className="text-secondary" style={{ fontSize: '0.7rem', textAlign: 'center', borderTop: '1px solid var(--glass-border)', paddingTop: '2rem' }}>
          © 2026 SPECTRUM IGNITION MOTORS. POWERED BY DRIVE-SYNC ERP.
        </p>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <a 
        href="https://wa.me/263778374596" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="whatsapp-float"
        title="Direct Engineering Support"
      >
        <svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
      </a>
    </>
  );
}
