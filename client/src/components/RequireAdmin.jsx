import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../store/AuthContext';

/**
 * Wraps admin-only pages.
 * - Still loading token check → blank screen (avoids flash of login page)
 * - Not logged in → redirect to /login
 * - Logged in but not admin → 403 message
 * - Admin → render children
 */
export default function RequireAdmin({ children }) {
  const { user, loading, isAdmin } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="page-wrapper">
        <div className="container">
          <div className="spinner-wrapper"><div className="spinner" /></div>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (!isAdmin) {
    return (
      <div className="page-wrapper">
        <div className="container">
          <div className="empty-state">
            <div className="empty-state-icon">🚫</div>
            <h3>Access Denied</h3>
            <p>You do not have permission to view this page.</p>
          </div>
        </div>
      </div>
    );
  }

  return children;
}
