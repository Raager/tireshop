import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../store/CartContext';
import { ordersApi } from '../api/orders';
import './CartPage.css';

const PLACEHOLDER_IMG = 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&q=80';

const EMPTY_FORM = {
  customerName: '',
  customerEmail: '',
  customerPhone: '',
  notes: '',
};

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, totalItems, totalPrice } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState(EMPTY_FORM);
  const [formErrors, setFormErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(null);
  const [orderError, setOrderError] = useState(null);

  const handleFormChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  const validateForm = () => {
    const errs = {};
    if (!form.customerName.trim()) errs.customerName = 'Name is required';
    if (!form.customerEmail.trim()) errs.customerEmail = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.customerEmail))
      errs.customerEmail = 'Invalid email address';
    return errs;
  };

  const handlePlaceOrder = async () => {
    const errs = validateForm();
    if (Object.keys(errs).length > 0) {
      setFormErrors(errs);
      return;
    }

    setSubmitting(true);
    setOrderError(null);

    try {
      const orderData = {
        customerName: form.customerName.trim(),
        customerEmail: form.customerEmail.trim(),
        customerPhone: form.customerPhone.trim() || undefined,
        notes: form.notes.trim() || undefined,
        items: items.map((item) => ({
          tireId: item.tire.id,
          quantity: item.quantity,
        })),
      };

      const res = await ordersApi.create(orderData);
      const order = res.data.data;
      clearCart();
      setOrderSuccess(order);
    } catch (err) {
      setOrderError(err.userMessage || 'Failed to place order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (orderSuccess) {
    return (
      <div className="page-wrapper">
        <div className="container">
          <div className="order-success-box">
            <div className="order-success-icon">✅</div>
            <h1 className="order-success-title">Order Placed!</h1>
            <p className="order-success-sub">
              Thank you, <strong>{orderSuccess.customerName}</strong>! Your order has been received.
            </p>
            <div className="order-success-details">
              <div className="order-meta-row">
                <span>Order ID</span>
                <strong>#{orderSuccess.id}</strong>
              </div>
              <div className="order-meta-row">
                <span>Total Paid</span>
                <strong>${parseFloat(orderSuccess.totalAmount).toFixed(2)}</strong>
              </div>
              <div className="order-meta-row">
                <span>Status</span>
                <span className="badge badge-pending">Pending</span>
              </div>
            </div>
            <p className="order-success-email">
              A confirmation will be sent to <strong>{orderSuccess.customerEmail}</strong>
            </p>
            <div className="order-success-actions">
              <Link to="/" className="btn btn-primary btn-lg">Continue Shopping</Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="page-wrapper">
        <div className="container">
          <div className="empty-state">
            <div className="empty-state-icon">🛒</div>
            <h3>Your cart is empty</h3>
            <p>You haven't added any tires yet. Head to the catalog to find what you need.</p>
            <Link to="/" className="btn btn-primary">Browse Tires</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="cart-header">
          <div>
            <h1 className="page-title">Your Cart</h1>
            <p className="page-subtitle">{totalItems} item{totalItems !== 1 ? 's' : ''}</p>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={clearCart}>
            Clear Cart
          </button>
        </div>

        <div className="cart-layout">
          {/* Cart Items */}
          <div className="cart-items-col">
            <div className="cart-items-list">
              {items.map((item) => (
                <div key={item.tire.id} className="cart-item">
                  <img
                    src={item.tire.imageUrl || PLACEHOLDER_IMG}
                    alt={`${item.tire.brand} ${item.tire.model}`}
                    className="cart-item-img"
                    onError={(e) => { e.target.src = PLACEHOLDER_IMG; }}
                  />

                  <div className="cart-item-info">
                    <div className="cart-item-brand">{item.tire.brand}</div>
                    <Link to={`/tires/${item.tire.id}`} className="cart-item-model">
                      {item.tire.model}
                    </Link>
                    <div className="cart-item-size">
                      {item.tire.width}/{item.tire.height} R{item.tire.diameter}
                    </div>
                    <div className="cart-item-unit-price">
                      ${parseFloat(item.tire.price).toFixed(2)} / pc
                    </div>
                  </div>

                  <div className="cart-item-qty">
                    <div className="qty-control">
                      <button onClick={() => updateQuantity(item.tire.id, item.quantity - 1)}>−</button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.tire.id, item.quantity + 1)}
                        disabled={item.quantity >= item.tire.stock}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="cart-item-subtotal">
                    ${(parseFloat(item.tire.price) * item.quantity).toFixed(2)}
                  </div>

                  <button
                    className="cart-item-remove"
                    onClick={() => removeItem(item.tire.id)}
                    title="Remove item"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary + Form */}
          <div className="cart-sidebar">
            <div className="cart-summary card">
              <div className="cart-summary-title">Order Summary</div>

              {items.map((item) => (
                <div key={item.tire.id} className="summary-line">
                  <span>{item.tire.brand} {item.tire.model} ×{item.quantity}</span>
                  <span>${(parseFloat(item.tire.price) * item.quantity).toFixed(2)}</span>
                </div>
              ))}

              <div className="summary-divider" />

              <div className="summary-total">
                <span>TOTAL</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <div className="checkout-form card">
              <div className="checkout-form-title">Contact Information</div>

              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input
                  className={`form-control ${formErrors.customerName ? 'input-error' : ''}`}
                  placeholder="John Smith"
                  value={form.customerName}
                  onChange={(e) => handleFormChange('customerName', e.target.value)}
                />
                {formErrors.customerName && (
                  <span className="field-error">{formErrors.customerName}</span>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">Email *</label>
                <input
                  type="email"
                  className={`form-control ${formErrors.customerEmail ? 'input-error' : ''}`}
                  placeholder="you@example.com"
                  value={form.customerEmail}
                  onChange={(e) => handleFormChange('customerEmail', e.target.value)}
                />
                {formErrors.customerEmail && (
                  <span className="field-error">{formErrors.customerEmail}</span>
                )}
              </div>

              <div className="form-group">
                <label className="form-label">Phone</label>
                <input
                  type="tel"
                  className="form-control"
                  placeholder="+1 555-000-0000"
                  value={form.customerPhone}
                  onChange={(e) => handleFormChange('customerPhone', e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Notes</label>
                <textarea
                  className="form-control"
                  rows={3}
                  placeholder="Special requests, delivery notes..."
                  value={form.notes}
                  onChange={(e) => handleFormChange('notes', e.target.value)}
                />
              </div>

              {orderError && (
                <div className="alert alert-error">{orderError}</div>
              )}

              <button
                className="btn btn-primary btn-lg"
                style={{ width: '100%' }}
                onClick={handlePlaceOrder}
                disabled={submitting}
              >
                {submitting ? 'Placing Order...' : `Place Order — $${totalPrice.toFixed(2)}`}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
