import api from './api';

export const rewardApi = {
  getBadges: () => api.get('/rewards/badges'),
  getMyBadges: () => api.get('/rewards/my-badges'),
};
