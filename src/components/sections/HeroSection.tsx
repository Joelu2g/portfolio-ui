import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import type { Language, Profile, Project, Skill, SocialLink } from '../../types/portfolio'
import { pickLocalized } from '../../utils/portfolio'
import {
  ArrowRightIcon,
  BriefcaseIcon,
  DownloadIcon,
  FolderCodeIcon,
  LayersIcon,
  MailIcon,
  MapPinIcon,
  ServerIcon,
} from '../Icons'
import { SocialLinkIcon } from '../SocialLinkIcon'

interface HeroSectionProps {
  profile: Profile | null
  socialLinks: readonly SocialLink[]
  projects: readonly Project[]
  skills: readonly Skill[]
  experiencesCount: number
  lang: Language
}

export function HeroSection({
  profile,
  socialLinks,
  projects,
  skills,
  experiencesCount,
  lang,
}: HeroSectionProps) {
  const { t } = useTranslation()

  const featuredProjects = projects.filter((project) => project.featured).slice(0, 3)
  const visibleSkills = skills.filter((skill) => skill.visible).slice(0, 9)
  const visibleLinks = socialLinks
    .filter((link) => link.visible)
    .sort((a, b) => a.displayOrder - b.displayOrder)

  const title = profile ? pickLocalized(profile.titleFr, profile.titleEn, lang) : ''
  const bio = profile ? pickLocalized(profile.bioFr, profile.bioEn, lang) : ''
  const heroImageUrl = profile?.heroImageUrl?.trim() || null
  const cvUrl = profile
    ? lang === 'en'
      ? (profile.cvUrlEn ?? profile.cvUrlFr)
      : (profile.cvUrlFr ?? profile.cvUrlEn)
    : null

  const availabilityLabel = profile?.availabilityStatus
    ? t(`availability.${profile.availabilityStatus}`, {
        defaultValue: profile.availabilityStatus,
      })
    : null
  const location = profile?.location?.trim() || null

  return (
    <section className="relative overflow-hidden bg-petrol-600 text-white transition-colors dark:bg-canvas-dark">
      {heroImageUrl ? (
        <>
          <img
            src={heroImageUrl}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-35 sm:object-right dark:opacity-25"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-petrol-600 via-petrol-600/90 to-petrol-800/70 dark:from-canvas-dark dark:via-canvas-dark/92 dark:to-petrol-900/75"
          />
        </>
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-petrol-600 via-petrol-700 to-petrol-900 dark:from-canvas-dark dark:via-petrol-900/75 dark:to-surface-dark"
        />
      )}

      <div
        aria-hidden="true"
        className="animate-orb-drift pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-emerald-accent/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-glow-pulse pointer-events-none absolute right-0 bottom-0 h-80 w-80 rounded-full bg-petrol-400/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 lg:px-8 lg:pt-16 lg:pb-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="animate-reveal min-w-0 lg:col-span-7">
            {(availabilityLabel || location) && (
              <div className="flex flex-wrap items-center gap-2">
                {availabilityLabel && (
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-accent/40 bg-white/12 px-3.5 py-1.5 text-xs font-medium text-petrol-50 backdrop-blur-xs dark:border-emerald-accent/35 dark:bg-surface-dark/90 dark:text-emerald-accent">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-accent opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-accent" />
                    </span>
                    <span>{availabilityLabel}</span>
                  </span>
                )}
                {location && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-petrol-800/50 px-3 py-1.5 text-xs font-medium text-petrol-100 backdrop-blur-xs dark:border-border-dark dark:bg-surface-dark/80 dark:text-muted-dark">
                    <MapPinIcon className="h-3.5 w-3.5 text-emerald-accent" />
                    <span>{location}</span>
                  </span>
                )}
              </div>
            )}

            {profile ? (
              <>
                <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
                  {profile.fullName}
                </h1>
                {title && (
                  <p className="mt-3 text-lg font-medium text-emerald-accent sm:text-xl">
                    {title}
                  </p>
                )}
                {bio && (
                  <p className="mt-5 max-w-xl break-words text-base leading-relaxed text-petrol-50/90 dark:text-muted-dark">
                    {bio}
                  </p>
                )}
              </>
            ) : (
              <>
                <h1 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  {t('hero.emptyTitle')}
                </h1>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-petrol-100 dark:text-muted-dark">
                  {t('hero.emptySubtitle')}
                </p>
              </>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {profile ? (
                <>
                  <Link
                    to="/#projects"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-petrol-700 transition-colors hover:bg-petrol-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-accent dark:bg-petrol-600 dark:text-white dark:hover:bg-petrol-500"
                  >
                    <span>{t('hero.ctaProjects')}</span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>

                  {cvUrl && (
                    <a
                      href={cvUrl}
                      target="_blank"
                      rel="noreferrer"
                      download
                      className="inline-flex items-center gap-2 rounded-full border border-emerald-accent/60 bg-emerald-accent/15 px-5 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-emerald-accent/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-accent"
                    >
                      <DownloadIcon className="h-4 w-4 text-emerald-accent" />
                      <span>{t('hero.downloadCv')}</span>
                    </a>
                  )}

                  <Link
                    to="/#contact"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:border-emerald-accent hover:bg-white/10 dark:border-border-dark dark:bg-surface-dark/80 dark:hover:border-emerald-accent"
                  >
                    <MailIcon className="h-4 w-4" />
                    <span>{t('hero.ctaContact')}</span>
                  </Link>
                </>
              ) : (
                <Link
                  to="/admin/login"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-petrol-700 transition-colors hover:bg-petrol-50 dark:bg-petrol-600 dark:text-white dark:hover:bg-petrol-500"
                >
                  <span>{t('common.configureInAdmin')}</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              )}
            </div>

            {visibleLinks.length > 0 && (
              <div className="mt-7 flex flex-wrap items-center gap-2.5">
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
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-petrol-800/60 text-petrol-50 backdrop-blur-xs transition-colors hover:border-emerald-accent hover:bg-petrol-700 hover:text-emerald-accent dark:border-border-dark dark:bg-surface-dark/90 dark:text-ink-dark dark:hover:border-emerald-accent dark:hover:text-emerald-accent"
                    >
                      <SocialLinkIcon link={link} />
                    </a>
                  )
                })}
              </div>
            )}
          </div>

          <div className="animate-reveal lg:col-span-5" style={{ animationDelay: '120ms' }}>
            <div className="card-float-featured animate-float-slow rounded-2xl border border-emerald-accent/35 bg-gradient-to-br from-petrol-800/90 via-petrol-900/90 to-petrol-900/95 p-5 backdrop-blur-md dark:border-emerald-accent/30 dark:from-petrol-900/85 dark:via-surface-dark/95 dark:to-canvas-dark/95 sm:p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-3.5 dark:border-border-dark">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-accent" />
                  <span className="font-mono text-xs text-petrol-100 dark:text-muted-dark">
                    {t('hero.cardHeader')}
                  </span>
                </div>
                <span className="rounded-full bg-emerald-accent/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-accent">
                  {profile ? t('hero.cardStatusActive') : t('hero.cardStatusEmpty')}
                </span>
              </div>

              <div className="mt-4 space-y-2.5">
                <p className="font-mono text-[11px] tracking-wider text-petrol-200 uppercase dark:text-muted-dark">
                  {t('hero.cardFeaturedLabel')}
                </p>
                {featuredProjects.length > 0 ? (
                  <div className="grid gap-2">
                    {featuredProjects.map((project) => (
                      <div
                        key={project.id}
                        className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-petrol-900/60 px-3.5 py-2.5 text-xs dark:border-border-dark dark:bg-subtle-dark"
                      >
                        <span className="truncate font-medium text-white">
                          {pickLocalized(project.titleFr, project.titleEn, lang)}
                        </span>
                        <span className="shrink-0 font-mono text-emerald-accent">
                          {t(`projects.status.${project.status}`, {
                            defaultValue: project.status,
                          })}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="rounded-xl border border-dashed border-white/15 px-3.5 py-3 text-xs text-petrol-200 dark:border-border-dark dark:text-muted-dark">
                    {t('hero.cardFeaturedEmpty')}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <p className="font-mono text-[11px] tracking-wider text-petrol-200 uppercase dark:text-muted-dark">
                  {t('hero.cardStackLabel')}
                </p>
                {visibleSkills.length > 0 ? (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {visibleSkills.map((skill) => (
                      <span
                        key={skill.id}
                        className="rounded-md border border-white/10 bg-white/8 px-2.5 py-1 font-mono text-[11px] text-petrol-50 dark:border-border-dark dark:bg-canvas-dark dark:text-ink-dark"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="mt-2.5 text-xs text-petrol-200 dark:text-muted-dark">
                    {t('hero.cardStackEmpty')}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div
          style={{ animationDelay: '200ms' }}
          className="card-float animate-reveal mt-12 grid grid-cols-2 gap-4 rounded-2xl border border-emerald-accent/30 bg-gradient-to-r from-petrol-800/85 via-petrol-900/80 to-petrol-800/85 p-5 backdrop-blur-md dark:border-emerald-accent/25 dark:from-surface-dark/95 dark:via-petrol-900/75 dark:to-surface-dark/95 lg:grid-cols-4 lg:gap-6 lg:p-6"
        >
          <div className="flex items-center gap-3.5">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-emerald-accent dark:bg-subtle-dark">
              <FolderCodeIcon className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xl font-bold text-white sm:text-2xl">{projects.length}</p>
              <p className="text-xs text-petrol-100 dark:text-muted-dark">
                {t('metrics.projectsLabel')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-emerald-accent dark:bg-subtle-dark">
              <ServerIcon className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xl font-bold text-white sm:text-2xl">
                {projects.filter((project) => project.featured).length}
              </p>
              <p className="text-xs text-petrol-100 dark:text-muted-dark">
                {t('metrics.featuredLabel')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-emerald-accent dark:bg-subtle-dark">
              <BriefcaseIcon className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xl font-bold text-white sm:text-2xl">{experiencesCount}</p>
              <p className="text-xs text-petrol-100 dark:text-muted-dark">
                {t('metrics.experiencesLabel')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-emerald-accent dark:bg-subtle-dark">
              <LayersIcon className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xl font-bold text-white sm:text-2xl">
                {skills.filter((skill) => skill.visible).length}
              </p>
              <p className="text-xs text-petrol-100 dark:text-muted-dark">
                {t('metrics.skillsLabel')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
