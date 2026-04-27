import { useState, useEffect } from 'react';
import './TireFormModal.css';

const EMPTY_FORM = {
  brand: '',
  model: '',
  width: '',
  height: '',
  diameter: '',
  season: 'summer',
  price: '',
  stock: '',
  imageUrl: '',
  description: '',
};

export default function TireFormModal({ tire, onSave, onClose, loading }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  const isEdit = Boolean(tire);

  useEffect(() => {
    if (tire) {
      setForm({
        brand: tire.brand || '',
        model: tire.model || '',
        width: tire.width || '',
        height: tire.height || '',
        diameter: tire.diameter || '',
        season: tire.season || 'summer',
        price: tire.price || '',
        stock: tire.stock ?? '',
        imageUrl: tire.imageUrl || '',
        description: tire.description || '',
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setErrors({});
  }, [tire]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  const validate = () => {
    const errs = {};
    if (!form.brand.trim()) errs.brand = 'Brand is required';
    if (!form.model.trim()) errs.model = 'Model is required';
    if (!form.width || isNaN(form.width) || form.width < 100 || form.width > 400)
      errs.width = 'Width must be 100–400';
    if (!form.height || isNaN(form.height) || form.height < 20 || form.height > 100)
      errs.height = 'Height must be 20–100';
    if (!form.diameter || isNaN(form.diameter) || form.diameter < 10 || form.diameter > 30)
      errs.diameter = 'Diameter must be 10–30';
    if (!form.price || isNaN(form.price) || parseFloat(form.price) < 0)
      errs.price = 'Price must be a positive number';
    if (form.stock !== '' && (isNaN(form.stock) || parseInt(form.stock) < 0))
      errs.stock = 'Stock must be a non-negative number';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    const payload = {
      brand: form.brand.trim(),
      model: form.model.trim(),
      width: parseInt(form.width),
      height: parseInt(form.height),
      diameter: parseInt(form.diameter),
      season: form.season,
      price: parseFloat(form.price),
      stock: form.stock !== '' ? parseInt(form.stock) : 0,
      imageUrl: form.imageUrl.trim() || null,
      description: form.description.trim() || null,
    };

    onSave(payload);
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        <div className="modal-header">
          <h2 className="modal-title">{isEdit ? 'EDIT TIRE' : 'NEW TIRE'}</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="modal-grid-2">
            <div className="form-group">
              <label className="form-label">Brand *</label>
              <input
                className={`form-control ${errors.brand ? 'input-error' : ''}`}
                value={form.brand}
                onChange={(e) => handleChange('brand', e.target.value)}
                placeholder="e.g. Michelin"
              />
              {errors.brand && <span className="field-error">{errors.brand}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Model *</label>
              <input
                className={`form-control ${errors.model ? 'input-error' : ''}`}
                value={form.model}
                onChange={(e) => handleChange('model', e.target.value)}
                placeholder="e.g. Pilot Sport 4S"
              />
              {errors.model && <span className="field-error">{errors.model}</span>}
            </div>
          </div>

          <div className="modal-grid-3">
            <div className="form-group">
              <label className="form-label">Width (mm) *</label>
              <input
                type="number"
                className={`form-control ${errors.width ? 'input-error' : ''}`}
                value={form.width}
                onChange={(e) => handleChange('width', e.target.value)}
                placeholder="e.g. 225"
              />
              {errors.width && <span className="field-error">{errors.width}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Height (%) *</label>
              <input
                type="number"
                className={`form-control ${errors.height ? 'input-error' : ''}`}
                value={form.height}
                onChange={(e) => handleChange('height', e.target.value)}
                placeholder="e.g. 45"
              />
              {errors.height && <span className="field-error">{errors.height}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Diameter (R) *</label>
              <input
                type="number"
                className={`form-control ${errors.diameter ? 'input-error' : ''}`}
                value={form.diameter}
                onChange={(e) => handleChange('diameter', e.target.value)}
                placeholder="e.g. 17"
              />
              {errors.diameter && <span className="field-error">{errors.diameter}</span>}
            </div>
          </div>

          <div className="modal-grid-3">
            <div className="form-group">
              <label className="form-label">Season *</label>
              <select
                className="form-control"
                value={form.season}
                onChange={(e) => handleChange('season', e.target.value)}
              >
                <option value="summer">Summer</option>
                <option value="winter">Winter</option>
                <option value="all-season">All-Season</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Price ($) *</label>
              <input
                type="number"
                step="0.01"
                className={`form-control ${errors.price ? 'input-error' : ''}`}
                value={form.price}
                onChange={(e) => handleChange('price', e.target.value)}
                placeholder="e.g. 129.99"
              />
              {errors.price && <span className="field-error">{errors.price}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Stock (pcs)</label>
              <input
                type="number"
                className={`form-control ${errors.stock ? 'input-error' : ''}`}
                value={form.stock}
                onChange={(e) => handleChange('stock', e.target.value)}
                placeholder="e.g. 20"
              />
              {errors.stock && <span className="field-error">{errors.stock}</span>}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Image URL</label>
            <input
              type="url"
              className="form-control"
              value={form.imageUrl}
              onChange={(e) => handleChange('imageUrl', e.target.value)}
              placeholder="https://..."
            />
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              className="form-control"
              rows={3}
              value={form.description}
              onChange={(e) => handleChange('description', e.target.value)}
              placeholder="Short description of the tire..."
            />
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="btn btn-outline"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Saving...' : isEdit ? 'Save Changes' : 'Create Tire'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
