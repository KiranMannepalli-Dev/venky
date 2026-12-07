import React from 'react';
import { MapPin, TrendingUp } from 'lucide-react';

export default function LocationCard({ location, onSelectLocation }) {
  return (
    <article
      className="property-box-card corridor-marquee-card"
      onClick={() => onSelectLocation(location.name)}
      role="button"
      tabIndex={0}
      aria-label={`Explore properties in ${location.name}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          onSelectLocation(location.name);
        }
      }}
    >
      {/* 1. Location Image */}
      <div className="property-card-media">
        <img
          src={location.image}
          alt={location.name}
          className="property-card-image"
          loading="eager"
        />
      </div>

      {/* 2. Card Content: Just Location Name and Growth Rate (Nothing Else) */}
      <div className="property-card-content corridor-card-minimal-content">
        {/* Location Name */}
        <h3 className="corridor-card-title">
          <MapPin size={15} className="corridor-pin-icon" />
          <span>{location.name}</span>
        </h3>

        {/* Growth Rate */}
        <div className="corridor-growth-badge">
          <TrendingUp size={13} className="growth-icon" />
          <span className="growth-label">Growth:</span>
          <span className="growth-value">{location.appreciationRate}</span>
        </div>
      </div>
    </article>
  );
}
