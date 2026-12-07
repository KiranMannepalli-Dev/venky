import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * useGsapScrollTrigger
 * Initializes smooth scroll-triggered reveal and parallax effects across sections.
 * Cleanly handles teardown when components unmount.
 */
export function useGsapScrollTrigger(containerRef) {
  useEffect(() => {
    if (!containerRef?.current) return;

    const ctx = gsap.context(() => {
      // 1. Reveal Section Headers with smooth fade up
      const sectionHeaders = gsap.utils.toArray('.section-header-editorial');
      sectionHeaders.forEach((header) => {
        gsap.from(header, {
          opacity: 0,
          y: 24,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: header,
            start: 'top 88%',
            toggleActions: 'play none none none'
          }
        });
      });

      // 2. Stagger Reveal Property Cards in both Home 10-grid and Properties Catalog grid
      const propertyCards = gsap.utils.toArray('.property-box-card');
      if (propertyCards.length > 0) {
        gsap.from(propertyCards, {
          opacity: 0,
          y: 28,
          scale: 0.98,
          stagger: 0.04,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: propertyCards[0],
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        });
      }

      // 3. Stagger Reveal Trust Pillars in WhyChooseUs
      const trustGrid = document.querySelector('.trust-pillars-grid');
      if (trustGrid) {
        const pillarCards = trustGrid.querySelectorAll('.trust-pillar-card');
        gsap.from(pillarCards, {
          opacity: 0,
          y: 25,
          stagger: 0.06,
          duration: 0.55,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: trustGrid,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        });
      }

      // 4. Stagger Reveal About Overview Cards
      const aboutCards = gsap.utils.toArray('.about-core-card');
      if (aboutCards.length > 0) {
        gsap.from(aboutCards, {
          opacity: 0,
          y: 25,
          stagger: 0.08,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: aboutCards[0],
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        });
      }

      // 5. Reveal Contact Split Columns (Concierge card & Form card)
      const contactCards = gsap.utils.toArray('.contact-grid-split > div');
      if (contactCards.length > 0) {
        gsap.from(contactCards, {
          opacity: 0,
          y: 25,
          stagger: 0.1,
          duration: 0.65,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: contactCards[0],
            start: 'top 88%',
            toggleActions: 'play none none none'
          }
        });
      }

      // 6. Parallax Scroll Effect on Marquee Container
      const marqueeSection = document.querySelector('.corridor-marquee-section');
      if (marqueeSection) {
        gsap.fromTo(
          marqueeSection,
          { y: 15 },
          {
            y: 0,
            duration: 0.6,
            ease: 'power1.out',
            scrollTrigger: {
              trigger: marqueeSection,
              start: 'top 90%',
              toggleActions: 'play none none none'
            }
          }
        );
      }

      // 7. Direct Quotation Callout Banner Reveal
      const ctaBanner = document.querySelector('.home-cta-callout-card');
      if (ctaBanner) {
        gsap.from(ctaBanner, {
          opacity: 0,
          y: 24,
          scale: 0.99,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: ctaBanner,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        });
      }
    }, containerRef);

    return () => {
      ctx.revert(); // Automatically clean up all GSAP tweens and ScrollTriggers
    };
  }, [containerRef]);
}
