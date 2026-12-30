import { useTranslation } from 'react-i18next'
import { Link, Outlet } from 'react-router-dom'
import { ArrowLeftIcon, ShieldIcon } from '../components/Icons'
import { LangToggle } from '../components/LangToggle'
import { ThemeToggle } from '../components/ThemeToggle'

export function AdminLayout() {
  const { t } = useTranslation()

  return (
    <div className="flex min-h-svh flex-col bg-canvas-light text-slate-900 transition-colors dark:bg-canvas-dark dark:text-slate-100">
      <header className="border-b border-border-light bg-surface-light transition-colors dark:border-border-dark dark:bg-surface-dark">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-petrol-600 text-white">
              <ShieldIcon className="h-4 w-4" />
            </span>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Armel Joël Songho
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{t('admin.badge')}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <LangToggle />
            <ThemeToggle />
            <Link
              to="/"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border-light px-3 text-xs font-medium text-slate-700 transition-colors hover:border-petrol-600 hover:text-petrol-600 dark:border-border-dark dark:text-slate-300 dark:hover:border-emerald-accent dark:hover:text-emerald-accent"
            >
              <ArrowLeftIcon className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t('admin.backToPortfolio')}</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>
    </div>
  )
}
