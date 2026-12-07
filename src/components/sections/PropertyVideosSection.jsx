import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PROPERTY_VIDEOS } from '../../data/videos';

export default function PropertyVideosSection() {
  if (!PROPERTY_VIDEOS.length) return null;

  return (
    <section className="section-wrapper alt-bg" aria-label="Property Video Walkthroughs">
      <div className="content-container">
        <div className="section-header-editorial">
          <div className="section-kicker-tag">
            <span className="kicker-line" />
            <span>Property Walkthroughs</span>
          </div>

          <div className="section-header-row" style={{ alignItems: 'center' }}>
            <h2 className="section-title-large" style={{ margin: 0 }}>
              Property Video Tours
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

        <div
          className={`property-videos-grid ${
            PROPERTY_VIDEOS.length === 1 ? 'single-video' : ''
          }`}
        >
          {PROPERTY_VIDEOS.map((video) => (
            <div key={video.id} className="property-video-card">
              <div className="property-video-frame">
                <video
                  src={video.src}
                  controls
                  playsInline
                  preload="metadata"
                  className="property-video-player"
                />
              </div>
              {video.title && (
                <div className="property-video-caption">
                  <span className="property-video-title">{video.title}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
