import { useTranslation } from 'react-i18next'
import { useTheme } from '../context/theme-context'
import { MoonIcon, SunIcon } from './Icons'

export function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme()
  const { t } = useTranslation()

  const label = isDark ? t('theme.switchToLight') : t('theme.switchToDark')

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      aria-pressed={isDark}
      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-light bg-surface-light text-slate-700 transition-colors hover:border-petrol-600 hover:text-petrol-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-accent dark:border-border-dark dark:bg-surface-dark dark:text-slate-200 dark:hover:border-emerald-accent dark:hover:text-emerald-accent"
    >
      {isDark ? <SunIcon className="h-4 w-4" /> : <MoonIcon className="h-4 w-4" />}
    </button>
  )
}
