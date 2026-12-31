import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { usePortfolio } from '../context/portfolio-context'
import { getInitials } from '../utils/portfolio'
import { ArrowRightIcon, CloseIcon, LockIcon, MenuIcon } from './Icons'
import { LangToggle } from './LangToggle'
import { ThemeToggle } from './ThemeToggle'

const NAV_LINKS = [
  { to: '/#about', key: 'nav.about' },
  { to: '/#projects', key: 'nav.projects' },
  { to: '/#skills', key: 'nav.skills' },
  { to: '/#experience', key: 'nav.experience' },
  { to: '/#contact', key: 'nav.contact' },
] as const

export function Navbar() {
  const { t } = useTranslation()
  const { data } = usePortfolio()
  const [menuOpen, setMenuOpen] = useState(false)

  const brandName = data.profile?.fullName?.trim() || t('common.brandFallback')
  const initials = getInitials(data.profile?.fullName, 'PF')

  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    if (!menuOpen) {
      return
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-petrol-700/95 text-white backdrop-blur-md transition-colors dark:border-border-dark dark:bg-canvas-dark/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={closeMenu}
          className="group inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white font-mono text-xs font-bold text-petrol-700 transition-colors group-hover:bg-emerald-accent group-hover:text-white dark:bg-petrol-600 dark:text-white">
            {initials}
          </span>
          <span className="hidden sm:inline">{brandName}</span>
        </Link>

        <nav aria-label={t('nav.primaryLabel')} className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-full px-3.5 py-1.5 text-sm font-medium text-petrol-100 transition-colors hover:bg-white/10 hover:text-white dark:text-muted-dark dark:hover:bg-subtle-dark dark:hover:text-white"
            >
              {t(item.key)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LangToggle />
          <ThemeToggle />

          <Link
            to="/admin/login"
            title={t('nav.admin')}
            aria-label={t('nav.admin')}
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-petrol-100 transition-colors hover:border-emerald-accent hover:text-white dark:border-border-dark dark:bg-surface-dark dark:text-muted-dark dark:hover:border-emerald-accent dark:hover:text-emerald-accent sm:inline-flex"
          >
            <LockIcon className="h-4 w-4" />
          </Link>

          <Link
            to="/#contact"
            className="hidden h-9 items-center gap-1.5 rounded-full bg-white px-4 text-xs font-semibold text-petrol-700 transition-colors hover:bg-petrol-50 dark:bg-petrol-600 dark:text-white dark:hover:bg-petrol-500 lg:inline-flex"
          >
            <span>{t('nav.hireMe')}</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-emerald-accent dark:border-border-dark dark:bg-surface-dark md:hidden"
          >
            {menuOpen ? <CloseIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-white/10 bg-petrol-800 px-4 py-3 dark:border-border-dark dark:bg-surface-dark md:hidden"
        >
          <nav aria-label={t('nav.primaryLabel')} className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={closeMenu}
                className="rounded-lg px-3 py-2 text-sm font-medium text-petrol-100 transition-colors hover:bg-white/10 hover:text-white dark:text-ink-dark dark:hover:bg-subtle-dark"
              >
                {t(item.key)}
              </Link>
            ))}
            <Link
              to="/admin/login"
              onClick={closeMenu}
              className="mt-1 inline-flex items-center gap-2 border-t border-white/10 px-3 pt-3 pb-2 text-sm font-medium text-petrol-100 transition-colors hover:text-emerald-accent dark:border-border-dark dark:text-muted-dark"
            >
              <LockIcon className="h-4 w-4" />
              <span>{t('nav.admin')}</span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
