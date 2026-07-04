import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import AudioManager from '../services/audioManager';

export const useSlideVoice = ({ enabled = true, level = 'level1', slideIndex }) => {
  const { i18n } = useTranslation();

  useEffect(() => {
    if (!enabled) {
      AudioManager.stopVoice();
      return undefined;
    }

    AudioManager.playVoice({
      language: i18n.language,
      level,
      slide: `slide${slideIndex + 1}`,
    });

    return () => {
      AudioManager.stopVoice();
    };
  }, [enabled, i18n.language, level, slideIndex]);
};
