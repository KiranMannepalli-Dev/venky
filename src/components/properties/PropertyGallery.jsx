import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function PropertyGallery({ images, title }) {
  const [activeIdx, setActiveIdx] = useState(0);

  const prevImage = () => {
    setActiveIdx((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setActiveIdx((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="property-gallery-container" style={{ position: 'relative', width: '100%' }}>
      {/* Active Featured Image */}
      <div className="modal-gallery-hero">
        <img
          src={images[activeIdx]}
          alt={`${title} - View ${activeIdx + 1}`}
          className="modal-hero-img"
        />

        {images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              aria-label="Previous gallery image"
              style={{
                position: 'absolute',
                left: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: 'rgba(13, 10, 34, 0.75)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={nextImage}
              aria-label="Next gallery image"
              style={{
                position: 'absolute',
                right: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: 'rgba(13, 10, 34, 0.75)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}

        {/* Counter Badge */}
        <div
          style={{
            position: 'absolute',
            bottom: '16px',
            right: '16px',
            padding: '4px 12px',
            borderRadius: '9999px',
            background: 'rgba(0, 0, 0, 0.65)',
            fontSize: '12px',
            color: '#FFFFFF'
          }}
        >
          {activeIdx + 1} / {images.length}
        </div>
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div
          style={{
            display: 'flex',
            gap: '8px',
            padding: '12px 24px',
            background: '#08090C',
            overflowX: 'auto'
          }}
        >
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIdx(idx)}
              style={{
                width: '64px',
                height: '48px',
                borderRadius: '8px',
                overflow: 'hidden',
                border: activeIdx === idx ? '2px solid #D4AF37' : '1px solid rgba(255, 255, 255, 0.2)',
                opacity: activeIdx === idx ? 1 : 0.6,
                cursor: 'pointer',
                flexShrink: 0
              }}
            >
              <img src={img} alt={`Thumb ${idx + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
