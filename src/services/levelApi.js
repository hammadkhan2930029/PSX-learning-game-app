import api from './api';

export const levelApi = {
  getWorlds: () => api.get('/worlds'),
  getWorldLevels: worldId => api.get(`/worlds/${worldId}/levels`),
  getLevel: levelId => api.get(`/levels/${levelId}`),
  getSlides: levelId => api.get(`/levels/${levelId}/slides`),
  getMiniGame: levelId => api.get(`/levels/${levelId}/mini-game`),
};
