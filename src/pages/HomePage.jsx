import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Hero from '../components/hero/Hero';
import PropertyCard from '../components/properties/PropertyCard';
import PropertyDetails from '../components/properties/PropertyDetails';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import LocationExplorer from '../components/locations/LocationExplorer';
import PropertyVideosSection from '../components/sections/PropertyVideosSection';
import PropertyBrochuresSection from '../components/sections/PropertyBrochuresSection';
import { PROPERTIES_DATA } from '../data/properties';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { useGsapScrollTrigger } from '../hooks/useGsapScrollTrigger';

export default function HomePage() {
  const navigate = useNavigate();
  const [selectedProperty, setSelectedProperty] = useState(null);
  const homeContainerRef = useRef(null);

  // Initialize GSAP ScrollTrigger and smooth animations
  useGsapScrollTrigger(homeContainerRef);

  // Show 10 curated properties on Home: 5 cards on top row, 5 cards on bottom row
  const homeProperties = PROPERTIES_DATA.slice(0, 10);

  const handleEnquire = (property) => {
    navigate('/contact', { state: { propertyInterest: property.title, location: property.location } });
  };

  const handleLocationSelect = (locName) => {
    navigate('/properties', { state: { selectedLocation: locName } });
  };

  return (
    <div ref={homeContainerRef} className="home-page-view">
      {/* 1. Cinematic Hero Section with Three.js 3D Parallax & Video */}
      <Hero />

      {/* 2. Curated Properties: 10 Cards (5 on top row, 5 on bottom row) */}
      <section className="section-wrapper" aria-label="Featured Properties Preview">
        <div className="content-container">
          <div className="section-header-editorial">
            <div className="section-kicker-tag">
              <span className="kicker-line" />
              <span>Direct Owner Portfolio</span>
            </div>

            <div className="section-header-row" style={{ alignItems: 'center' }}>
              <h2 className="section-title-large" style={{ margin: 0 }}>Verified Hyderabad Properties</h2>

              <Link to="/properties" className="btn-card-primary" style={{ height: '40px', padding: '0 18px', fontSize: '13px', textDecoration: 'none', whiteSpace: 'nowrap' }}>
                <span>View All Properties ({PROPERTIES_DATA.length})</span>
                <ArrowRight size={15} />
              </Link>
            </div>

            <p className="section-subtitle-description verified-subtitle-single-line">
              Direct connection with genuine property owners. 0% intermediate brokerage across Open Plots, Venture Plots, Flats, and Independent Houses.
            </p>
          </div>

          {/* 10 Cards Grid: 5 on row 1, 5 on row 2 (Snug, Reduced Spaces) */}
          <div className="homepage-cards-10-grid">
            {homeProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onViewDetails={setSelectedProperty}
                onEnquire={handleEnquire}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Property Video Tours */}
      <PropertyVideosSection />

      {/* 4. Property Brochures */}
      <PropertyBrochuresSection />

      {/* 5. Why Choose Us (Zero Brokerage & Trust Pillars) */}
      <WhyChooseUs />

      {/* 4. Explore Prime Hyderabad Corridors (Right-to-Left Marquee) */}
      <LocationExplorer onSelectLocation={handleLocationSelect} />

      {/* 5. Direct Quotation Callout Banner (Compact, No Fluff) */}
      <section className="section-wrapper" style={{ padding: '24px 36px 36px' }}>
        <div className="content-container">
          <div className="home-cta-callout-card">
            <div style={{ maxWidth: '720px' }}>
              <div className="cta-trust-badge">
                <ShieldCheck size={16} />
                <span>Zero Brokerage • Official Owner Quotes</span>
              </div>
              <h3 className="cta-card-heading">
                Ready to find the right property in Hyderabad?
              </h3>
              <p className="cta-card-desc">
                We connect you directly with title owners to eliminate broker markups and protect your hard-earned money. Tell us what you're looking for to receive an official direct quotation.
              </p>
            </div>

            <Link
              to="/contact"
              className="btn-card-primary"
              style={{ height: '44px', padding: '0 26px', fontSize: '14px', textDecoration: 'none', whiteSpace: 'nowrap' }}
            >
              <span>Get Free Quotation</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Property Details Modal */}
      {selectedProperty && (
        <PropertyDetails
          property={selectedProperty}
          onClose={() => setSelectedProperty(null)}
          onEnquire={handleEnquire}
        />
      )}
    </div>
  );
}
