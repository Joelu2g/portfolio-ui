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
      className="inline-flex h-9 items-center rounded-lg border border-border-light bg-subtle-light p-0.5 dark:border-border-dark dark:bg-subtle-dark"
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
            className={`rounded-md px-2.5 py-1 text-xs font-semibold tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-emerald-accent ${
              active
                ? 'bg-petrol-600 text-white shadow-xs dark:bg-petrol-600 dark:text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            {lang.label}
          </button>
        )
      })}
    </div>
  )
}
