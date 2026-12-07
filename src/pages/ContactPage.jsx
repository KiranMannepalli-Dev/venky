import React, { useState, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { BRAND_CONFIG } from '../data/assets';
import { HYDERABAD_LOCATIONS } from '../data/locations';
import { Phone, Mail, MapPin, Send, CheckCircle2, ShieldCheck } from 'lucide-react';
import LuxuryScene3D from '../components/3d/LuxuryScene3D';
import { useGsapScrollTrigger } from '../hooks/useGsapScrollTrigger';

export default function ContactPage() {
  const routerLocation = useLocation();
  const prefill = routerLocation.state || {};
  const contactContainerRef = useRef(null);

  // Initialize GSAP scroll animations
  useGsapScrollTrigger(contactContainerRef);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    propertyInterest: prefill.propertyInterest || 'Open Plots & Ventures',
    category: prefill.category || 'Open Plots (HMDA / DTCP)',
    preferredLocation: prefill.location || 'Kokapet',
    message: prefill.propertyInterest
      ? `I would like to receive the official quotation and direct-owner price details for ${prefill.propertyInterest}.`
      : ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Please provide your full legal name.';
    }
    if (!formData.phone.trim() || !/^[+0-9\s-]{8,15}$/.test(formData.phone)) {
      newErrors.phone = 'Please provide a valid contact telephone number with country code.';
    }
    if (!formData.email.trim() || !/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = 'Please provide a valid email address.';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Please provide a brief description of your requirements.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1000);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      propertyInterest: 'Open Plots & Ventures',
      category: 'Open Plots (HMDA / DTCP)',
      preferredLocation: 'Kokapet',
      message: ''
    });
    setErrors({});
    setIsSubmitted(false);
  };

  return (
    <div ref={contactContainerRef} className="contact-page-view">
      <section className="section-wrapper" style={{ position: 'relative', overflow: 'hidden' }} aria-label="Contact Us & Request Official Quotation">
        {/* Subtle 3D Ambient WebGL Background */}
        <LuxuryScene3D style={{ opacity: 0.16 }} />

        <div className="content-container" style={{ position: 'relative', zIndex: 10 }}>
          {/* Header */}
          <div className="section-header-editorial">
            <div className="section-kicker-tag">
              <span className="kicker-line" />
              <span>Direct Quotations & Area Consultation</span>
            </div>

            <div className="section-header-row">
              <div>
                <h1 className="section-title-large">Contact Us & Get Quotation</h1>
                <p className="section-subtitle-description">
                  We do not display prices online to prevent speculative markups. Submit your requirements below, and our advisory team will contact you directly with official direct-owner pricing.
                </p>
              </div>
            </div>
          </div>

          <div className="contact-grid-split">
            {/* Left Column: Direct Advisory Desk */}
            <div className="contact-concierge-card">
              <div className="concierge-avatar-row">
                <div
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '50%',
                    background: '#F0FDF4',
                    border: '1px solid #BBF7D0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#059669'
                  }}
                >
                  <ShieldCheck size={28} />
                </div>
                <div>
                  <h2 style={{ fontSize: '18px', fontWeight: 700, color: '#0F172A', margin: 0 }}>
                    Direct Owner Advisory Desk
                  </h2>
                  <span style={{ fontSize: '13px', color: '#059669', fontWeight: 600 }}>
                    Zero Intermediate Brokerage Policy
                  </span>
                </div>
              </div>

              <p style={{ fontSize: '14px', lineHeight: '1.65', color: '#64748B', fontWeight: 400 }}>
                "In Hyderabad, if anyone offers a better price than us, you can absolutely buy from them." We connect you directly with genuine property owners to cut off inflated broker fees and protect your hard-earned money.
              </p>

              <div className="concierge-contact-details">
                <div className="contact-detail-line">
                  <Phone size={18} color="#059669" />
                  <div>
                    <div style={{ fontSize: '11px', textTransform: 'uppercase', color: '#94A3B8', fontWeight: 600 }}>Direct Contact Number</div>
                    <a href="tel:+918897901867" style={{ color: '#0F172A', fontWeight: 600, fontSize: '15px' }}>
                      +91 88979 01867
                    </a>
                  </div>
                </div>

                <div className="contact-detail-line">
                  <Mail size={18} color="#059669" />
                  <div>
                    <div style={{ fontSize: '11px', textTransform: 'uppercase', color: '#94A3B8', fontWeight: 600 }}>Direct Email</div>
                    <a href={`mailto:${BRAND_CONFIG.email}`} style={{ color: '#0F172A', fontWeight: 600, fontSize: '14.5px' }}>
                      {BRAND_CONFIG.email}
                    </a>
                  </div>
                </div>

                <div className="contact-detail-line">
                  <MapPin size={18} color="#059669" />
                  <div>
                    <div style={{ fontSize: '11px', textTransform: 'uppercase', color: '#94A3B8', fontWeight: 600 }}>Hyderabad Office</div>
                    <span style={{ color: '#334155', fontSize: '13.5px', fontWeight: 500 }}>
                      {BRAND_CONFIG.address}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Quotation Request Form */}
            <div className="enquiry-form-card">
              {isSubmitted ? (
                <div>
                  <div className="form-success-banner">
                    <CheckCircle2 size={24} color="#059669" />
                    <div>
                      <h3 style={{ fontSize: '16px', fontWeight: 700, margin: '0 0 4px 0', color: '#065F46' }}>Quotation Request Received</h3>
                      <p style={{ margin: 0, fontSize: '13.5px', color: '#047857' }}>
                        Thank you, {formData.name}. Our dedicated advisory team has received your request regarding <strong>{formData.propertyInterest}</strong> and will contact you directly within 2 business hours with transparent pricing and quotation details.
                      </p>
                    </div>
                  </div>

                  <button
                    className="btn-card-primary"
                    onClick={handleReset}
                    style={{ marginTop: '16px' }}
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  {/* Name & Phone */}
                  <div className="form-row-duo">
                    <div className="form-group">
                      <label className="form-label" htmlFor="client-name">Full Name *</label>
                      <input
                        id="client-name"
                        type="text"
                        className="form-input"
                        placeholder="e.g. Vikramaditya Rao"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                      />
                      {errors.name && (
                        <span style={{ fontSize: '12px', color: '#EF4444' }}>{errors.name}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="client-phone">Phone Number *</label>
                      <input
                        id="client-phone"
                        type="tel"
                        className="form-input"
                        placeholder="+91 98490 00000"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                      />
                      {errors.phone && (
                        <span style={{ fontSize: '12px', color: '#EF4444' }}>{errors.phone}</span>
                      )}
                    </div>
                  </div>

                  {/* Email */}
                  <div className="form-group">
                    <label className="form-label" htmlFor="client-email">Email Address *</label>
                    <input
                      id="client-email"
                      type="email"
                      className="form-input"
                      placeholder="name@domain.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                    {errors.email && (
                      <span style={{ fontSize: '12px', color: '#EF4444' }}>{errors.email}</span>
                    )}
                  </div>

                  {/* Preferred Location & Category */}
                  <div className="form-row-duo">
                    <div className="form-group">
                      <label className="form-label" htmlFor="client-location">Preferred Hyderabad Area</label>
                      <select
                        id="client-location"
                        className="form-select"
                        value={formData.preferredLocation}
                        onChange={(e) => setFormData({ ...formData, preferredLocation: e.target.value })}
                      >
                        {HYDERABAD_LOCATIONS.map((loc) => (
                          <option key={loc.id} value={loc.name}>
                            {loc.name} ({loc.zone})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="client-category">Property Type</label>
                      <select
                        id="client-category"
                        className="form-select"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      >
                        <option value="Open Plots (HMDA / DTCP)">Open Plots (HMDA / DTCP)</option>
                        <option value="Venture Plots (Gated Layouts)">Venture Plots (Gated Layouts)</option>
                        <option value="Flats">Flats</option>
                        <option value="Independent Houses">Independent Houses</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="form-group">
                    <label className="form-label" htmlFor="client-message">Requirements & Details *</label>
                    <textarea
                      id="client-message"
                      className="form-textarea"
                      placeholder="Specify your requirements (preferred area, plot extent, flat configuration, or timeline)..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                    />
                    {errors.message && (
                      <span style={{ fontSize: '12px', color: '#EF4444' }}>{errors.message}</span>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="form-submit-btn"
                    disabled={isSubmitting}
                  >
                    <Send size={16} />
                    <span>{isSubmitting ? 'Submitting Request...' : 'Get Quotation'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
