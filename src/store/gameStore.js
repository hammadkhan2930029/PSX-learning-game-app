import { create } from 'zustand';

export const useGameStore = create(set => ({
  xp: 0,
  coins: 0,
  streak: 0,
  badges: [],
  setRewards: rewards => set(rewards),
  resetGameState: () => set({ xp: 0, coins: 0, streak: 0, badges: [] }),
}));
