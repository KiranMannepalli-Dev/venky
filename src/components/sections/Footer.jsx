import React from 'react';
import { Link } from 'react-router-dom';
import { BRAND_CONFIG } from '../../data/assets';
import { HYDERABAD_LOCATIONS } from '../../data/locations';
import { ArrowUp, ShieldCheck } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer" aria-label="Site Footer">
      <div className="footer-bg-watermark" aria-hidden="true">
        NOVERA
      </div>
      <div className="content-container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="footer-top-grid">
          {/* Brand Column */}
          <div>
            <Link to="/" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ background: '#FFFFFF', borderRadius: '10px', padding: '4px 8px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                <img
                  src="/Novera%20True%20reality%20logo.png"
                  alt="Novera True Reality"
                  style={{ height: '48px', width: 'auto', objectFit: 'contain', display: 'block' }}
                />
              </div>
              <div>
                <span className="brand-name" style={{ fontSize: '16px', color: '#FFFFFF' }}>{BRAND_CONFIG.name}</span>
                <span className="brand-subtext" style={{ display: 'block', fontSize: '10px', color: '#94A3B8' }}>Hyderabad Direct Real Estate</span>
              </div>
            </Link>

            <p className="footer-brand-bio">
              The premier platform connecting buyers directly with genuine owners for Open Plots, Gated Venture Plots, Flats, and Independent Houses across Hyderabad. Zero intermediate brokerage.
            </p>

            <div style={{ marginTop: '20px', fontSize: '13px', color: '#64748B' }}>
              Tel: +91 88979 01867
              <br />
              Email: {BRAND_CONFIG.email}
            </div>
          </div>

          {/* Page Links */}
          <div>
            <h4 className="footer-column-title">Pages</h4>
            <ul className="footer-links-list">
              <li className="footer-link-item"><Link to="/">Home</Link></li>
              <li className="footer-link-item"><Link to="/properties">Properties</Link></li>
              <li className="footer-link-item"><Link to="/about">About Us</Link></li>
              <li className="footer-link-item"><Link to="/contact">Contact Us</Link></li>
              <li className="footer-link-item"><Link to="/contact">Get Quote</Link></li>
            </ul>
          </div>

          {/* Priority Corridors */}
          <div>
            <h4 className="footer-column-title">Key Hyderabad Corridors</h4>
            <ul className="footer-links-list">
              {HYDERABAD_LOCATIONS.slice(0, 6).map((loc) => (
                <li key={loc.id} className="footer-link-item">
                  <Link to="/properties" state={{ selectedLocation: loc.name }}>
                    {loc.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Policy */}
          <div>
            <h4 className="footer-column-title">Direct Owner Policy</h4>
            <p style={{ fontSize: '13px', lineHeight: '1.6', color: '#64748B', marginBottom: '16px' }}>
              "In Hyderabad, if anyone offers a better price than us, you can absolutely buy from them." We eliminate middleman commissions to save you money.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px' }}>
              <span style={{ color: '#059669', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
                <ShieldCheck size={16} />
                <span>Zero Brokerage Policy</span>
              </span>
              <span style={{ color: '#64748B' }}>Official Quotations on Request</span>
              <span style={{ color: '#64748B' }}>100% Clear Titles & TG-RERA Verified</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom-bar">
          <div>
            © {new Date().getFullYear()} {BRAND_CONFIG.name}. All Rights Reserved. Market: {BRAND_CONFIG.market}.
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <span style={{ color: '#64748B', fontSize: '13px' }}>
              Direct Owner Representation • Zero Brokerage • Quotations on Request
            </span>
            <button
              onClick={scrollToTop}
              className="btn-card-secondary"
              style={{ height: '36px', padding: '0 14px', fontSize: '12px' }}
              aria-label="Scroll to top of website"
            >
              <span>Back to Top</span>
              <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
