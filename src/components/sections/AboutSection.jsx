import React from 'react';
import { BRAND_CONFIG } from '../../data/assets';
import { Target, Award, Users, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="section-wrapper" aria-label="About Us">
      <div className="content-container">
        <div className="section-header-editorial">
          <div className="section-kicker-tag">
            <span className="kicker-line" />
            <span>Company Overview & Philosophy</span>
          </div>

          <div className="section-header-row">
            <div>
              <h2 className="section-title-large">Direct Property Discovery in Hyderabad</h2>
              <p className="section-subtitle-description">
                Connecting genuine property buyers directly with title owners and leading developers — eliminating intermediate brokerage, cutting prices, and protecting your capital.
              </p>
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '32px',
            marginBottom: '48px'
          }}
        >
          {/* Mission */}
          <div
            style={{
              background: '#FFFFFF',
              border: '1px solid #E2E8F0',
              borderRadius: '16px',
              padding: '36px',
              boxShadow: '0 2px 10px rgba(0, 0, 0, 0.03)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#059669', marginBottom: '16px' }}>
              <Target size={22} />
              <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#0F172A', margin: 0 }}>Our Mission</h3>
            </div>
            <p style={{ fontSize: '14.5px', lineHeight: '1.7', color: '#64748B', fontWeight: 400 }}>
              To provide a transparent, 100% direct-owner real estate discovery experience in Hyderabad. We cut out middleman brokerage commissions and pass those direct savings straight to our buyers so that not a single rupee of their money is wasted.
            </p>
          </div>

          {/* Value Guarantee */}
          <div
            style={{
              background: '#FFFFFF',
              border: '1px solid #E2E8F0',
              borderRadius: '16px',
              padding: '36px',
              boxShadow: '0 2px 10px rgba(0, 0, 0, 0.03)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#059669', marginBottom: '16px' }}>
              <Award size={22} />
              <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#0F172A', margin: 0 }}>Our Price Guarantee</h3>
            </div>
            <p style={{ fontSize: '14.5px', lineHeight: '1.7', color: '#64748B', fontWeight: 400 }}>
              "In Hyderabad, if anyone offers a better price than us, you can absolutely buy from them." Because we negotiate directly with title owners and eliminate multi-tier agent commissions, our rates remain unbeatable across Hyderabad.
            </p>
          </div>

          {/* Offerings & Consultation */}
          <div
            style={{
              background: '#FFFFFF',
              border: '1px solid #E2E8F0',
              borderRadius: '16px',
              padding: '36px',
              boxShadow: '0 2px 10px rgba(0, 0, 0, 0.03)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#059669', marginBottom: '16px' }}>
              <ShieldCheck size={22} />
              <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#0F172A', margin: 0 }}>Verified Offerings</h3>
            </div>
            <p style={{ fontSize: '14.5px', lineHeight: '1.7', color: '#64748B', fontWeight: 400 }}>
              Specialized advisory across Open Plots, Venture Plots, Flats & High-Rise Apartments, Independent Houses, and Best Area Investment Consultation along Kokapet Neopolis, Tellapur, Shankarpally, and the Outer Ring Road.
            </p>
          </div>
        </div>

        {/* Coverage Highlights Bar */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '24px',
            padding: '24px 32px',
            background: '#F8FAFC',
            borderRadius: '16px',
            border: '1px solid #E2E8F0',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#0F172A', fontSize: '14.5px', fontWeight: 600 }}>
            <CheckCircle2 size={18} color="#059669" />
            <span>Open Plots (HMDA & DTCP)</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#0F172A', fontSize: '14.5px', fontWeight: 600 }}>
            <CheckCircle2 size={18} color="#059669" />
            <span>Gated Venture Plots</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#0F172A', fontSize: '14.5px', fontWeight: 600 }}>
            <CheckCircle2 size={18} color="#059669" />
            <span>Flats & High-Rise Gated Communities</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#0F172A', fontSize: '14.5px', fontWeight: 600 }}>
            <CheckCircle2 size={18} color="#059669" />
            <span>Independent Houses & Villas</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#0F172A', fontSize: '14.5px', fontWeight: 600 }}>
            <CheckCircle2 size={18} color="#059669" />
            <span>Best Area & Investment Consultation</span>
          </div>
        </div>
      </div>
    </section>
  );
}
