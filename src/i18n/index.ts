import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import type { Language } from '../types/portfolio'
import enTranslation from './locales/en.json'
import frTranslation from './locales/fr.json'

export const LANG_STORAGE_KEY = 'portfolio-lang'

function detectInitialLanguage(): Language {
  try {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY)
    if (stored === 'fr' || stored === 'en') {
      return stored
    }
  } catch {
    // Ignore storage read failures
  }

  if (typeof navigator !== 'undefined' && navigator.language.toLowerCase().startsWith('en')) {
    return 'en'
  }

  return 'fr'
}

const initialLanguage = detectInitialLanguage()

void i18n.use(initReactI18next).init({
  resources: {
    fr: { translation: frTranslation },
    en: { translation: enTranslation },
  },
  lng: initialLanguage,
  fallbackLng: 'fr',
  supportedLngs: ['fr', 'en'],
  interpolation: {
    escapeValue: false,
  },
})

if (typeof document !== 'undefined') {
  document.documentElement.lang = initialLanguage
}

i18n.on('languageChanged', (lng) => {
  const normalized: Language = lng.startsWith('en') ? 'en' : 'fr'
  if (typeof document !== 'undefined') {
    document.documentElement.lang = normalized
  }
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, normalized)
  } catch {
    // Ignore storage write failures
  }
})

export default i18n
