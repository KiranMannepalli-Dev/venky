import React from 'react';
import { Sparkles, Compass, Shield, Waves, Crown, Trees } from 'lucide-react';

export default function PremiumLiving() {
  const features = [
    {
      icon: <Crown size={22} />,
      title: "Cantilevered Sky Pools & Lounges",
      description: "Infinity edge pools engineered at heights above 50 storeys, offering uninhibited horizons over Hyderabad's lakes and glowing city lights."
    },
    {
      icon: <Sparkles size={22} />,
      title: "Artisanal Italian Finishes & Double-Height Voids",
      description: "Bookmatched Italian Statuario marble, 14-foot clear floor-to-ceiling heights, and acoustic low-emissivity glass curtain walls from Saint-Gobain."
    },
    {
      icon: <Waves size={22} />,
      title: "Private Wellness & Screening Sanctuaries",
      description: "Private Dolby Atmos screening rooms, temperature-controlled subterranean wine cellars, and hydrothermal spa suites inside resident clubs."
    },
    {
      icon: <Shield size={22} />,
      title: "White-Glove 24/7 Concierge & Biometrics",
      description: "High-speed private biometric elevators, dedicated butler and service entrances, and continuous security surveillance for absolute peace of mind."
    }
  ];

  return (
    <section id="premium-living" className="section-wrapper" aria-label="Premium Living Experience in Hyderabad">
      <div className="content-container">
        <div className="lifestyle-editorial-columns">
          {/* Left Column: Visual Collage */}
          <div className="lifestyle-gallery-collage">
            <div className="collage-item-1">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
                alt="Architectural luxury villa interior in Hyderabad with high ceilings and marble finishes"
                className="collage-img"
                loading="lazy"
              />
            </div>
            <div className="collage-item-2">
              <img
                src="https://images.unsplash.com/photo-1582610116397-edb318620fdb?auto=format&fit=crop&w=800&q=80"
                alt="Skyscraper rooftop infinity pool overlooking city skyline at night"
                className="collage-img"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right Column: Editorial Features */}
          <div>
            <div className="section-kicker-tag">
              <span className="kicker-line" />
              <span>Bespoke Lifestyle</span>
            </div>

            <h2 className="section-title-large" style={{ marginBottom: '24px' }}>
              The Standard of Uncompromised Living
            </h2>

            <p className="section-subtitle-description" style={{ marginBottom: '40px' }}>
              Every residence in our Hyderabad portfolio is selected for its architectural daring, superior spatial proportions, and timeless lifestyle amenities that cater to the global Indian diaspora and international leaders.
            </p>

            <div className="lifestyle-feature-list">
              {features.map((feat, idx) => (
                <div key={idx} className="feature-item-row">
                  <div className="feature-icon-box">{feat.icon}</div>
                  <div>
                    <h3 className="feature-heading">{feat.title}</h3>
                    <p className="feature-body">{feat.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
