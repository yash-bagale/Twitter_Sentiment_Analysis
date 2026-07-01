import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});

// Interceptor to attach JWT token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  login: (credentials: any) => api.post('/auth/login', credentials),
  register: (data: any) => api.post('/auth/register', data),
};

export const commentAPI = {
  getAll: (params?: any) => api.get('/sentiment', { params }),
  post: (content: string) => api.post('/sentiment', { content }),
};

export const analyticsAPI = {
  getStats: () => api.get('/analytics'),
};

export default api;