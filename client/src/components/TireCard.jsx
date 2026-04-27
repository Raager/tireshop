import { Link } from 'react-router-dom';
import { useCart } from '../store/CartContext';
import './TireCard.css';

const PLACEHOLDER_IMG = 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80';

const SEASON_LABELS = {
  summer: '☀️ Summer',
  winter: '❄️ Winter',
  'all-season': '🍂 All-Season',
};

export default function TireCard({ tire }) {
  const { addItem, isInCart, getItemQuantity } = useCart();
  const inCart = isInCart(tire.id);
  const cartQty = getItemQuantity(tire.id);
  const outOfStock = tire.stock === 0;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!outOfStock) {
      addItem(tire, 1);
    }
  };

  return (
    <Link to={`/tires/${tire.id}`} className="tire-card">
      <div className="tire-card-image-wrap">
        <img
          src={tire.imageUrl || PLACEHOLDER_IMG}
          alt={`${tire.brand} ${tire.model}`}
          className="tire-card-image"
          onError={(e) => { e.target.src = PLACEHOLDER_IMG; }}
        />
        <span className={`badge badge-${tire.season} tire-card-season`}>
          {SEASON_LABELS[tire.season]}
        </span>
        {outOfStock && (
          <div className="tire-card-out-of-stock">OUT OF STOCK</div>
        )}
      </div>

      <div className="tire-card-body">
        <div className="tire-card-brand">{tire.brand}</div>
        <div className="tire-card-model">{tire.model}</div>
        <div className="tire-card-size">
          {tire.width}/{tire.height} R{tire.diameter}
        </div>

        <div className="tire-card-footer">
          <div className="tire-card-price">${parseFloat(tire.price).toFixed(2)}</div>
          <button
            className={`btn btn-sm ${inCart ? 'btn-secondary' : 'btn-primary'}`}
            onClick={handleAddToCart}
            disabled={outOfStock}
          >
            {outOfStock ? 'Out of Stock' : inCart ? `In Cart (${cartQty})` : 'Add to Cart'}
          </button>
        </div>

        {tire.stock > 0 && tire.stock <= 5 && (
          <div className="tire-card-low-stock">Only {tire.stock} left!</div>
        )}
      </div>
    </Link>
  );
}
