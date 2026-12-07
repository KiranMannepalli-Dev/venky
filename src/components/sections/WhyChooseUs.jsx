import React from 'react';
import { ShieldCheck, Award, Users, Compass } from 'lucide-react';

export default function WhyChooseUs() {
  const pillars = [
    {
      icon: <Award size={22} />,
      title: "Unmatched Hyderabad Price Guarantee",
      description: "Our bold commitment to our clients: 'In Hyderabad, if anyone offers a better price than us, you can absolutely buy from them.' We deliver unbeatable direct rates across every sector."
    },
    {
      icon: <Users size={22} />,
      title: "Direct Owner Connection (Zero Brokerage)",
      description: "No intermediate brokerage is present. We directly connect you with verified property owners and primary developers, cutting out markups to strictly protect your hard-earned money."
    },
    {
      icon: <Compass size={22} />,
      title: "Best Area & Investment Consultation",
      description: "Objective, high-yield guidance across Open Plots, Venture Plots, High-Rise Flats, and Independent Houses along Neopolis, Tellapur, Shankarpally, and the upcoming Regional Ring Road."
    },
    {
      icon: <ShieldCheck size={22} />,
      title: "100% Clear Titles & RERA Verification",
      description: "Every plot, venture, and residence undergoes exhaustive title searches, HMDA/DTCP approval checks, and TG-RERA confirmation by senior High Court advocates before curation."
    }
  ];

  return (
    <section className="section-wrapper alt-bg" aria-label="Why Choose Our Luxury Real Estate Advisory">
      <div className="content-container">
        <div className="section-header-editorial">
          <div className="section-kicker-tag">
            <span className="kicker-line" />
            <span>Customer First Policy</span>
          </div>

          <div className="section-header-row">
            <div>
              <h2 className="section-title-large">Direct Deals. Zero Brokerage. Real Savings.</h2>
              <p className="section-subtitle-description">
                We believe buying property in Hyderabad should be transparent, cost-effective, and free from middleman commissions. Our mission is to protect our customers' capital at every step.
              </p>
            </div>
          </div>
        </div>

        <div className="trust-pillars-grid">
          {pillars.map((pillar, idx) => (
            <div key={idx} className="trust-pillar-card">
              <div className="trust-pillar-icon-box">
                {pillar.icon}
              </div>
              <h3 className="trust-pillar-title">
                {pillar.title}
              </h3>
              <p className="trust-pillar-desc">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
