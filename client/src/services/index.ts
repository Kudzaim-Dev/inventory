import api from './api.js';
import { User } from '../types/index.js';

export const authService = {
  register: (data: { fullName: string; email: string; password: string; role?: string }) =>
    api.post('/auth/register', data),

  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),

  logout: () => api.post('/auth/logout'),
};

export const productService = {
  getAll: () => api.get('/products'),

  getById: (id: string) => api.get(`/products/${id}`),

  create: (data: any) => api.post('/products', data),

  update: (id: string, data: any) => api.put(`/products/${id}`, data),

  delete: (id: string) => api.delete(`/products/${id}`),

  search: (query: string) => api.get('/products/search', { params: { query } }),

  filterByCategory: (category: string) => api.get('/products/category', { params: { category } }),

  getLowStock: () => api.get('/products/low-stock'),
};

export const supplierService = {
  getAll: () => api.get('/suppliers'),

  getById: (id: string) => api.get(`/suppliers/${id}`),

  create: (data: any) => api.post('/suppliers', data),

  update: (id: string, data: any) => api.put(`/suppliers/${id}`, data),

  delete: (id: string) => api.delete(`/suppliers/${id}`),

  search: (query: string) => api.get('/suppliers/search', { params: { query } }),
};

export const salesService = {
  getAll: () => api.get('/sales'),

  create: (data: any) => api.post('/sales', data),

  getByDate: (startDate: string, endDate: string) =>
    api.get('/sales/date-range', { params: { startDate, endDate } }),

  getTotal: (startDate?: string, endDate?: string) =>
    api.get('/sales/total', { params: { startDate, endDate } }),
};

export const purchaseService = {
  getAll: () => api.get('/purchases'),

  create: (data: any) => api.post('/purchases', data),

  getByDate: (startDate: string, endDate: string) =>
    api.get('/purchases/date-range', { params: { startDate, endDate } }),

  getTotal: (startDate?: string, endDate?: string) =>
    api.get('/purchases/total', { params: { startDate, endDate } }),
};

export const userService = {
  getAll: () => api.get('/users'),

  update: (id: string, data: Partial<User>) => api.put(`/users/${id}`, data),

  delete: (id: string) => api.delete(`/users/${id}`),
};

export const dashboardService = {
  getDashboard: () => api.get('/dashboard'),

  getSalesAnalytics: (startDate?: string, endDate?: string) =>
    api.get('/dashboard/sales-analytics', { params: { startDate, endDate } }),

  getInventoryValuation: () => api.get('/dashboard/inventory-valuation'),
};
