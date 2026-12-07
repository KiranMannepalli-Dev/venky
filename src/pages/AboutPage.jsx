import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Target, Award, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import LuxuryScene3D from '../components/3d/LuxuryScene3D';
import { useGsapScrollTrigger } from '../hooks/useGsapScrollTrigger';

export default function AboutPage() {
  const aboutContainerRef = useRef(null);

  // Initialize GSAP scroll animations
  useGsapScrollTrigger(aboutContainerRef);

  return (
    <div ref={aboutContainerRef} className="about-page-view">
      <section className="section-wrapper" style={{ position: 'relative', overflow: 'hidden' }} aria-label="About Us - Direct Real Estate in Hyderabad">
        {/* Subtle 3D Ambient WebGL Background */}
        <LuxuryScene3D style={{ opacity: 0.18 }} />

        <div className="content-container" style={{ position: 'relative', zIndex: 10 }}>
          {/* Header */}
          <div className="section-header-editorial">
            <div className="section-kicker-tag">
              <span className="kicker-line" />
              <span>Company Overview & Philosophy</span>
            </div>

            <div className="section-header-row">
              <div>
                <h1 className="section-title-large">Direct Property Discovery in Hyderabad</h1>
                <p className="section-subtitle-description">
                  Connecting property buyers directly with genuine title owners and leading developers — eliminating intermediate brokerage, cutting inflated prices, and strictly protecting your capital.
                </p>
              </div>
            </div>
          </div>

          {/* 3 Core Overview Cards (Snug Fit, Reduced Spaces) */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '16px',
              marginBottom: '20px'
            }}
          >
            {/* Mission */}
            <div
              className="about-core-card"
              style={{
                background: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '12px',
                padding: '22px 20px',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.03)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#059669', marginBottom: '10px' }}>
                <Target size={20} />
                <h2 style={{ fontSize: '18px', fontWeight: 700, color: '#0F172A', margin: 0 }}>Our Mission</h2>
              </div>
              <p style={{ fontSize: '14px', lineHeight: '1.6', color: '#64748B', margin: 0 }}>
                To provide a transparent, 100% direct-owner real estate discovery experience in Hyderabad. We cut out middleman brokerage commissions and pass those direct savings straight to our buyers so that not a single rupee of their money is wasted.
              </p>
            </div>

            {/* Price Guarantee */}
            <div
              className="about-core-card"
              style={{
                background: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '12px',
                padding: '22px 20px',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.03)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#059669', marginBottom: '10px' }}>
                <Award size={20} />
                <h2 style={{ fontSize: '18px', fontWeight: 700, color: '#0F172A', margin: 0 }}>Our Price Guarantee</h2>
              </div>
              <p style={{ fontSize: '14px', lineHeight: '1.6', color: '#64748B', margin: 0 }}>
                "In Hyderabad, if anyone offers a better price than us, you can absolutely buy from them." Because we negotiate directly with title owners and eliminate multi-tier agent commissions, our rates remain unbeatable across Hyderabad.
              </p>
            </div>

            {/* Verified Offerings */}
            <div
              className="about-core-card"
              style={{
                background: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '12px',
                padding: '22px 20px',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.03)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#059669', marginBottom: '10px' }}>
                <ShieldCheck size={20} />
                <h2 style={{ fontSize: '18px', fontWeight: 700, color: '#0F172A', margin: 0 }}>Verified Offerings</h2>
              </div>
              <p style={{ fontSize: '14px', lineHeight: '1.6', color: '#64748B', margin: 0 }}>
                Specialized advisory across Open Plots, Venture Plots, Flats & High-Rise Apartments, and Independent Houses along Kokapet Neopolis, Tellapur, Shankarpally, and the Outer Ring Road.
              </p>
            </div>
          </div>

          {/* Offerings Summary Bar (Snug) */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '16px',
              padding: '16px 24px',
              background: '#F8FAFC',
              borderRadius: '12px',
              border: '1px solid #E2E8F0',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '10px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#0F172A', fontSize: '13.5px', fontWeight: 600 }}>
              <CheckCircle2 size={16} color="#059669" />
              <span>Open Plots (HMDA & DTCP)</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#0F172A', fontSize: '13.5px', fontWeight: 600 }}>
              <CheckCircle2 size={16} color="#059669" />
              <span>Gated Venture Plots</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#0F172A', fontSize: '13.5px', fontWeight: 600 }}>
              <CheckCircle2 size={16} color="#059669" />
              <span>Flats & High-Rise Apartments</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#0F172A', fontSize: '13.5px', fontWeight: 600 }}>
              <CheckCircle2 size={16} color="#059669" />
              <span>Independent Houses & Villas</span>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Advisory Pillars */}
      <WhyChooseUs />

      {/* CTA to Properties or Contact (Snug, Minimal Required Space) */}
      <section className="section-wrapper" style={{ padding: '28px 36px', textAlign: 'center' }}>
        <div className="content-container">
          <h2 style={{ fontSize: '24px', fontWeight: 800, color: '#0F172A', margin: '0 0 8px 0' }}>
            Ready to Connect Directly with Owners?
          </h2>
          <p style={{ fontSize: '14.5px', color: '#64748B', maxWidth: '640px', margin: '0 auto 20px' }}>
            Browse verified listings across Hyderabad or request an official quotation tailored to your specific budget and location preferences.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/properties" className="btn-card-primary" style={{ height: '42px', padding: '0 24px', fontSize: '13.5px', textDecoration: 'none' }}>
              <span>View Properties</span>
              <ArrowRight size={15} />
            </Link>
            <Link to="/contact" className="btn-card-secondary" style={{ height: '42px', padding: '0 24px', fontSize: '13.5px', textDecoration: 'none' }}>
              <span>Contact Advisory Desk</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
