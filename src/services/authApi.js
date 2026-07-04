import api from './api';

export const authApi = {
  signup: payload => api.post('/auth/signup', payload),
  login: payload => api.post('/auth/login', payload),
  me: () => api.get('/auth/me'),
};
