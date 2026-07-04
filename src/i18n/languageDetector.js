import AsyncStorage from '@react-native-async-storage/async-storage';
import { getLocales } from 'react-native-localize';
import { storageKeys } from '../constants/storageKeys';

const supportedLanguages = ['en', 'ur'];

const normalizeLanguage = languageCode =>
  supportedLanguages.includes(languageCode) ? languageCode : 'en';

const languageDetector = {
  type: 'languageDetector',
  async: true,
  detect: async callback => {
    const savedLanguage = await AsyncStorage.getItem(storageKeys.language);

    if (savedLanguage) {
      callback(normalizeLanguage(savedLanguage));
      return;
    }

    const deviceLanguage = getLocales()[0]?.languageCode;
    callback(normalizeLanguage(deviceLanguage));
  },
  init: () => {},
  cacheUserLanguage: language => AsyncStorage.setItem(storageKeys.language, language),
};

export default languageDetector;
