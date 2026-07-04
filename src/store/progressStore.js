import { create } from 'zustand';

export const useProgressStore = create(set => ({
  currentLevelId: null,
  progress: [],
  map: [],
  setCurrentLevelId: currentLevelId => set({ currentLevelId }),
  setProgress: progress => set({ progress }),
  setMap: map => set({ map }),
}));
