import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { PROPERTIES_DATA } from '../data/properties';
import PropertyCard from '../components/properties/PropertyCard';
import PropertyFilters from '../components/properties/PropertyFilters';
import PropertyDetails from '../components/properties/PropertyDetails';
import PropertyBrochuresSection from '../components/sections/PropertyBrochuresSection';
import { useGsapScrollTrigger } from '../hooks/useGsapScrollTrigger';

export default function PropertiesPage() {
  const routerLocation = useLocation();
  const navigate = useNavigate();
  const [selectedProperty, setSelectedProperty] = useState(null);
  const pageContainerRef = useRef(null);

  // Initialize GSAP scroll animations
  useGsapScrollTrigger(pageContainerRef);

  // Read initial filter from navigation state (if passed from other pages)
  const initialLocation = routerLocation.state?.selectedLocation || 'all';

  // Search & Filter State: Category + Areas Filter
  const [filters, setFilters] = useState({
    search: '',
    category: 'all',
    location: initialLocation
  });

  // Sync state if user navigates with a selectedLocation from marquee or links
  useEffect(() => {
    if (routerLocation.state?.selectedLocation) {
      setFilters((prev) => ({
        ...prev,
        category: 'all',
        location: routerLocation.state.selectedLocation
      }));
    }
  }, [routerLocation.state]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setFilters({
      search: '',
      category: 'all',
      location: 'all'
    });
  };

  const handleEnquire = (property) => {
    navigate('/contact', {
      state: {
        propertyInterest: property.title,
        location: property.location,
        category: property.categoryLabel
      }
    });
  };

  // Filtered Properties Logic
  const filteredProperties = useMemo(() => {
    return PROPERTIES_DATA.filter((prop) => {
      // 1. Text Search (title, location)
      if (filters.search.trim()) {
        const query = filters.search.toLowerCase();
        const matches =
          prop.title.toLowerCase().includes(query) ||
          prop.location.toLowerCase().includes(query) ||
          prop.zone.toLowerCase().includes(query);
        if (!matches) return false;
      }

      // 2. Category Tab Filter (Open Plots, Venture Plots, Flats, Independent Houses)
      if (filters.category !== 'all' && prop.category !== filters.category) {
        return false;
      }

      // 3. Areas Filter (Location in Hyderabad)
      if (filters.location !== 'all' && prop.location !== filters.location) {
        return false;
      }

      return true;
    });
  }, [filters]);

  return (
    <div ref={pageContainerRef} className="properties-page-view">
      <section className="section-wrapper" aria-label="Properties Discovery Page">
        <div className="content-container">
          {/* Editorial Section Header */}
          <div className="section-header-editorial">
            <div className="section-kicker-tag">
              <span className="kicker-line" />
              <span>Direct Owner Portfolio</span>
            </div>

            <div className="section-header-row">
              <div>
                <h1 className="section-title-large">Verified Hyderabad Properties</h1>
                <p className="section-subtitle-description">
                  Explore verified Open Plots, Venture Plots, Flats, and Independent Houses with direct owner connections and zero intermediate brokerage.
                </p>
              </div>

              <div style={{ fontSize: '14px', color: '#64748B' }}>
                Showing <strong style={{ color: '#0F172A' }}>{filteredProperties.length}</strong> of {PROPERTIES_DATA.length} properties
              </div>
            </div>
          </div>

          {/* Top Options & Areas Filter Bar */}
          <PropertyFilters
            filters={filters}
            onFilterChange={handleFilterChange}
            onResetFilters={handleResetFilters}
            totalResults={filteredProperties.length}
          />

          {/* Active Area Filter Feedback Banner */}
          {filters.location !== 'all' && (
            <div className="active-area-filter-banner">
              <div className="active-area-info">
                <MapPin size={16} color="#059669" />
                <span>
                  Showing direct owner properties in <strong>{filters.location}</strong>
                </span>
                <span className="active-area-count-pill">
                  {filteredProperties.length} {filteredProperties.length === 1 ? 'property' : 'properties'} available
                </span>
              </div>
              <button
                type="button"
                className="btn-clear-area-filter"
                onClick={() => handleFilterChange('location', 'all')}
              >
                Show All Areas ✕
              </button>
            </div>
          )}

          {/* Clean Property Cards Grid: Names, Sq Feets and Get Quotation */}
          {filteredProperties.length > 0 ? (
            <div className="properties-editorial-grid">
              {filteredProperties.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  onViewDetails={setSelectedProperty}
                  onEnquire={handleEnquire}
                />
              ))}
            </div>
          ) : (
            <div
              style={{
                padding: '60px 20px',
                textAlign: 'center',
                background: '#F8FAFC',
                borderRadius: '20px',
                border: '1px solid #E2E8F0'
              }}
            >
              <h3 style={{ fontSize: '20px', color: '#0F172A', marginBottom: '8px' }}>
                No properties found for this area
              </h3>
              <p style={{ fontSize: '14px', color: '#64748B', marginBottom: '20px' }}>
                Try selecting another area or clicking "All Areas".
              </p>
              <button
                className="btn-card-primary"
                onClick={handleResetFilters}
                style={{ margin: '0 auto' }}
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>

        {/* Property Details Modal */}
        {selectedProperty && (
          <PropertyDetails
            property={selectedProperty}
            onClose={() => setSelectedProperty(null)}
            onEnquire={handleEnquire}
          />
        )}
      </section>

      {/* Property Brochures */}
      <PropertyBrochuresSection />
    </div>
  );
}
