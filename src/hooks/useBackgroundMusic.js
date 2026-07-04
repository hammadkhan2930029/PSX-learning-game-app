import { useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import AudioManager from '../services/audioManager';

export const useBackgroundMusic = musicKey => {
  useFocusEffect(
    useCallback(() => {
      AudioManager.playBackgroundMusic(musicKey);

      return () => {
        AudioManager.fadeOutMusic();
      };
    }, [musicKey]),
  );
};
