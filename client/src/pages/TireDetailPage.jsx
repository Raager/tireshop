import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { tiresApi } from '../api/tires';
import { useCart } from '../store/CartContext';
import './TireDetailPage.css';

const PLACEHOLDER_IMG = 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80';

const SEASON_LABELS = {
  summer: '☀️ Summer',
  winter: '❄️ Winter',
  'all-season': '🍂 All-Season',
};

export default function TireDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem, isInCart, getItemQuantity, updateQuantity } = useCart();

  const [tire, setTire] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [qty, setQty] = useState(1);
  const [addedMessage, setAddedMessage] = useState('');

  useEffect(() => {
    setLoading(true);
    setError(null);
    tiresApi.getById(id)
      .then((res) => setTire(res.data.data))
      .catch((err) => setError(err.userMessage || 'Tire not found'))
      .finally(() => setLoading(false));
  }, [id]);

  const inCart = tire ? isInCart(tire.id) : false;
  const cartQty = tire ? getItemQuantity(tire.id) : 0;

  const handleAddToCart = () => {
    addItem(tire, qty);
    setAddedMessage(`${qty} tire${qty > 1 ? 's' : ''} added to cart!`);
    setTimeout(() => setAddedMessage(''), 3000);
  };

  const handleQtyChange = (newQty) => {
    if (newQty < 1) return;
    if (tire && newQty > tire.stock) return;
    setQty(newQty);
  };

  if (loading) {
    return (
      <div className="page-wrapper">
        <div className="container">
          <div className="spinner-wrapper"><div className="spinner" /></div>
        </div>
      </div>
    );
  }

  if (error || !tire) {
    return (
      <div className="page-wrapper">
        <div className="container">
          <div className="empty-state">
            <div className="empty-state-icon">😕</div>
            <h3>Tire not found</h3>
            <p>{error || 'This tire does not exist or has been removed.'}</p>
            <Link to="/" className="btn btn-primary">Back to Catalog</Link>
          </div>
        </div>
      </div>
    );
  }

  const outOfStock = tire.stock === 0;

  return (
    <div className="page-wrapper">
      <div className="container">
        <nav className="breadcrumb">
          <Link to="/">Catalog</Link>
          <span>›</span>
          <span>{tire.brand}</span>
          <span>›</span>
          <span>{tire.model}</span>
        </nav>

        <div className="tire-detail-layout">
          <div className="tire-detail-image-col">
            <div className="tire-detail-image-wrap">
              <img
                src={tire.imageUrl || PLACEHOLDER_IMG}
                alt={`${tire.brand} ${tire.model}`}
                className="tire-detail-image"
                onError={(e) => { e.target.src = PLACEHOLDER_IMG; }}
              />
              {outOfStock && (
                <div className="tire-detail-out-of-stock">OUT OF STOCK</div>
              )}
            </div>
          </div>

          <div className="tire-detail-info-col">
            <div className="tire-detail-brand">{tire.brand}</div>
            <h1 className="tire-detail-model">{tire.model}</h1>

            <div className="tire-detail-badges">
              <span className={`badge badge-${tire.season}`}>
                {SEASON_LABELS[tire.season]}
              </span>
              {tire.stock > 0 && tire.stock <= 5 && (
                <span className="badge badge-warning">Only {tire.stock} left</span>
              )}
              {tire.stock > 5 && (
                <span className="badge badge-success">In Stock ({tire.stock})</span>
              )}
              {outOfStock && (
                <span className="badge badge-error">Out of Stock</span>
              )}
            </div>

            <div className="tire-detail-price">
              ${parseFloat(tire.price).toFixed(2)}
              <span className="tire-detail-price-each">per tire</span>
            </div>

            <div className="tire-detail-specs">
              <div className="spec-row">
                <span className="spec-label">Size</span>
                <span className="spec-value">{tire.width}/{tire.height} R{tire.diameter}</span>
              </div>
              <div className="spec-row">
                <span className="spec-label">Width</span>
                <span className="spec-value">{tire.width} mm</span>
              </div>
              <div className="spec-row">
                <span className="spec-label">Height</span>
                <span className="spec-value">{tire.height}%</span>
              </div>
              <div className="spec-row">
                <span className="spec-label">Rim Diameter</span>
                <span className="spec-value">R{tire.diameter}</span>
              </div>
              <div className="spec-row">
                <span className="spec-label">Season</span>
                <span className="spec-value">{SEASON_LABELS[tire.season]}</span>
              </div>
              <div className="spec-row">
                <span className="spec-label">Stock</span>
                <span className="spec-value">{outOfStock ? 'Out of stock' : `${tire.stock} pcs available`}</span>
              </div>
            </div>

            {tire.description && (
              <div className="tire-detail-description">
                <h3 className="detail-section-title">Description</h3>
                <p>{tire.description}</p>
              </div>
            )}

            {!outOfStock && (
              <div className="tire-detail-purchase">
                <div className="purchase-qty-row">
                  <span className="form-label">Quantity</span>
                  <div className="qty-control">
                    <button onClick={() => handleQtyChange(qty - 1)} disabled={qty <= 1}>−</button>
                    <span>{qty}</span>
                    <button onClick={() => handleQtyChange(qty + 1)} disabled={qty >= tire.stock}>+</button>
                  </div>
                  <span className="purchase-total">
                    Total: <strong>${(parseFloat(tire.price) * qty).toFixed(2)}</strong>
                  </span>
                </div>

                {addedMessage && (
                  <div className="alert alert-success" style={{ marginBottom: 12 }}>
                    ✅ {addedMessage}
                  </div>
                )}

                <div className="purchase-actions">
                  <button
                    className="btn btn-primary btn-lg"
                    onClick={handleAddToCart}
                  >
                    {inCart ? `Add More to Cart (${cartQty} in cart)` : 'Add to Cart'}
                  </button>
                  {inCart && (
                    <button
                      className="btn btn-secondary btn-lg"
                      onClick={() => navigate('/cart')}
                    >
                      View Cart →
                    </button>
                  )}
                </div>
              </div>
            )}

            {outOfStock && (
              <div className="alert alert-error" style={{ marginTop: 20 }}>
                This tire is currently out of stock. Check back later or browse similar tires.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
