import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import {
  CheckIcon,
  CopyIcon,
  GithubIcon,
  LinkedinIcon,
  LockIcon,
  MailIcon,
  MapPinIcon,
} from './Icons'

const PUBLIC_EMAIL = 'songhojoel3@gmail.com'
const GITHUB_URL = 'https://github.com/JoelSongho'
const LINKEDIN_URL = 'https://www.linkedin.com/in/armel-joel-songho'

export function Footer() {
  const { t } = useTranslation()
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PUBLIC_EMAIL)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <footer className="mt-auto border-t border-border-light bg-surface-light transition-colors dark:border-border-dark dark:bg-surface-dark">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2.5 text-sm font-semibold text-ink-light dark:text-ink-dark">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-petrol-600 font-mono text-xs font-bold text-white">
                AJ
              </span>
              <span>Armel Joël Songho</span>
            </div>
            <p className="text-sm leading-relaxed text-muted-light dark:text-muted-dark">
              {t('footer.tagline')}
            </p>
            <div className="flex items-center gap-2 pt-1">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub JoelSongho"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-light bg-canvas-light text-ink-light transition-colors hover:border-petrol-600 hover:text-petrol-600 dark:border-border-dark dark:bg-subtle-dark dark:text-ink-dark dark:hover:border-emerald-accent dark:hover:text-emerald-accent"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Armel Joël Songho"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-light bg-canvas-light text-ink-light transition-colors hover:border-petrol-600 hover:text-petrol-600 dark:border-border-dark dark:bg-subtle-dark dark:text-ink-dark dark:hover:border-emerald-accent dark:hover:text-emerald-accent"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PUBLIC_EMAIL}`}
                aria-label="Email"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-light bg-canvas-light text-ink-light transition-colors hover:border-petrol-600 hover:text-petrol-600 dark:border-border-dark dark:bg-subtle-dark dark:text-ink-dark dark:hover:border-emerald-accent dark:hover:text-emerald-accent"
              >
                <MailIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-xs font-semibold tracking-wider text-ink-light uppercase dark:text-ink-dark">
              {t('footer.navigationTitle')}
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="/#projects"
                  className="text-muted-light transition-colors hover:text-petrol-600 dark:text-muted-dark dark:hover:text-emerald-accent"
                >
                  {t('nav.projects')}
                </a>
              </li>
              <li>
                <a
                  href="/#skills"
                  className="text-muted-light transition-colors hover:text-petrol-600 dark:text-muted-dark dark:hover:text-emerald-accent"
                >
                  {t('nav.skills')}
                </a>
              </li>
              <li>
                <a
                  href="/#about"
                  className="text-muted-light transition-colors hover:text-petrol-600 dark:text-muted-dark dark:hover:text-emerald-accent"
                >
                  {t('nav.about')}
                </a>
              </li>
              <li>
                <a
                  href="/#experience"
                  className="text-muted-light transition-colors hover:text-petrol-600 dark:text-muted-dark dark:hover:text-emerald-accent"
                >
                  {t('nav.experience')}
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-xs font-semibold tracking-wider text-ink-light uppercase dark:text-ink-dark">
              {t('footer.expertiseTitle')}
            </h2>
            <ul className="space-y-2.5 text-sm text-muted-light dark:text-muted-dark">
              <li>{t('footer.expertiseItems.fullstack')}</li>
              <li>{t('footer.expertiseItems.payments')}</li>
              <li>{t('footer.expertiseItems.ai')}</li>
              <li>{t('footer.expertiseItems.health')}</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-xs font-semibold tracking-wider text-ink-light uppercase dark:text-ink-dark">
              {t('footer.contactTitle')}
            </h2>
            <div className="space-y-2.5 text-sm">
              <a
                href={`mailto:${PUBLIC_EMAIL}`}
                className="flex items-center gap-2 font-medium text-ink-light transition-colors hover:text-petrol-600 dark:text-ink-dark dark:hover:text-emerald-accent"
              >
                <MailIcon className="h-4 w-4 shrink-0 text-petrol-600 dark:text-emerald-accent" />
                <span className="truncate">{PUBLIC_EMAIL}</span>
              </a>
              <p className="flex items-center gap-2 text-muted-light dark:text-muted-dark">
                <MapPinIcon className="h-4 w-4 shrink-0 text-petrol-600 dark:text-emerald-accent" />
                <span>{t('footer.location')}</span>
              </p>
              <button
                type="button"
                onClick={() => void handleCopyEmail()}
                className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-border-light bg-canvas-light px-3 py-1.5 text-xs font-medium text-ink-light transition-colors hover:border-petrol-600 hover:text-petrol-600 dark:border-border-dark dark:bg-subtle-dark dark:text-ink-dark dark:hover:border-emerald-accent dark:hover:text-emerald-accent"
              >
                {copied ? (
                  <>
                    <CheckIcon className="h-3.5 w-3.5 text-emerald-accent" />
                    <span>{t('footer.emailCopied')}</span>
                  </>
                ) : (
                  <>
                    <CopyIcon className="h-3.5 w-3.5" />
                    <span>{t('footer.copyEmail')}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border-light pt-6 text-xs text-muted-light dark:border-border-dark dark:text-muted-dark sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} Armel Joël Songho. {t('footer.rights')}
          </p>
          <Link
            to="/admin/login"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-petrol-600 dark:hover:text-emerald-accent"
          >
            <LockIcon className="h-3.5 w-3.5" />
            <span>{t('footer.adminAccess')}</span>
          </Link>
        </div>
      </div>
    </footer>
  )
}
