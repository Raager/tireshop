import { useState, useEffect } from 'react';
import { tiresApi } from '../api/tires';
import './FilterPanel.css';

const initialFilters = {
  brand: '',
  width: '',
  height: '',
  diameter: '',
  season: '',
  minPrice: '',
  maxPrice: '',
  sortBy: 'createdAt',
  sortDir: 'desc',
};

export default function FilterPanel({ filters, onChange, onReset }) {
  const [options, setOptions] = useState({
    brands: [],
    widths: [],
    heights: [],
    diameters: [],
    seasons: ['summer', 'winter', 'all-season'],
  });
  const [loadingOptions, setLoadingOptions] = useState(true);

  useEffect(() => {
    tiresApi.getFilterOptions()
      .then((res) => setOptions(res.data.data))
      .catch(console.error)
      .finally(() => setLoadingOptions(false));
  }, []);

  const handleChange = (key, value) => {
    onChange({ ...filters, [key]: value });
  };

  const hasActiveFilters = Object.entries(filters).some(([k, v]) => {
    if (k === 'sortBy' || k === 'sortDir') return false;
    return v !== '' && v !== null && v !== undefined;
  });

  return (
    <aside className="filter-panel">
      <div className="filter-header">
        <span className="filter-title">FILTERS</span>
        {hasActiveFilters && (
          <button className="filter-reset-btn" onClick={onReset}>
            Clear all
          </button>
        )}
      </div>

      <div className="filter-section">
        <label className="form-label">Brand</label>
        <select
          className="form-control"
          value={filters.brand}
          onChange={(e) => handleChange('brand', e.target.value)}
          disabled={loadingOptions}
        >
          <option value="">All Brands</option>
          {options.brands.map((b) => (
            <option key={b} value={b}>{b}</option>
          ))}
        </select>
      </div>

      <div className="filter-section">
        <label className="form-label">Season</label>
        <div className="filter-season-btns">
          {['', 'summer', 'winter', 'all-season'].map((s) => (
            <button
              key={s || 'all'}
              className={`season-btn ${filters.season === s ? 'active' : ''}`}
              onClick={() => handleChange('season', s)}
            >
              {s === '' ? 'All' : s === 'summer' ? '☀️ Summer' : s === 'winter' ? '❄️ Winter' : '🍂 All-Season'}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <label className="form-label">Width (mm)</label>
        <select
          className="form-control"
          value={filters.width}
          onChange={(e) => handleChange('width', e.target.value)}
          disabled={loadingOptions}
        >
          <option value="">Any Width</option>
          {options.widths.map((w) => (
            <option key={w} value={w}>{w}</option>
          ))}
        </select>
      </div>

      <div className="filter-section">
        <label className="form-label">Height (%)</label>
        <select
          className="form-control"
          value={filters.height}
          onChange={(e) => handleChange('height', e.target.value)}
          disabled={loadingOptions}
        >
          <option value="">Any Height</option>
          {options.heights.map((h) => (
            <option key={h} value={h}>{h}</option>
          ))}
        </select>
      </div>

      <div className="filter-section">
        <label className="form-label">Diameter (R)</label>
        <select
          className="form-control"
          value={filters.diameter}
          onChange={(e) => handleChange('diameter', e.target.value)}
          disabled={loadingOptions}
        >
          <option value="">Any Diameter</option>
          {options.diameters.map((d) => (
            <option key={d} value={d}>R{d}</option>
          ))}
        </select>
      </div>

      <div className="filter-section">
        <label className="form-label">Price Range ($)</label>
        <div className="price-range-inputs">
          <input
            type="number"
            className="form-control"
            placeholder="Min"
            min="0"
            value={filters.minPrice}
            onChange={(e) => handleChange('minPrice', e.target.value)}
          />
          <span className="price-range-sep">—</span>
          <input
            type="number"
            className="form-control"
            placeholder="Max"
            min="0"
            value={filters.maxPrice}
            onChange={(e) => handleChange('maxPrice', e.target.value)}
          />
        </div>
      </div>

      <div className="filter-section">
        <label className="form-label">Sort By</label>
        <select
          className="form-control"
          value={`${filters.sortBy}:${filters.sortDir}`}
          onChange={(e) => {
            const [sortBy, sortDir] = e.target.value.split(':');
            onChange({ ...filters, sortBy, sortDir });
          }}
        >
          <option value="createdAt:desc">Newest First</option>
          <option value="createdAt:asc">Oldest First</option>
          <option value="price:asc">Price: Low to High</option>
          <option value="price:desc">Price: High to Low</option>
          <option value="brand:asc">Brand: A–Z</option>
        </select>
      </div>
    </aside>
  );
}

export { initialFilters };
