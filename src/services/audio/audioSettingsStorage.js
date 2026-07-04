import AsyncStorage from '@react-native-async-storage/async-storage';

const AUDIO_SETTINGS_KEY = 'psx_learning_audio_settings';

export const defaultAudioSettings = {
  musicEnabled: true,
  effectsEnabled: true,
  voiceEnabled: true,
  musicVolume: 0.65,
  effectsVolume: 0.8,
  voiceVolume: 0.85,
  muted: false,
};

export const loadAudioSettings = async () => {
  const savedSettings = await AsyncStorage.getItem(AUDIO_SETTINGS_KEY);

  if (!savedSettings) {
    return defaultAudioSettings;
  }

  return {
    ...defaultAudioSettings,
    ...JSON.parse(savedSettings),
  };
};

export const saveAudioSettings = settings =>
  AsyncStorage.setItem(AUDIO_SETTINGS_KEY, JSON.stringify(settings));
