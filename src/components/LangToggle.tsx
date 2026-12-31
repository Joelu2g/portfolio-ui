import { useTranslation } from 'react-i18next'
import type { Language } from '../types/portfolio'

const LANGUAGES: readonly { code: Language; label: string; ariaKey: string }[] = [
  { code: 'fr', label: 'FR', ariaKey: 'lang.switchToFr' },
  { code: 'en', label: 'EN', ariaKey: 'lang.switchToEn' },
]

export function LangToggle() {
  const { i18n, t } = useTranslation()
  const currentLang: Language = i18n.resolvedLanguage?.startsWith('en') ? 'en' : 'fr'

  const handleSelect = (code: Language) => {
    if (code !== currentLang) {
      void i18n.changeLanguage(code)
    }
  }

  return (
    <div
      role="group"
      aria-label={t('lang.label')}
      className="inline-flex h-9 items-center rounded-full border border-white/15 bg-white/5 p-0.5 dark:border-border-dark dark:bg-surface-dark"
    >
      {LANGUAGES.map((lang) => {
        const active = currentLang === lang.code
        return (
          <button
            key={lang.code}
            type="button"
            onClick={() => handleSelect(lang.code)}
            aria-label={t(lang.ariaKey)}
            aria-pressed={active}
            className={`rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-emerald-accent ${
              active
                ? 'bg-emerald-accent text-white shadow-xs'
                : 'text-petrol-100 hover:text-white dark:text-muted-dark dark:hover:text-white'
            }`}
          >
            {lang.label}
          </button>
        )
      })}
    </div>
  )
}
