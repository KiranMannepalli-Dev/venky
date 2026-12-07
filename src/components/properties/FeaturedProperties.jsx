import React, { useState, useMemo } from 'react';
import { PROPERTIES_DATA } from '../../data/properties';
import PropertyCard from './PropertyCard';
import PropertyFilters from './PropertyFilters';
import PropertyDetails from './PropertyDetails';

export default function FeaturedProperties({ onEnquireProperty }) {
  const [selectedProperty, setSelectedProperty] = useState(null);

  // Search & Filter State: Category + Areas Filter
  const [filters, setFilters] = useState({
    search: '',
    category: 'all',
    location: 'all'
  });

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

  // Filtered Properties Logic
  const filteredProperties = useMemo(() => {
    return PROPERTIES_DATA.filter((prop) => {
      // 1. Text Search (title, location, short description)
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
    <section id="properties" className="section-wrapper" aria-label="Featured Properties in Hyderabad">
      <div className="content-container">
        {/* Editorial Section Header */}
        <div className="section-header-editorial">
          <div className="section-kicker-tag">
            <span className="kicker-line" />
            <span>Direct Owner Portfolio</span>
          </div>

          <div className="section-header-row">
            <div>
              <h2 className="section-title-large">Verified Hyderabad Properties</h2>
              <p className="section-subtitle-description">
                Explore Open Plots, Venture Plots, Flats, and Independent Houses across Hyderabad. Direct connect with owners — 0% intermediate brokerage.
              </p>
            </div>

            <div style={{ fontSize: '14px', color: '#64748B' }}>
              Showing <strong style={{ color: '#0F172A' }}>{filteredProperties.length}</strong> of {PROPERTIES_DATA.length} properties
            </div>
          </div>
        </div>

        {/* Filter & Search Bar: Category Options + Areas Filter */}
        <PropertyFilters
          filters={filters}
          onFilterChange={handleFilterChange}
          onResetFilters={handleResetFilters}
          totalResults={filteredProperties.length}
        />

        {/* Property Grid: Just Names, Sq Feets and Get Quotation */}
        {filteredProperties.length > 0 ? (
          <div className="properties-editorial-grid">
            {filteredProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onViewDetails={setSelectedProperty}
                onEnquire={onEnquireProperty}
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
              Try selecting another area or resetting the filters.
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
          onEnquire={onEnquireProperty}
        />
      )}
    </section>
  );
}
