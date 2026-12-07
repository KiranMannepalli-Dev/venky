import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { BRAND_CONFIG } from '../../data/assets';
import { Phone, Menu, X, ArrowUpRight } from 'lucide-react';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  // Subtle shadow on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/properties', label: 'Properties' },
    { path: '/about', label: 'About Us' },
    { path: '/contact', label: 'Contact Us' }
  ];

  return (
    <header
      className={`navbar-sticky-header ${isScrolled ? 'is-scrolled' : ''}`}
      role="banner"
    >
      <div className="navbar-container">
        {/* ===================================================================
            1. LOGO & BRAND IDENTITY (Left)
            =================================================================== */}
        <Link
          to="/"
          className="navbar-brand-link"
          aria-label="Novera True Reality Home"
        >
          <img
            src="/Novera%20True%20reality%20logo.png"
            alt="Novera True Reality"
            className="navbar-brand-logo-img"
          />
        </Link>

        {/* ===================================================================
            2. SIMPLE CLEAN NAVIGATION LINKS (Center)
            Only: Home, Properties, About Us, Contact Us
            =================================================================== */}
        <nav className="navbar-nav-menu" aria-label="Primary Navigation">
          <ul className="nav-links-list">
            {navItems.map((item) => (
              <li key={item.path} className="nav-item">
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                >
                  <span className="nav-link-text">{item.label}</span>
                  <span className="nav-link-hover-line" aria-hidden="true" />
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* ===================================================================
            3. CONTACT NUMBER & GET QUOTE BUTTON (Right)
            Only: Contact Number + Get Quote
            =================================================================== */}
        <div className="navbar-actions-group">
          {/* Contact Number */}
          <a
            href="tel:+918897901867"
            className="navbar-call-btn"
            title="Direct Contact Number: +91 88979 01867"
            aria-label="Call direct contact number"
          >
            <Phone size={14} className="call-icon" />
            <span className="call-number">+91 88979 01867</span>
          </a>

          {/* Get Quote Button */}
          <Link
            to="/contact"
            className="navbar-enquire-btn"
            aria-label="Get a quotation"
            style={{ textDecoration: 'none' }}
          >
            <span>Get Quote</span>
            <ArrowUpRight size={14} className="btn-arrow-icon" />
          </Link>

          {/* Mobile Menu Toggle Button */}
          <button
            className="navbar-mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* =====================================================================
          MOBILE DRAWER (Home, Properties, About Us, Contact Us, Call, Get Quote)
          ===================================================================== */}
      {mobileMenuOpen && (
        <div className="mobile-drawer-overlay">
          <div className="mobile-drawer-content">
            <div className="mobile-nav-list">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={16} className="mobile-arrow" />
                </NavLink>
              ))}
            </div>

            <div className="mobile-drawer-footer">
              <a href="tel:+918897901867" className="mobile-call-pill">
                <Phone size={14} />
                <span>+91 88979 01867</span>
              </a>

              <Link
                to="/contact"
                className="mobile-drawer-cta-btn"
                onClick={() => setMobileMenuOpen(false)}
                style={{ textDecoration: 'none' }}
              >
                <span>Get Quote</span>
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
