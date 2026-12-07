import React from 'react';
import { Search, MapPin, RotateCcw } from 'lucide-react';
import { PROPERTY_CATEGORIES } from '../../data/properties';
import { HYDERABAD_LOCATIONS } from '../../data/locations';

export default function PropertyFilters({
  filters,
  onFilterChange,
  onResetFilters,
  totalResults
}) {
  return (
    <div className="property-filters-container">
      {/* 1. Top Options: Open Plots, Venture Plots, Flats, Independent Houses */}
      <div className="category-tab-strip" role="tablist" aria-label="Property Categories">
        {PROPERTY_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            role="tab"
            aria-selected={filters.category === cat.id}
            className={`category-tab-btn ${filters.category === cat.id ? 'active' : ''}`}
            onClick={() => onFilterChange('category', cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* 2. Search & Areas Filter Bar */}
      <div className="property-discovery-filter-bar">
        {/* Search by Name or Area */}
        <div className="filter-search-input-wrap">
          <Search size={18} className="filter-search-icon" />
          <input
            type="text"
            className="filter-search-input"
            placeholder="Search by property name or area..."
            value={filters.search}
            onChange={(e) => onFilterChange('search', e.target.value)}
            aria-label="Search properties"
          />
        </div>

        {/* Areas Filter */}
        <div className="filter-select-group">
          <div className="filter-area-dropdown-wrap">
            <MapPin size={16} className="filter-area-icon" />
            <select
              className="filter-select-item area-filter-select"
              value={filters.location}
              onChange={(e) => onFilterChange('location', e.target.value)}
              aria-label="Filter by Hyderabad Area"
            >
              <option value="all">All Areas (Hyderabad)</option>
              {HYDERABAD_LOCATIONS.map((loc) => (
                <option key={loc.id} value={loc.name}>
                  {loc.name} ({loc.zone})
                </option>
              ))}
            </select>
          </div>

          {/* Reset Filter Button */}
          <button
            className="filter-reset-btn"
            onClick={onResetFilters}
            aria-label="Reset area and search filters"
            title="Reset Filters"
          >
            <RotateCcw size={16} />
            <span>Reset</span>
          </button>
        </div>
      </div>
    </div>
  );
}
