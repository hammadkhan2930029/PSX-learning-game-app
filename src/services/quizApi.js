import api from './api';

export const quizApi = {
  getQuiz: levelId => api.get(`/levels/${levelId}/quiz`),
};
