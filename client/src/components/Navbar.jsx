import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useCart } from '../store/CartContext';
import { useAuth } from '../store/AuthContext';
import './Navbar.css';

export default function Navbar() {
  const { totalItems } = useCart();
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="navbar-inner container">
        <Link to="/" className="navbar-logo">
          <span className="navbar-logo-icon">⬡</span>
          <span className="navbar-logo-text">TIRE<strong>SHOP</strong></span>
        </Link>

        <nav className="navbar-links">
          <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} end>
            Catalog
          </NavLink>
          {isAdmin && (
            <NavLink to="/admin" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              Admin
            </NavLink>
          )}
        </nav>

        <div className="navbar-actions">
          {user ? (
            <div className="navbar-user">
              <span className="navbar-user-name">
                <span className="navbar-user-badge">👤</span>
                {user.name}
              </span>
              <button className="btn btn-ghost btn-sm navbar-logout" onClick={handleLogout}>
                Log Out
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn btn-outline btn-sm navbar-login">
              Admin Login
            </Link>
          )}

          <button className="cart-btn" onClick={() => navigate('/cart')}>
            <span className="cart-icon">🛒</span>
            <span className="cart-label">Cart</span>
            {totalItems > 0 && (
              <span className="cart-badge">{totalItems}</span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
