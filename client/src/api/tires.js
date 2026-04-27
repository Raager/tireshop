import api from './axios';

export const tiresApi = {
  getAll: (params = {}) => {
    const cleanParams = Object.fromEntries(
      Object.entries(params).filter(([, v]) => v !== '' && v !== null && v !== undefined)
    );
    return api.get('/tires', { params: cleanParams });
  },

  getById: (id) => api.get(`/tires/${id}`),

  getFilterOptions: () => api.get('/tires/filters'),

  create: (data) => api.post('/tires', data),

  update: (id, data) => api.put(`/tires/${id}`, data),

  updateStock: (id, stock) => api.patch(`/tires/${id}/stock`, { stock }),

  delete: (id) => api.delete(`/tires/${id}`),
};
