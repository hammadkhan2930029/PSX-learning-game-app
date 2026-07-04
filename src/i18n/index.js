import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import languageDetector from './languageDetector';
import enCommon from '../locales/en/common.json';
import enAuth from '../locales/en/auth.json';
import enNavigation from '../locales/en/navigation.json';
import enHome from '../locales/en/home.json';
import enSettings from '../locales/en/settings.json';
import enLevels from '../locales/en/levels.json';
import urCommon from '../locales/ur/common.json';
import urAuth from '../locales/ur/auth.json';
import urNavigation from '../locales/ur/navigation.json';
import urHome from '../locales/ur/home.json';
import urSettings from '../locales/ur/settings.json';
import urLevels from '../locales/ur/levels.json';

i18n
  .use(languageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    ns: ['common', 'auth', 'navigation', 'home', 'settings', 'levels'],
    defaultNS: 'common',
    compatibilityJSON: 'v4',
    interpolation: {
      escapeValue: false,
    },
    resources: {
      en: {
        common: enCommon,
        auth: enAuth,
        navigation: enNavigation,
        home: enHome,
        settings: enSettings,
        levels: enLevels,
      },
      ur: {
        common: urCommon,
        auth: urAuth,
        navigation: urNavigation,
        home: urHome,
        settings: urSettings,
        levels: urLevels,
      },
    },
  });

export default i18n;
