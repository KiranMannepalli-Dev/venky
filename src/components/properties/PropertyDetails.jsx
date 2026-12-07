import React, { useEffect } from 'react';
import { X, MapPin, CheckCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import PropertyGallery from './PropertyGallery';

export default function PropertyDetails({ property, onClose, onEnquire }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!property) return null;

  return (
    <div
      className="modal-backdrop-layer"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-property-title"
    >
      <div
        className="modal-content-card"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close property details"
        >
          <X size={20} />
        </button>

        {/* Gallery */}
        <PropertyGallery images={property.images} title={property.title} />

        {/* Body Content */}
        <div className="modal-body-content">
          {/* Header Row */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', marginBottom: '24px' }}>
            <div>
              <div className="property-location-tag" style={{ marginBottom: '6px' }}>
                <MapPin size={15} />
                <span>{property.location}, Hyderabad • {property.zone}</span>
              </div>
              <h2 id="modal-property-title" style={{ fontSize: '26px', fontWeight: 800, color: '#0F172A', margin: 0 }}>
                {property.title}
              </h2>
            </div>

            {/* Price on Request Header */}
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '24px', fontWeight: 800, color: '#0F172A' }}>
                Price on Request
              </div>
              <div style={{ fontSize: '13px', color: '#059669', fontWeight: 600 }}>
                {property.ownerDirectTag || "Direct Owner • 0% Brokerage"}
              </div>
            </div>
          </div>

          {/* Quick Badges */}
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '28px' }}>
            <span className="property-status-badge">{property.status}</span>
            <span className="property-status-badge">{property.categoryLabel}</span>
            <span className="property-status-badge">{property.bhk}</span>
            <span className="property-status-badge">{property.areaDisplay || `${property.areaSqFt.toLocaleString()} sq. ft.`}</span>
          </div>

          {/* Direct Owner & Zero Brokerage Policy Banner */}
          <div
            style={{
              padding: '16px 20px',
              borderRadius: '12px',
              background: '#F0FDF4',
              border: '1px solid #BBF7D0',
              fontSize: '13.5px',
              color: '#166534',
              marginBottom: '28px',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '12px',
              lineHeight: 1.6
            }}
          >
            <ShieldCheck size={20} color="#16a34a" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong>Strict Direct-Owner Policy & Price Guarantee:</strong> We do not publish prices online to protect both owners and buyers from speculative market distortions. We connect you directly with genuine title owners to eliminate intermediate broker fees and protect your hard-earned money. Contact us and our team will contact you directly with official pricing and project quotation sheets.
            </div>
          </div>

          {/* Overview */}
          <div style={{ marginBottom: '36px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#0F172A', marginBottom: '12px' }}>
              Property Overview
            </h3>
            <p style={{ fontSize: '15px', lineHeight: '1.7', color: '#475569', fontWeight: 400 }}>
              {property.overview}
            </p>
          </div>

          {/* Key Specifications Grid */}
          <div style={{ marginBottom: '36px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#0F172A', marginBottom: '16px' }}>
              Specifications & Legal Due Diligence
            </h3>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                gap: '12px'
              }}
            >
              {property.specifications.map((spec, idx) => (
                <div
                  key={idx}
                  style={{
                    background: '#F8FAFC',
                    border: '1px solid #E2E8F0',
                    padding: '14px 18px',
                    borderRadius: '12px'
                  }}
                >
                  <div style={{ fontSize: '11px', textTransform: 'uppercase', color: '#94A3B8', marginBottom: '4px', fontWeight: 600 }}>
                    {spec.label}
                  </div>
                  <div style={{ fontSize: '14.5px', fontWeight: 700, color: '#0F172A' }}>
                    {spec.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Amenities & Highlights */}
          <div style={{ marginBottom: '36px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#0F172A', marginBottom: '16px' }}>
              Highlights & Infrastructure
            </h3>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                gap: '12px'
              }}
            >
              {property.amenities.map((amenity, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    fontSize: '14px',
                    color: '#334155'
                  }}
                >
                  <CheckCircle size={16} color="#059669" />
                  <span>{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Footer */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '14px' }}>
            <button
              className="btn-card-secondary"
              onClick={onClose}
              style={{ height: '48px', padding: '0 24px' }}
            >
              Close
            </button>
            <button
              className="btn-card-primary"
              onClick={() => {
                onClose();
                onEnquire(property);
              }}
              style={{ height: '48px', padding: '0 28px', fontSize: '14px' }}
            >
              <span>Request Price & Official Quotation</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
