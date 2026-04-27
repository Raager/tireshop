import api from './axios';

export const ordersApi = {
  create: (data) => api.post('/orders', data),

  getById: (id) => api.get(`/orders/${id}`),

  getAll: (params = {}) => api.get('/orders', { params }),

  updateStatus: (id, status) => api.patch(`/orders/${id}/status`, { status }),
};
