import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { CloseIcon, LockIcon, MenuIcon } from './Icons'
import { LangToggle } from './LangToggle'
import { ThemeToggle } from './ThemeToggle'

const NAV_LINKS = [
  { href: '/#about', key: 'nav.about' },
  { href: '/#projects', key: 'nav.projects' },
  { href: '/#experience', key: 'nav.experience' },
  { href: '/#skills', key: 'nav.skills' },
  { href: '/#contact', key: 'nav.contact' },
] as const

export function Navbar() {
  const { t } = useTranslation()
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="sticky top-0 z-40 border-b border-border-light bg-surface-light/90 backdrop-blur-md transition-colors dark:border-border-dark dark:bg-surface-dark/90">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={closeMenu}
          className="group inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-petrol-600 font-mono text-xs font-bold text-white transition-colors group-hover:bg-petrol-700">
            AJ
          </span>
          <span className="hidden sm:inline">Armel Joël Songho</span>
        </Link>

        <nav aria-label={t('nav.primaryLabel')} className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-subtle-light hover:text-petrol-600 dark:text-slate-300 dark:hover:bg-subtle-dark dark:hover:text-emerald-accent"
            >
              {t(item.key)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LangToggle />
          <ThemeToggle />

          <Link
            to="/admin/login"
            title={t('nav.admin')}
            aria-label={t('nav.admin')}
            className="hidden h-9 items-center gap-1.5 rounded-lg border border-border-light px-2.5 text-xs font-medium text-slate-600 transition-colors hover:border-petrol-600 hover:text-petrol-600 dark:border-border-dark dark:text-slate-400 dark:hover:border-emerald-accent dark:hover:text-emerald-accent sm:inline-flex"
          >
            <LockIcon className="h-3.5 w-3.5" />
            <span>{t('nav.admin')}</span>
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-light bg-surface-light text-slate-700 transition-colors hover:border-petrol-600 hover:text-petrol-600 dark:border-border-dark dark:bg-surface-dark dark:text-slate-200 dark:hover:border-emerald-accent md:hidden"
          >
            {menuOpen ? <CloseIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-border-light bg-surface-light px-4 py-3 dark:border-border-dark dark:bg-surface-dark md:hidden"
        >
          <nav aria-label={t('nav.primaryLabel')} className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="rounded-md px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-subtle-light hover:text-petrol-600 dark:text-slate-200 dark:hover:bg-subtle-dark dark:hover:text-emerald-accent"
              >
                {t(item.key)}
              </a>
            ))}
            <Link
              to="/admin/login"
              onClick={closeMenu}
              className="mt-1 inline-flex items-center gap-2 rounded-md border-t border-border-light px-3 pt-3 pb-2 text-sm font-medium text-slate-600 transition-colors hover:text-petrol-600 dark:border-border-dark dark:text-slate-300 dark:hover:text-emerald-accent"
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
