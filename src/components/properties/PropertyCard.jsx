import React from 'react';
import { MapPin, ArrowUpRight, Maximize2 } from 'lucide-react';

export default function PropertyCard({ property, onViewDetails, onEnquire }) {
  return (
    <article className="property-box-card">
      {/* 1. Property Image */}
      <div
        className="property-card-media"
        onClick={() => onViewDetails(property)}
        role="button"
        tabIndex={0}
        aria-label={`View details of ${property.title}`}
      >
        <img
          src={property.images[0]}
          alt={property.title}
          className="property-card-image"
          loading="lazy"
        />
      </div>

      {/* 2. Card Content: Names, Sq Feets and Get Quotation */}
      <div className="property-card-content">
        {/* Area / Location */}
        <div className="property-location-tag">
          <MapPin size={13} />
          <span>{property.location}, Hyderabad</span>
        </div>

        {/* Property Name */}
        <h3 className="property-card-title">{property.title}</h3>

        {/* Sq Feets Box */}
        <div className="property-sqft-box">
          <Maximize2 size={13} className="sqft-icon" />
          <span className="sqft-label">Sq. Ft:</span>
          <span className="sqft-value">{property.areaDisplay || `${property.areaSqFt.toLocaleString()} sq. ft.`}</span>
        </div>

        {/* Actions: Details & Get Quotation Option */}
        <div className="property-card-footer">
          <button
            className="btn-card-secondary"
            onClick={() => onViewDetails(property)}
            aria-label={`View details of ${property.title}`}
          >
            <span>Details</span>
            <ArrowUpRight size={13} />
          </button>
          <button
            className="btn-card-primary"
            onClick={() => onEnquire(property)}
            aria-label={`Get quotation for ${property.title}`}
          >
            Get Quotation
          </button>
        </div>
      </div>
    </article>
  );
}
