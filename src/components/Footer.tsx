import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { usePortfolio } from '../context/portfolio-context'
import { useCopyToClipboard } from '../hooks/useCopyToClipboard'
import type { SocialLink } from '../types/portfolio'
import { getInitials, normalizeLanguage, pickLocalized } from '../utils/portfolio'
import {
  CheckIcon,
  CopyIcon,
  GithubIcon,
  GlobeIcon,
  LinkedinIcon,
  LockIcon,
  MailIcon,
  MapPinIcon,
} from './Icons'

function renderSocialIcon(link: SocialLink) {
  const key = (link.icon ?? link.platform).trim().toLowerCase()
  if (key.includes('github')) {
    return <GithubIcon className="h-4 w-4" />
  }
  if (key.includes('linkedin')) {
    return <LinkedinIcon className="h-4 w-4" />
  }
  if (key.includes('mail') || link.url.startsWith('mailto:')) {
    return <MailIcon className="h-4 w-4" />
  }
  return <GlobeIcon className="h-4 w-4" />
}

export function Footer() {
  const { t, i18n } = useTranslation()
  const { data } = usePortfolio()
  const { copied, copy } = useCopyToClipboard()
  const lang = normalizeLanguage(i18n.resolvedLanguage)

  const profile = data.profile
  const brandName = profile?.fullName?.trim() || t('common.brandFallback')
  const initials = getInitials(profile?.fullName, 'PF')
  const tagline = profile ? pickLocalized(profile.titleFr, profile.titleEn, lang) : ''
  const publicEmail = profile?.emailPublic?.trim() || ''
  const location = profile?.location?.trim() || ''
  const visibleLinks = data.socialLinks
    .filter((link) => link.visible)
    .sort((a, b) => a.displayOrder - b.displayOrder)

  return (
    <footer className="mt-auto border-t border-border-light bg-surface-light transition-colors dark:border-border-dark dark:bg-surface-dark">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2.5 text-sm font-semibold text-ink-light dark:text-ink-dark">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-petrol-600 font-mono text-xs font-bold text-white">
                {initials}
              </span>
              <span>{brandName}</span>
            </div>

            {tagline && (
              <p className="text-sm leading-relaxed text-muted-light dark:text-muted-dark">
                {tagline}
              </p>
            )}

            {visibleLinks.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {visibleLinks.map((link) => {
                  const isMailto = link.url.startsWith('mailto:')
                  return (
                    <a
                      key={link.id}
                      href={link.url}
                      target={isMailto ? undefined : '_blank'}
                      rel={isMailto ? undefined : 'noreferrer'}
                      aria-label={link.platform}
                      title={link.platform}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-light bg-canvas-light text-ink-light transition-colors hover:border-petrol-600 hover:text-petrol-600 dark:border-border-dark dark:bg-subtle-dark dark:text-ink-dark dark:hover:border-emerald-accent dark:hover:text-emerald-accent"
                    >
                      {renderSocialIcon(link)}
                    </a>
                  )
                })}
              </div>
            )}
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-ink-light uppercase dark:text-ink-dark">
              {t('footer.navigationTitle')}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/#about"
                  className="text-muted-light transition-colors hover:text-petrol-600 dark:text-muted-dark dark:hover:text-emerald-accent"
                >
                  {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link
                  to="/#projects"
                  className="text-muted-light transition-colors hover:text-petrol-600 dark:text-muted-dark dark:hover:text-emerald-accent"
                >
                  {t('nav.projects')}
                </Link>
              </li>
              <li>
                <Link
                  to="/#skills"
                  className="text-muted-light transition-colors hover:text-petrol-600 dark:text-muted-dark dark:hover:text-emerald-accent"
                >
                  {t('nav.skills')}
                </Link>
              </li>
              <li>
                <Link
                  to="/#experience"
                  className="text-muted-light transition-colors hover:text-petrol-600 dark:text-muted-dark dark:hover:text-emerald-accent"
                >
                  {t('nav.experience')}
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-ink-light uppercase dark:text-ink-dark">
              {t('footer.contactTitle')}
            </h3>
            <div className="space-y-2.5 text-sm">
              {publicEmail && (
                <a
                  href={`mailto:${publicEmail}`}
                  className="flex items-center gap-2 font-medium text-ink-light transition-colors hover:text-petrol-600 dark:text-ink-dark dark:hover:text-emerald-accent"
                >
                  <MailIcon className="h-4 w-4 shrink-0 text-petrol-600 dark:text-emerald-accent" />
                  <span className="truncate">{publicEmail}</span>
                </a>
              )}
              {location && (
                <p className="flex items-center gap-2 text-muted-light dark:text-muted-dark">
                  <MapPinIcon className="h-4 w-4 shrink-0 text-petrol-600 dark:text-emerald-accent" />
                  <span>{location}</span>
                </p>
              )}
              {publicEmail && (
                <button
                  type="button"
                  onClick={() => void copy(publicEmail)}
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
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border-light pt-6 text-xs text-muted-light dark:border-border-dark dark:text-muted-dark sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {brandName}. {t('footer.rights')}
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
