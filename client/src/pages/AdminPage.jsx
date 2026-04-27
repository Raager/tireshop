import { useState, useEffect, useCallback } from 'react';
import { tiresApi } from '../api/tires';
import { ordersApi } from '../api/orders';
import TireFormModal from '../components/TireFormModal';
import './AdminPage.css';

const PLACEHOLDER_IMG = 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=80&q=80';

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('tires');

  // Tires state
  const [tires, setTires] = useState([]);
  const [tiresLoading, setTiresLoading] = useState(true);
  const [tiresError, setTiresError] = useState(null);

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTire, setEditingTire] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState(null);

  // Stock edit inline
  const [stockEdit, setStockEdit] = useState({});

  // Orders state
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [ordersError, setOrdersError] = useState(null);
  const [expandedOrder, setExpandedOrder] = useState(null);

  // Delete confirm
  const [deletingId, setDeletingId] = useState(null);

  const fetchTires = useCallback(async () => {
    setTiresLoading(true);
    setTiresError(null);
    try {
      const res = await tiresApi.getAll({ limit: 100, sortBy: 'createdAt', sortDir: 'desc' });
      setTires(res.data.data.tires);
    } catch (err) {
      setTiresError(err.userMessage || 'Failed to load tires');
    } finally {
      setTiresLoading(false);
    }
  }, []);

  const fetchOrders = useCallback(async () => {
    setOrdersLoading(true);
    setOrdersError(null);
    try {
      const res = await ordersApi.getAll();
      setOrders(res.data.data);
    } catch (err) {
      setOrdersError(err.userMessage || 'Failed to load orders');
    } finally {
      setOrdersLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTires();
  }, [fetchTires]);

  useEffect(() => {
    if (activeTab === 'orders') {
      fetchOrders();
    }
  }, [activeTab, fetchOrders]);

  const handleOpenCreate = () => {
    setEditingTire(null);
    setSaveError(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (tire) => {
    setEditingTire(tire);
    setSaveError(null);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    if (saving) return;
    setModalOpen(false);
    setEditingTire(null);
    setSaveError(null);
  };

  const handleSave = async (data) => {
    setSaving(true);
    setSaveError(null);
    try {
      if (editingTire) {
        await tiresApi.update(editingTire.id, data);
      } else {
        await tiresApi.create(data);
      }
      await fetchTires();
      setModalOpen(false);
      setEditingTire(null);
    } catch (err) {
      setSaveError(err.userMessage || 'Failed to save tire');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (deletingId === id) {
      // Second click: confirm delete
      try {
        await tiresApi.delete(id);
        setTires((prev) => prev.filter((t) => t.id !== id));
      } catch (err) {
        alert(err.userMessage || 'Failed to delete tire');
      } finally {
        setDeletingId(null);
      }
    } else {
      setDeletingId(id);
      setTimeout(() => setDeletingId(null), 3000);
    }
  };

  const handleStockChange = (id, value) => {
    setStockEdit((prev) => ({ ...prev, [id]: value }));
  };

  const handleStockSave = async (id) => {
    const newStock = parseInt(stockEdit[id]);
    if (isNaN(newStock) || newStock < 0) return;
    try {
      await tiresApi.updateStock(id, newStock);
      setTires((prev) =>
        prev.map((t) => (t.id === id ? { ...t, stock: newStock } : t))
      );
      setStockEdit((prev) => {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      });
    } catch (err) {
      alert(err.userMessage || 'Failed to update stock');
    }
  };

  const handleOrderStatus = async (orderId, status) => {
    try {
      await ordersApi.updateStatus(orderId, status);
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status } : o))
      );
    } catch (err) {
      alert(err.userMessage || 'Failed to update status');
    }
  };

  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="admin-header">
          <h1 className="page-title">Admin Panel</h1>
          <p className="page-subtitle">Manage tires and orders</p>
        </div>

        <div className="admin-tabs">
          <button
            className={`admin-tab ${activeTab === 'tires' ? 'active' : ''}`}
            onClick={() => setActiveTab('tires')}
          >
            🛞 Tires ({tires.length})
          </button>
          <button
            className={`admin-tab ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            📦 Orders {orders.length > 0 ? `(${orders.length})` : ''}
          </button>
        </div>

        {/* TIRES TAB */}
        {activeTab === 'tires' && (
          <div className="admin-section">
            <div className="admin-section-header">
              <span className="admin-section-count">{tires.length} tires</span>
              <button className="btn btn-primary" onClick={handleOpenCreate}>
                + Add New Tire
              </button>
            </div>

            {tiresError && (
              <div className="alert alert-error" style={{ marginBottom: 20 }}>{tiresError}</div>
            )}

            {tiresLoading ? (
              <div className="spinner-wrapper"><div className="spinner" /></div>
            ) : (
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Image</th>
                      <th>Brand / Model</th>
                      <th>Size</th>
                      <th>Season</th>
                      <th>Price</th>
                      <th>Stock</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tires.map((tire) => {
                      const isEditingStock = stockEdit[tire.id] !== undefined;
                      return (
                        <tr key={tire.id}>
                          <td>
                            <img
                              src={tire.imageUrl || PLACEHOLDER_IMG}
                              alt={tire.model}
                              className="admin-tire-img"
                              onError={(e) => { e.target.src = PLACEHOLDER_IMG; }}
                            />
                          </td>
                          <td>
                            <div className="admin-tire-brand">{tire.brand}</div>
                            <div className="admin-tire-model">{tire.model}</div>
                          </td>
                          <td className="admin-tire-size">
                            {tire.width}/{tire.height} R{tire.diameter}
                          </td>
                          <td>
                            <span className={`badge badge-${tire.season}`}>{tire.season}</span>
                          </td>
                          <td className="admin-tire-price">
                            ${parseFloat(tire.price).toFixed(2)}
                          </td>
                          <td>
                            <div className="stock-edit-cell">
                              <input
                                type="number"
                                min="0"
                                className="stock-input"
                                value={isEditingStock ? stockEdit[tire.id] : tire.stock}
                                onChange={(e) => handleStockChange(tire.id, e.target.value)}
                              />
                              {isEditingStock && (
                                <button
                                  className="btn btn-sm btn-primary"
                                  onClick={() => handleStockSave(tire.id)}
                                >
                                  ✓
                                </button>
                              )}
                            </div>
                          </td>
                          <td>
                            <div className="admin-row-actions">
                              <button
                                className="btn btn-sm btn-outline"
                                onClick={() => handleOpenEdit(tire)}
                              >
                                Edit
                              </button>
                              <button
                                className={`btn btn-sm ${deletingId === tire.id ? 'btn-danger' : 'btn-ghost'}`}
                                onClick={() => handleDelete(tire.id)}
                                title={deletingId === tire.id ? 'Click again to confirm' : 'Delete'}
                              >
                                {deletingId === tire.id ? 'Confirm?' : 'Delete'}
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                {tires.length === 0 && !tiresLoading && (
                  <div className="empty-state" style={{ padding: '40px 20px' }}>
                    <div className="empty-state-icon">🛞</div>
                    <h3>No tires yet</h3>
                    <p>Click "Add New Tire" to get started.</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* ORDERS TAB */}
        {activeTab === 'orders' && (
          <div className="admin-section">
            <div className="admin-section-header">
              <span className="admin-section-count">{orders.length} orders</span>
              <button className="btn btn-outline btn-sm" onClick={fetchOrders}>
                ↻ Refresh
              </button>
            </div>

            {ordersError && (
              <div className="alert alert-error" style={{ marginBottom: 20 }}>{ordersError}</div>
            )}

            {ordersLoading ? (
              <div className="spinner-wrapper"><div className="spinner" /></div>
            ) : orders.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">📦</div>
                <h3>No orders yet</h3>
                <p>Orders will appear here once customers place them.</p>
              </div>
            ) : (
              <div className="orders-list">
                {orders.map((order) => (
                  <div key={order.id} className="order-row">
                    <div
                      className="order-row-header"
                      onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
                    >
                      <div className="order-row-id">#{order.id}</div>
                      <div className="order-row-customer">
                        <div className="order-customer-name">{order.customerName}</div>
                        <div className="order-customer-email">{order.customerEmail}</div>
                      </div>
                      <div className="order-row-meta">
                        <span className="order-items-count">
                          {order.items?.length || 0} item{(order.items?.length || 0) !== 1 ? 's' : ''}
                        </span>
                        <span className="order-total">
                          ${parseFloat(order.totalAmount).toFixed(2)}
                        </span>
                      </div>
                      <div className="order-row-status">
                        <select
                          className="status-select"
                          value={order.status}
                          onChange={(e) => {
                            e.stopPropagation();
                            handleOrderStatus(order.id, e.target.value);
                          }}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="shipped">Shipped</option>
                          <option value="delivered">Delivered</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </div>
                      <div className="order-expand-icon">
                        {expandedOrder === order.id ? '▲' : '▼'}
                      </div>
                    </div>

                    {expandedOrder === order.id && (
                      <div className="order-row-details">
                        <div className="order-detail-meta">
                          <div>
                            <span className="detail-label">Phone:</span> {order.customerPhone || '—'}
                          </div>
                          <div>
                            <span className="detail-label">Notes:</span> {order.notes || '—'}
                          </div>
                          <div>
                            <span className="detail-label">Placed:</span>{' '}
                            {new Date(order.createdAt).toLocaleString()}
                          </div>
                        </div>
                        <table className="order-items-table">
                          <thead>
                            <tr>
                              <th>Tire</th>
                              <th>Size</th>
                              <th>Qty</th>
                              <th>Unit Price</th>
                              <th>Subtotal</th>
                            </tr>
                          </thead>
                          <tbody>
                            {order.items?.map((item) => (
                              <tr key={item.id}>
                                <td>
                                  <strong>{item.tire?.brand}</strong> {item.tire?.model}
                                </td>
                                <td>
                                  {item.tire ? `${item.tire.width}/${item.tire.height} R${item.tire.diameter}` : '—'}
                                </td>
                                <td>{item.quantity}</td>
                                <td>${parseFloat(item.unitPrice).toFixed(2)}</td>
                                <td><strong>${parseFloat(item.subtotal).toFixed(2)}</strong></td>
                              </tr>
                            ))}
                          </tbody>
                          <tfoot>
                            <tr>
                              <td colSpan={4} className="order-total-label">TOTAL</td>
                              <td className="order-total-amount">
                                ${parseFloat(order.totalAmount).toFixed(2)}
                              </td>
                            </tr>
                          </tfoot>
                        </table>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {modalOpen && (
        <TireFormModal
          tire={editingTire}
          onSave={handleSave}
          onClose={handleCloseModal}
          loading={saving}
          error={saveError}
        />
      )}
    </div>
  );
}
