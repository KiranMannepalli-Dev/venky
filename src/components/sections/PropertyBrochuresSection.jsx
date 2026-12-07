import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, Download, ExternalLink, ArrowRight } from 'lucide-react';
import { PROPERTY_BROCHURES } from '../../data/brochures';

export default function PropertyBrochuresSection() {
  if (!PROPERTY_BROCHURES.length) return null;

  return (
    <section className="section-wrapper" aria-label="Property Brochures">
      <div className="content-container">
        <div className="section-header-editorial">
          <div className="section-kicker-tag">
            <span className="kicker-line" />
            <span>Official Project Documents</span>
          </div>

          <div className="section-header-row" style={{ alignItems: 'center' }}>
            <h2 className="section-title-large" style={{ margin: 0 }}>
              Property Brochures
            </h2>

            <Link
              to="/contact"
              className="btn-card-primary"
              style={{ height: '40px', padding: '0 18px', fontSize: '13px', textDecoration: 'none', whiteSpace: 'nowrap' }}
            >
              <span>Get Quotation</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        <div className="property-brochures-grid">
          {PROPERTY_BROCHURES.map((brochure) => (
            <div key={brochure.id} className="property-brochure-card">
              <div className="property-brochure-info">
                <div className="property-brochure-icon">
                  <FileText size={24} />
                </div>
                <div>
                  <h3 className="property-brochure-title">{brochure.title}</h3>
                  <p className="property-brochure-subtitle">{brochure.subtitle}</p>
                </div>
              </div>

              <div className="property-brochure-actions">
                <a
                  href={brochure.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-card-secondary"
                  style={{ textDecoration: 'none', height: '38px', padding: '0 14px', fontSize: '13px' }}
                >
                  <span>View Brochure</span>
                  <ExternalLink size={14} />
                </a>
                <a
                  href={brochure.fileUrl}
                  download={brochure.downloadName}
                  className="btn-card-primary"
                  style={{ textDecoration: 'none', height: '38px', padding: '0 14px', fontSize: '13px' }}
                >
                  <Download size={14} />
                  <span>Download PDF</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
