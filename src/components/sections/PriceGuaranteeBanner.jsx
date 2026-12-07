import React from 'react';
import { ShieldCheck, Award, Users, CheckCircle, ArrowRight, DollarSign, BadgePercent } from 'lucide-react';

export default function PriceGuaranteeBanner({ onEnquire }) {
  const scrollToContact = () => {
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    } else if (onEnquire) {
      onEnquire();
    }
  };

  return (
    <section className="price-guarantee-section" aria-label="Hyderabad Best Price Guarantee & Direct Owner Advantage">
      <div className="content-container">
        <div className="guarantee-banner-card">
          {/* Top Trust Badge */}
          <div className="guarantee-badge-wrap">
            <span className="guarantee-pill">
              <ShieldCheck size={16} />
              <span>DIRECT OWNER ADVANTAGE • ZERO BROKERAGE POLICY</span>
            </span>
          </div>

          {/* The Strong Point Headline */}
          <div className="guarantee-content-header">
            <h2 className="guarantee-quote">
              "In Hyderabad, if anyone offers a better price than us, you can absolutely buy from them."
            </h2>
            <p className="guarantee-subtext">
              No intermediate brokerage is present. We connect buyers directly with property owners and primary developers to cut out inflated broker margins, ensuring not a single rupee of our customer’s hard-earned money is wasted.
            </p>
          </div>

          {/* 4 Pillars of Direct Trust */}
          <div className="guarantee-pillars-grid">
            <div className="guarantee-pillar-item">
              <div className="pillar-icon-box">
                <Users size={22} />
              </div>
              <div>
                <h3 className="pillar-title">100% Direct Owner Connection</h3>
                <p className="pillar-desc">
                  Direct negotiations with original property title owners. No middle agents, no multi-level broker commissions.
                </p>
              </div>
            </div>

            <div className="guarantee-pillar-item">
              <div className="pillar-icon-box">
                <Award size={22} />
              </div>
              <div>
                <h3 className="pillar-title">Unbeatable Hyderabad Price Guarantee</h3>
                <p className="pillar-desc">
                  Because we eliminate intermediate commissions, our buyers secure the most competitive direct acquisition rates in the market.
                </p>
              </div>
            </div>

            <div className="guarantee-pillar-item">
              <div className="pillar-icon-box">
                <BadgePercent size={22} />
              </div>
              <div>
                <h3 className="pillar-title">Zero Brokerage & Money Protection</h3>
                <p className="pillar-desc">
                  Our fundamental policy is protecting your capital. We cut off unnecessary middleman spreads and pass total savings directly to you.
                </p>
              </div>
            </div>

            <div className="guarantee-pillar-item">
              <div className="pillar-icon-box">
                <CheckCircle size={22} />
              </div>
              <div>
                <h3 className="pillar-title">Transparent Quotations on Request</h3>
                <p className="pillar-desc">
                  We display verified listings only. Simply contact us and our team will contact you directly with official direct-owner quotation sheets.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Action Strip */}
          <div className="guarantee-action-row">
            <div className="guarantee-summary-tag">
              <span className="summary-bullet" />
              <span>Open Plots • Venture Plots • Flats • Independent Houses • Strategic Area Consultation</span>
            </div>

            <div className="guarantee-btn-group">
              <button
                className="btn-card-primary"
                onClick={scrollToContact}
                aria-label="Request Best Price Quotation"
              >
                <span>Request Price & Quotation</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
