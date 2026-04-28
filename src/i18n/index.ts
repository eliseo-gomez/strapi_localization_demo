import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { fetchTranslations } from '../services/api';
import { LanguageOption, LanguageCode } from '../types';

const LANGUAGE_STORAGE_KEY = '@app_language';

// Language options mapping
export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { label: 'English USA', code: 'en' },
  { label: 'English Canada', code: 'en-ca' },
  { label: 'English United Kingdom', code: 'en-gb' },
  { label: 'Spanish', code: 'es' },
];

// Default language
const DEFAULT_LANGUAGE: LanguageCode = 'en';

// Initialize i18n with empty resources - will be loaded dynamically
i18n
  .use(initReactI18next)
  .init({
    compatibilityJSON: 'v3',
    lng: DEFAULT_LANGUAGE,
    fallbackLng: DEFAULT_LANGUAGE,
    resources: {
      [DEFAULT_LANGUAGE]: {
        translation: {},
      },
    },
    interpolation: {
      escapeValue: false,
    },
  });

/**
 * Loads translations from Strapi API and updates i18n resources
 * @param languageCode - The language code to load
 */
export const loadLanguage = async (languageCode: string): Promise<void> => {
  try {
    // Fetch translations from Strapi
    const translations = await fetchTranslations(languageCode);
    
    console.log(`Loaded translations for ${languageCode}:`, translations);
    
    // Update i18n resources - merge and deep merge enabled
    i18n.addResourceBundle(languageCode, 'translation', translations, true, true);
    
    // Change language - this should trigger re-renders in components using useTranslation
    await i18n.changeLanguage(languageCode);
    
    console.log(`Language changed to: ${i18n.language}`);
    console.log(`Available resources:`, Object.keys(i18n.store.data));
    
    // Save to AsyncStorage
    await AsyncStorage.setItem(LANGUAGE_STORAGE_KEY, languageCode);
  } catch (error) {
    console.error('Error loading language:', error);
    throw error;
  }
};

/**
 * Initializes i18n with saved language preference
 */
export const initializeI18n = async (): Promise<void> => {
  try {
    // Try to load saved language preference
    const savedLanguage = await AsyncStorage.getItem(LANGUAGE_STORAGE_KEY);
    
    if (savedLanguage) {
      // Load the saved language
      await loadLanguage(savedLanguage);
    } else {
      // Load default language
      await loadLanguage(DEFAULT_LANGUAGE);
    }
  } catch (error) {
    console.error('Error initializing i18n:', error);
    // Fallback to default language
    i18n.changeLanguage(DEFAULT_LANGUAGE);
  }
};

export default i18n;
