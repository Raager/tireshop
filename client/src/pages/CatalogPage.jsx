import { useState, useEffect, useCallback } from 'react';
import { tiresApi } from '../api/tires';
import TireCard from '../components/TireCard';
import FilterPanel, { initialFilters } from '../components/FilterPanel';
import Pagination from '../components/Pagination';
import { useDebounce } from '../hooks/useDebounce';
import './CatalogPage.css';

export default function CatalogPage() {
  const [tires, setTires] = useState([]);
  const [filters, setFilters] = useState(initialFilters);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const debouncedFilters = useDebounce(filters, 350);

  const fetchTires = useCallback(async (currentPage = 1) => {
    setLoading(true);
    setError(null);
    try {
      const params = { ...debouncedFilters, page: currentPage, limit: 12 };
      const res = await tiresApi.getAll(params);
      const data = res.data.data;
      setTires(data.tires);
      setTotalPages(data.totalPages);
      setTotal(data.total);
    } catch (err) {
      setError(err.userMessage || 'Failed to load tires');
    } finally {
      setLoading(false);
    }
  }, [debouncedFilters]);

  useEffect(() => {
    setPage(1);
    fetchTires(1);
  }, [debouncedFilters]);

  const handlePageChange = (newPage) => {
    setPage(newPage);
    fetchTires(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleReset = () => {
    setFilters(initialFilters);
  };

  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="catalog-header">
          <div>
            <h1 className="page-title">Tire Catalog</h1>
            <p className="page-subtitle">
              {loading ? 'Loading...' : `${total} tire${total !== 1 ? 's' : ''} found`}
            </p>
          </div>
        </div>

        <div className="catalog-layout">
          <FilterPanel
            filters={filters}
            onChange={handleFilterChange}
            onReset={handleReset}
          />

          <div className="catalog-content">
            {error && (
              <div className="alert alert-error" style={{ marginBottom: 24 }}>
                {error}
              </div>
            )}

            {loading ? (
              <div className="catalog-grid skeleton-grid">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="skeleton-card" />
                ))}
              </div>
            ) : tires.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">🔍</div>
                <h3>No tires found</h3>
                <p>Try adjusting your filters or reset them to see all available tires.</p>
                <button className="btn btn-primary" onClick={handleReset}>
                  Reset Filters
                </button>
              </div>
            ) : (
              <>
                <div className="catalog-grid">
                  {tires.map((tire) => (
                    <TireCard key={tire.id} tire={tire} />
                  ))}
                </div>
                <Pagination
                  page={page}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
