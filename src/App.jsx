import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

// Navbar & Footer
import Navigation from './components/hero/Navigation';
import Footer from './components/sections/Footer';

// Separate Pages for Each Tab
import HomePage from './pages/HomePage';
import PropertiesPage from './pages/PropertiesPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

// Styles
import './styles/global.css';
import './styles/navigation.css';
import './styles/hero.css';
import './styles/properties.css';
import './styles/responsive.css';

// Automatically scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="website-root-container">
        {/* Simple Sticky Navbar: Logo, Home, Properties, About Us, Contact Us, Phone, Get Quote */}
        <Navigation />

        {/* Separate Pages for Each Tab */}
        <main id="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/properties" element={<PropertiesPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </BrowserRouter>
  );
}
