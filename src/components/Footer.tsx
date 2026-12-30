import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { CheckIcon, CopyIcon, GithubIcon, LinkedinIcon, LockIcon, MailIcon } from './Icons'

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
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-petrol-600 font-mono text-xs font-bold text-white">
                AJ
              </span>
              <span>Armel Joël Songho</span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {t('footer.tagline')}
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              {t('footer.navigationTitle')}
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="/#about"
                  className="text-slate-600 transition-colors hover:text-petrol-600 dark:text-slate-300 dark:hover:text-emerald-accent"
                >
                  {t('nav.about')}
                </a>
              </li>
              <li>
                <a
                  href="/#projects"
                  className="text-slate-600 transition-colors hover:text-petrol-600 dark:text-slate-300 dark:hover:text-emerald-accent"
                >
                  {t('nav.projects')}
                </a>
              </li>
              <li>
                <a
                  href="/#experience"
                  className="text-slate-600 transition-colors hover:text-petrol-600 dark:text-slate-300 dark:hover:text-emerald-accent"
                >
                  {t('nav.experience')}
                </a>
              </li>
              <li>
                <a
                  href="/#skills"
                  className="text-slate-600 transition-colors hover:text-petrol-600 dark:text-slate-300 dark:hover:text-emerald-accent"
                >
                  {t('nav.skills')}
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              {t('footer.contactTitle')}
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${PUBLIC_EMAIL}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 transition-colors hover:text-petrol-600 dark:text-slate-200 dark:hover:text-emerald-accent"
              >
                <MailIcon className="h-4 w-4" />
                <span>{PUBLIC_EMAIL}</span>
              </a>
              <button
                type="button"
                onClick={() => void handleCopyEmail()}
                className="inline-flex items-center gap-1 rounded-md border border-border-light bg-subtle-light px-2 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-petrol-600 hover:text-petrol-600 dark:border-border-dark dark:bg-subtle-dark dark:text-slate-300 dark:hover:border-emerald-accent dark:hover:text-emerald-accent"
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

            <div className="flex items-center gap-3 pt-1">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub JoelSongho"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border-light px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-petrol-600 hover:text-petrol-600 dark:border-border-dark dark:text-slate-300 dark:hover:border-emerald-accent dark:hover:text-emerald-accent"
              >
                <GithubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Armel Joël Songho"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border-light px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-petrol-600 hover:text-petrol-600 dark:border-border-dark dark:text-slate-300 dark:hover:border-emerald-accent dark:hover:text-emerald-accent"
              >
                <LinkedinIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-border-light pt-6 text-xs text-slate-500 dark:border-border-dark dark:text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} Armel Joël Songho. {t('footer.rights')}
          </p>
          <Link
            to="/admin/login"
            className="inline-flex items-center gap-1.5 text-slate-500 transition-colors hover:text-petrol-600 dark:text-slate-400 dark:hover:text-emerald-accent"
          >
            <LockIcon className="h-3.5 w-3.5" />
            <span>{t('footer.adminAccess')}</span>
          </Link>
        </div>
      </div>
    </footer>
  )
}
