import React from 'react';
import { HYDERABAD_LOCATIONS } from '../../data/locations';
import LocationCard from './LocationCard';

export default function LocationExplorer({ onSelectLocation }) {
  // Duplicate array to guarantee seamless infinite right-to-left marquee loop
  const marqueeItems = [...HYDERABAD_LOCATIONS, ...HYDERABAD_LOCATIONS];

  return (
    <section id="locations" className="section-wrapper alt-bg corridor-marquee-section" aria-label="Explore Hyderabad Real Estate Locations">
      <div className="content-container">
        {/* Section Header */}
        <div className="section-header-editorial" style={{ marginBottom: '16px' }}>
          <div className="section-kicker-tag">
            <span className="kicker-line" />
            <span>High-Yield Corridors • Direct Owner Portfolios</span>
          </div>

          {/* Strictly Single-Line Title */}
          <h2 className="section-title-large corridor-single-line-title">
            Explore Hyderabad's Prime Corridors
          </h2>

          {/* Strictly Single-Line Subtitle */}
          <p className="section-subtitle-description corridor-single-line-subtitle">
            Uncover direct investment opportunities across Hyderabad's highest appreciation sectors. Click any corridor to filter properties.
          </p>
        </div>
      </div>

      {/* Full-bleed Marquee Viewport with Soft Mask Edges */}
      <div className="corridor-marquee-viewport">
        <div className="corridor-marquee-track">
          {marqueeItems.map((location, idx) => (
            <LocationCard
              key={`${location.id}-${idx}`}
              location={location}
              onSelectLocation={onSelectLocation}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
