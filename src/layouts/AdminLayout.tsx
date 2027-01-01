import { useTranslation } from 'react-i18next'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { ArrowLeftIcon, ShieldIcon } from '../components/Icons'
import { LangToggle } from '../components/LangToggle'
import { ThemeToggle } from '../components/ThemeToggle'

export function AdminLayout() {
  const { t } = useTranslation()
  const { pathname } = useLocation()
  const showAdminNav = !pathname.endsWith('/login')

  return (
    <div className="flex min-h-svh flex-col bg-canvas-light text-ink-light transition-colors dark:bg-canvas-dark dark:text-ink-dark">
      <header className="border-b border-white/10 bg-petrol-700 text-white transition-colors dark:border-border-dark dark:bg-surface-dark">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white text-petrol-700 dark:bg-petrol-600 dark:text-white">
                <ShieldIcon className="h-4 w-4" />
              </span>
              <div className="leading-tight">
                <p className="text-sm font-semibold text-white">{t('common.brandFallback')}</p>
                <p className="text-xs text-petrol-100 dark:text-muted-dark">{t('admin.badge')}</p>
              </div>
            </div>

            {showAdminNav && (
              <nav className="hidden items-center gap-1 sm:flex">
                <NavLink
                  to="/admin/dashboard"
                  className={({ isActive }) =>
                    `rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'bg-white/15 text-white dark:bg-subtle-dark dark:text-emerald-accent'
                        : 'text-petrol-100 hover:bg-white/10 hover:text-white dark:text-muted-dark dark:hover:text-white'
                    }`
                  }
                >
                  {t('admin.nav.dashboard')}
                </NavLink>
                <NavLink
                  to="/admin/projects"
                  className={({ isActive }) =>
                    `rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'bg-white/15 text-white dark:bg-subtle-dark dark:text-emerald-accent'
                        : 'text-petrol-100 hover:bg-white/10 hover:text-white dark:text-muted-dark dark:hover:text-white'
                    }`
                  }
                >
                  {t('admin.nav.projects')}
                </NavLink>
              </nav>
            )}
          </div>

          <div className="flex items-center gap-2">
            <LangToggle />
            <ThemeToggle />
            <Link
              to="/"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3.5 text-xs font-medium text-white transition-colors hover:border-emerald-accent hover:text-emerald-accent dark:border-border-dark dark:bg-subtle-dark"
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
