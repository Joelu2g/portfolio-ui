import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import type { Education, Experience, Language, Profile, Skill } from '../../types/portfolio'
import { groupSkillsByCategory, pickLocalized } from '../../utils/portfolio'
import {
  BriefcaseIcon,
  CheckCircleIcon,
  CpuIcon,
  GlobeIcon,
  GraduationCapIcon,
  LayersIcon,
  MapPinIcon,
  SearchIcon,
} from '../Icons'

interface AboutSectionProps {
  profile: Profile | null
  experiences: readonly Experience[]
  educations: readonly Education[]
  skills: readonly Skill[]
  lang: Language
}

export function AboutSection({
  profile,
  experiences,
  educations,
  skills,
  lang,
}: AboutSectionProps) {
  const { t } = useTranslation()

  const bio = profile ? pickLocalized(profile.bioFr, profile.bioEn, lang) : ''
  const bioParagraphs = useMemo(
    () =>
      bio
        .split(/\n{2,}/)
        .map((paragraph) => paragraph.trim())
        .filter((paragraph) => paragraph.length > 0),
    [bio],
  )

  const currentExperience = useMemo(
    () => experiences.find((item) => item.visible && item.current) ?? experiences.find((item) => item.visible) ?? null,
    [experiences],
  )

  const currentEducation = useMemo(
    () => educations.find((item) => item.visible && item.endDate === null) ?? educations.find((item) => item.visible) ?? null,
    [educations],
  )

  const activeDomainsCount = useMemo(() => groupSkillsByCategory(skills).length, [skills])

  const availabilityLabel = profile?.availabilityStatus
    ? t(`availability.${profile.availabilityStatus}`, {
        defaultValue: profile.availabilityStatus,
      })
    : null

  const pillars = [
    { key: 'analysis', icon: <SearchIcon className="h-4 w-4" /> },
    { key: 'quality', icon: <CheckCircleIcon className="h-4 w-4" /> },
    { key: 'ai', icon: <CpuIcon className="h-4 w-4" /> },
  ] as const

  return (
    <section id="about" className="scroll-mt-24">
      <p className="font-mono text-xs font-semibold tracking-wider text-petrol-600 uppercase dark:text-emerald-accent">
        {t('about.eyebrow')}
      </p>
      <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-ink-light dark:text-ink-dark sm:text-3xl">
        {t('about.title')}
      </h2>

      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <div className="min-w-0 space-y-6 lg:col-span-7">
          <div className="card-float animate-reveal rounded-2xl border border-petrol-300/60 bg-gradient-to-br from-white via-petrol-50/75 to-emerald-accent-soft/25 p-6 hover:border-petrol-600 dark:border-petrol-600/45 dark:from-surface-dark dark:via-petrol-900/55 dark:to-subtle-dark dark:hover:border-emerald-accent sm:p-8">
            {bioParagraphs.length > 0 ? (
              <div className="space-y-4 break-words text-sm leading-relaxed text-muted-light dark:text-muted-dark sm:text-base">
                {bioParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            ) : (
              <div className="space-y-3 text-sm text-muted-light dark:text-muted-dark">
                <p>{t('about.empty')}</p>
                <Link
                  to="/admin/login"
                  className="inline-flex items-center font-semibold text-petrol-600 hover:underline dark:text-emerald-accent"
                >
                  {t('common.configureInAdmin')}
                </Link>
              </div>
            )}
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold tracking-wider text-muted-light uppercase dark:text-muted-dark">
              {t('about.approachTitle')}
            </h3>
            <div className="mt-3 grid gap-4 sm:grid-cols-3">
              {pillars.map((pillar, index) => (
                <div
                  key={pillar.key}
                  style={{ animationDelay: `${(index + 1) * 90}ms` }}
                  className="card-float animate-reveal group rounded-2xl border border-petrol-300/60 bg-gradient-to-br from-white via-petrol-50/80 to-petrol-100/50 p-4 hover:border-emerald-accent dark:border-petrol-600/45 dark:from-surface-dark dark:via-petrol-900/65 dark:to-subtle-dark dark:hover:border-emerald-accent"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-petrol-600 text-white shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:bg-emerald-accent dark:bg-emerald-accent/20 dark:text-emerald-accent dark:group-hover:bg-emerald-accent dark:group-hover:text-petrol-900">
                    {pillar.icon}
                  </span>
                  <h4 className="mt-3 text-sm font-bold text-ink-light dark:text-ink-dark">
                    {t(`about.pillars.${pillar.key}.title`)}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-light dark:text-muted-dark">
                    {t(`about.pillars.${pillar.key}.description`)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside
          style={{ animationDelay: '150ms' }}
          className="card-float animate-reveal rounded-2xl border border-petrol-300/65 bg-gradient-to-br from-petrol-50/90 via-white to-emerald-accent-soft/30 p-6 hover:border-petrol-600 dark:border-petrol-600/50 dark:from-petrol-900/65 dark:via-surface-dark dark:to-subtle-dark dark:hover:border-emerald-accent sm:p-8 lg:col-span-5"
        >
          <h3 className="border-b border-border-light pb-3 font-mono text-xs font-semibold tracking-wider text-petrol-600 uppercase dark:border-border-dark dark:text-emerald-accent">
            {t('about.landmarksTitle')}
          </h3>

          <dl className="mt-5 space-y-4 text-sm">
            {currentExperience && (
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-subtle-light text-petrol-600 dark:bg-subtle-dark dark:text-emerald-accent">
                  <BriefcaseIcon className="h-4 w-4" />
                </span>
                <div>
                  <dt className="text-xs font-medium text-muted-light dark:text-muted-dark">
                    {t('about.landmarks.currentRole')}
                  </dt>
                  <dd className="mt-0.5 font-semibold text-ink-light dark:text-ink-dark">
                    {pickLocalized(currentExperience.roleFr, currentExperience.roleEn, lang)}
                  </dd>
                  <dd className="text-xs text-muted-light dark:text-muted-dark">
                    {currentExperience.organization}
                  </dd>
                </div>
              </div>
            )}

            {currentEducation && (
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-subtle-light text-petrol-600 dark:bg-subtle-dark dark:text-emerald-accent">
                  <GraduationCapIcon className="h-4 w-4" />
                </span>
                <div>
                  <dt className="text-xs font-medium text-muted-light dark:text-muted-dark">
                    {t('about.landmarks.education')}
                  </dt>
                  <dd className="mt-0.5 font-semibold text-ink-light dark:text-ink-dark">
                    {pickLocalized(currentEducation.degreeFr, currentEducation.degreeEn, lang)}
                  </dd>
                  <dd className="text-xs text-muted-light dark:text-muted-dark">
                    {currentEducation.institution}
                  </dd>
                </div>
              </div>
            )}

            {profile?.location && (
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-subtle-light text-petrol-600 dark:bg-subtle-dark dark:text-emerald-accent">
                  <MapPinIcon className="h-4 w-4" />
                </span>
                <div>
                  <dt className="text-xs font-medium text-muted-light dark:text-muted-dark">
                    {t('about.landmarks.location')}
                  </dt>
                  <dd className="mt-0.5 font-semibold text-ink-light dark:text-ink-dark">
                    {profile.location}
                  </dd>
                </div>
              </div>
            )}

            {availabilityLabel && (
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-subtle-light text-petrol-600 dark:bg-subtle-dark dark:text-emerald-accent">
                  <CheckCircleIcon className="h-4 w-4" />
                </span>
                <div>
                  <dt className="text-xs font-medium text-muted-light dark:text-muted-dark">
                    {t('about.landmarks.availability')}
                  </dt>
                  <dd className="mt-0.5 font-semibold text-ink-light dark:text-ink-dark">
                    {availabilityLabel}
                  </dd>
                </div>
              </div>
            )}

            {activeDomainsCount > 0 && (
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-subtle-light text-petrol-600 dark:bg-subtle-dark dark:text-emerald-accent">
                  <LayersIcon className="h-4 w-4" />
                </span>
                <div>
                  <dt className="text-xs font-medium text-muted-light dark:text-muted-dark">
                    {t('about.landmarks.domains')}
                  </dt>
                  <dd className="mt-0.5 font-semibold text-ink-light dark:text-ink-dark">
                    {activeDomainsCount}
                  </dd>
                </div>
              </div>
            )}

            <div className="flex items-start gap-3">
              <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-subtle-light text-petrol-600 dark:bg-subtle-dark dark:text-emerald-accent">
                <GlobeIcon className="h-4 w-4" />
              </span>
              <div>
                <dt className="text-xs font-medium text-muted-light dark:text-muted-dark">
                  {t('about.landmarks.languages')}
                </dt>
                <dd className="mt-0.5 font-semibold text-ink-light dark:text-ink-dark">
                  {t('about.landmarks.languagesValue')}
                </dd>
              </div>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  )
}
