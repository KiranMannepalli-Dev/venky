import React from 'react';
import { BRAND_CONFIG } from '../../data/assets';

const LETTERS = BRAND_CONFIG.headline.split(''); // ['H','Y','D','E','R','A','B','A','D']

export default function Headline() {
  return (
    <div
      className="layer-headline"
      style={{
        transform: 'none',
        willChange: 'transform'
      }}
    >
      <div className="headline-content-wrap">
        <h1 className="hero-main-h1" aria-label={BRAND_CONFIG.headline}>
          {LETTERS.map((char, index) => (
            <span
              key={index}
              className="headline-letter-span"
              style={{
                opacity: 1,
                transform: 'none'
              }}
            >
              {char}
            </span>
          ))}
        </h1>
      </div>
    </div>
  );
}
