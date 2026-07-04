import Sound from 'react-native-sound';
import { backgroundMusic, soundEffects, voiceNarration } from './audioCatalog';
import { defaultAudioSettings, loadAudioSettings, saveAudioSettings } from './audioSettingsStorage';

Sound.setCategory('Playback');

const resolveSource = source => {
  if (!source?.fileName) {
    return null;
  }

  return source;
};

const warnMissingAudio = (type, key) => {
  console.warn(`[AudioManager] Missing audio file for ${type}: ${key}`);
};

const createSound = (source, onLoad) => {
  const resolvedSource = resolveSource(source);

  if (!resolvedSource) {
    onLoad?.(null);
    return null;
  }

  const sound = new Sound(resolvedSource.fileName, Sound.MAIN_BUNDLE, error => {
    if (error) {
      console.warn(`[AudioManager] Unable to load ${resolvedSource.fileName}`, error);
      sound.release();
      onLoad?.(null);
      return;
    }

    onLoad?.(sound);
  });

  return sound;
};

const AudioManager = {
  currentMusic: null,
  currentMusicKey: null,
  currentVoice: null,
  activeEffects: [],
  settings: defaultAudioSettings,
  initialized: false,

  init: async () => {
    if (AudioManager.initialized) {
      return AudioManager.settings;
    }

    AudioManager.settings = await loadAudioSettings();
    AudioManager.initialized = true;
    return AudioManager.settings;
  },

  persistSettings: async updates => {
    AudioManager.settings = {
      ...AudioManager.settings,
      ...updates,
    };
    await saveAudioSettings(AudioManager.settings);
    return AudioManager.settings;
  },

  playBackgroundMusic: async key => {
    await AudioManager.init();

    if (AudioManager.settings.muted || !AudioManager.settings.musicEnabled) {
      return;
    }

    if (AudioManager.currentMusicKey === key && AudioManager.currentMusic) {
      return;
    }

    AudioManager.fadeOutMusic();
    const source = backgroundMusic[key];

    if (!source) {
      warnMissingAudio('background', key);
      return;
    }

    createSound(source, sound => {
      if (!sound) {
        warnMissingAudio('background', key);
        return;
      }

      AudioManager.currentMusic = sound;
      AudioManager.currentMusicKey = key;
      sound.setNumberOfLoops(-1);
      sound.setVolume(AudioManager.settings.musicVolume);
      sound.play();
    });
  },

  stopBackgroundMusic: () => {
    if (!AudioManager.currentMusic) {
      return;
    }

    AudioManager.currentMusic.stop(() => {
      AudioManager.currentMusic?.release();
      AudioManager.currentMusic = null;
      AudioManager.currentMusicKey = null;
    });
  },

  pauseBackgroundMusic: () => {
    AudioManager.currentMusic?.pause();
  },

  resumeBackgroundMusic: async () => {
    await AudioManager.init();

    if (!AudioManager.settings.muted && AudioManager.settings.musicEnabled) {
      AudioManager.currentMusic?.play();
    }
  },

  playSound: async key => {
    await AudioManager.init();

    if (AudioManager.settings.muted || !AudioManager.settings.effectsEnabled) {
      return;
    }

    const source = soundEffects[key];

    if (!source) {
      warnMissingAudio('effect', key);
      return;
    }

    createSound(source, sound => {
      if (!sound) {
        warnMissingAudio('effect', key);
        return;
      }

      AudioManager.activeEffects = [...AudioManager.activeEffects, sound];
      sound.setVolume(AudioManager.settings.effectsVolume);
      sound.play(success => {
        if (!success) {
          console.warn(`[AudioManager] Effect playback failed: ${key}`);
        }
        sound.release();
        AudioManager.activeEffects = AudioManager.activeEffects.filter(activeSound => activeSound !== sound);
      });
    });
  },

  playVoice: async ({ language = 'en', level = 'level1', slide = 'slide1' }) => {
    await AudioManager.init();

    if (AudioManager.settings.muted || !AudioManager.settings.voiceEnabled) {
      return;
    }

    AudioManager.stopVoice();
    const source = voiceNarration[level]?.[language]?.[slide] || voiceNarration[level]?.en?.[slide];

    if (!source) {
      warnMissingAudio('voice', `${level}/${language}/${slide}`);
      return;
    }

    createSound(source, sound => {
      if (!sound) {
        warnMissingAudio('voice', `${level}/${language}/${slide}`);
        return;
      }

      AudioManager.currentVoice = sound;
      sound.setVolume(AudioManager.settings.voiceVolume);
      sound.play(success => {
        if (!success) {
          console.warn(`[AudioManager] Voice playback failed: ${level}/${language}/${slide}`);
        }
        sound.release();
        if (AudioManager.currentVoice === sound) {
          AudioManager.currentVoice = null;
        }
      });
    });
  },

  stopVoice: () => {
    if (!AudioManager.currentVoice) {
      return;
    }

    AudioManager.currentVoice.stop(() => {
      AudioManager.currentVoice?.release();
      AudioManager.currentVoice = null;
    });
  },

  muteAll: async (muted = true) => {
    await AudioManager.persistSettings({ muted });

    if (muted) {
      AudioManager.pauseBackgroundMusic();
      AudioManager.stopVoice();
      AudioManager.activeEffects.forEach(sound => sound.stop());
    } else {
      AudioManager.resumeBackgroundMusic();
    }
  },

  setMusicVolume: async volume => {
    await AudioManager.persistSettings({ musicVolume: volume });
    AudioManager.currentMusic?.setVolume(volume);
  },

  setVoiceVolume: async volume => {
    await AudioManager.persistSettings({ voiceVolume: volume });
    AudioManager.currentVoice?.setVolume(volume);
  },

  setEffectsVolume: async volume => {
    await AudioManager.persistSettings({ effectsVolume: volume });
  },

  fadeOutMusic: () => {
    AudioManager.stopBackgroundMusic();
  },

  fadeInMusic: key => {
    AudioManager.playBackgroundMusic(key);
  },

  stopAll: () => {
    AudioManager.stopBackgroundMusic();
    AudioManager.stopVoice();
    AudioManager.activeEffects.forEach(sound => {
      sound.stop();
      sound.release();
    });
    AudioManager.activeEffects = [];
  },
};

export default AudioManager;
