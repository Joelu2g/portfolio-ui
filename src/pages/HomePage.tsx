import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { ArrowRightIcon } from '../components/Icons'

const SECTION_KEYS = ['about', 'projects', 'experience', 'skills', 'contact'] as const

export function HomePage() {
  const { t } = useTranslation()

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <section className="rounded-2xl border border-border-light bg-surface-light p-6 shadow-xs transition-colors dark:border-border-dark dark:bg-surface-dark sm:p-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-border-light bg-subtle-light px-3 py-1 text-xs font-medium text-petrol-700 dark:border-border-dark dark:bg-subtle-dark dark:text-emerald-accent">
          <span className="h-2 w-2 rounded-full bg-emerald-accent" />
          <span>{t('hero.badge')}</span>
        </div>

        <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-5xl">
          {t('hero.name')}
        </h1>

        <p className="mt-3 font-mono text-sm font-medium text-petrol-600 dark:text-emerald-accent sm:text-base">
          {t('hero.role')}
        </p>

        <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {t('hero.summary')}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-lg bg-petrol-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-petrol-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-accent"
          >
            <span>{t('hero.ctaProjects')}</span>
            <ArrowRightIcon className="h-4 w-4" />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-lg border border-border-light bg-surface-light px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-petrol-600 hover:text-petrol-600 dark:border-border-dark dark:bg-subtle-dark dark:text-slate-100 dark:hover:border-emerald-accent dark:hover:text-emerald-accent"
          >
            {t('hero.ctaContact')}
          </a>

          <Link
            to="/admin/login"
            className="inline-flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:text-petrol-600 dark:text-slate-400 dark:hover:text-emerald-accent"
          >
            {t('hero.ctaAdmin')}
          </Link>
        </div>
      </section>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {SECTION_KEYS.map((key) => (
          <section
            key={key}
            id={key}
            className="scroll-mt-20 rounded-xl border border-border-light bg-surface-light p-6 transition-colors dark:border-border-dark dark:bg-surface-dark"
          >
            <p className="font-mono text-xs font-semibold tracking-wider text-petrol-600 uppercase dark:text-emerald-accent">
              {t(`sections.${key}.eyebrow`)}
            </p>
            <h2 className="mt-2 text-lg font-semibold text-slate-900 dark:text-slate-100">
              {t(`sections.${key}.title`)}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {t(`sections.${key}.description`)}
            </p>
          </section>
        ))}
      </div>
    </div>
  )
}
