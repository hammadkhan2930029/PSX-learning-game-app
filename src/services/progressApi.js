import api from './api';

export const progressApi = {
  startLevel: payload => api.post('/progress/start-level', payload),
  completeLevel: payload => api.post('/progress/complete-level', payload),
  getMyProgress: () => api.get('/progress/me'),
  getMap: () => api.get('/progress/map'),
};
