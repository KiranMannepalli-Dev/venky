import React from 'react';
import Headline from './Headline';

export default function Hero() {
  return (
    <section id="home" className="hero-viewport-container" aria-label="Hyderabad Real Estate Video Hero">
      {/* 1. Cinematic Background Video */}
      <div className="hero-video-wrapper">
        <video
          className="hero-background-video"
          src="/6356416_Greenery_Beauty_1280x720.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        {/* Cinematic Vignette & Readability Gradient Overlay */}
        <div className="hero-video-overlay" />
      </div>

      {/* 2. Hero Headline Layer: HYDERABAD Typography (Placed As It Is) */}
      <Headline />
    </section>
  );
}
