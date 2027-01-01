import { useTranslation } from 'react-i18next'
import type { Education, Experience, Language } from '../../types/portfolio'
import { formatDateRange, pickLocalized } from '../../utils/portfolio'
import { BriefcaseIcon, GraduationCapIcon } from '../Icons'

interface BackgroundSectionProps {
  experiences: readonly Experience[]
  educations: readonly Education[]
  lang: Language
}

export function BackgroundSection({
  experiences,
  educations,
  lang,
}: BackgroundSectionProps) {
  const { t } = useTranslation()
  const presentLabel = t('common.present')

  return (
    <section id="experience" className="scroll-mt-24">
      <p className="font-mono text-xs font-semibold tracking-wider text-petrol-600 uppercase dark:text-emerald-accent">
        {t('background.eyebrow')}
      </p>
      <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-ink-light dark:text-ink-dark sm:text-3xl">
        {t('background.title')}
      </h2>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="card-float animate-reveal rounded-2xl border border-petrol-300/65 bg-gradient-to-br from-white via-petrol-50/80 to-emerald-accent-soft/25 p-6 hover:border-petrol-600 dark:border-petrol-600/50 dark:from-surface-dark dark:via-petrol-900/60 dark:to-subtle-dark dark:hover:border-emerald-accent">
          <div className="flex items-center gap-2.5 border-b border-border-light pb-4 dark:border-border-dark">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-petrol-600 text-white dark:bg-emerald-accent/20 dark:text-emerald-accent">
              <BriefcaseIcon className="h-4 w-4" />
            </span>
            <h3 className="text-base font-bold text-ink-light dark:text-ink-dark">
              {t('background.experienceTitle')}
            </h3>
          </div>

          {experiences.length === 0 ? (
            <p className="mt-5 text-sm text-muted-light dark:text-muted-dark">
              {t('background.emptyExperiences')}
            </p>
          ) : (
            <div className="mt-5 space-y-5">
              {experiences.map((experience) => {
                const description = pickLocalized(
                  experience.descriptionFr,
                  experience.descriptionEn,
                  lang,
                )
                return (
                  <div
                    key={experience.id}
                    className="border-l-2 border-petrol-600/30 pl-4 dark:border-emerald-accent/40"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-sm font-bold text-ink-light dark:text-ink-dark">
                        {pickLocalized(experience.roleFr, experience.roleEn, lang)}
                      </h4>
                      <span className="font-mono text-[11px] text-petrol-600 dark:text-emerald-accent">
                        {formatDateRange(
                          experience.startDate,
                          experience.endDate,
                          experience.current,
                          lang,
                          presentLabel,
                        )}
                      </span>
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      <p className="text-xs font-semibold text-muted-light dark:text-muted-dark">
                        {experience.organization}
                      </p>
                      <span className="rounded-full bg-subtle-light px-2 py-0.5 text-[10px] font-semibold text-petrol-700 dark:bg-subtle-dark dark:text-emerald-accent">
                        {t(`background.experienceTypes.${experience.type}`, {
                          defaultValue: experience.type,
                        })}
                      </span>
                    </div>
                    {description && (
                      <p className="mt-1.5 text-xs leading-relaxed text-muted-light dark:text-muted-dark">
                        {description}
                      </p>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </div>

        <div
          style={{ animationDelay: '100ms' }}
          className="card-float animate-reveal rounded-2xl border border-petrol-300/65 bg-gradient-to-br from-white via-petrol-50/80 to-emerald-accent-soft/25 p-6 hover:border-petrol-600 dark:border-petrol-600/50 dark:from-surface-dark dark:via-petrol-900/60 dark:to-subtle-dark dark:hover:border-emerald-accent"
        >
          <div className="flex items-center gap-2.5 border-b border-border-light pb-4 dark:border-border-dark">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-petrol-600 text-white dark:bg-emerald-accent/20 dark:text-emerald-accent">
              <GraduationCapIcon className="h-4 w-4" />
            </span>
            <h3 className="text-base font-bold text-ink-light dark:text-ink-dark">
              {t('background.educationTitle')}
            </h3>
          </div>

          {educations.length === 0 ? (
            <p className="mt-5 text-sm text-muted-light dark:text-muted-dark">
              {t('background.emptyEducations')}
            </p>
          ) : (
            <div className="mt-5 space-y-5">
              {educations.map((education) => {
                const details = pickLocalized(education.detailsFr, education.detailsEn, lang)
                return (
                  <div
                    key={education.id}
                    className="border-l-2 border-petrol-600/30 pl-4 dark:border-emerald-accent/40"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-sm font-bold text-ink-light dark:text-ink-dark">
                        {pickLocalized(education.degreeFr, education.degreeEn, lang)}
                      </h4>
                      <span className="font-mono text-[11px] text-petrol-600 dark:text-emerald-accent">
                        {formatDateRange(
                          education.startDate,
                          education.endDate,
                          education.endDate === null,
                          lang,
                          presentLabel,
                        )}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs font-semibold text-muted-light dark:text-muted-dark">
                      {education.institution}
                    </p>
                    {details && (
                      <p className="mt-1.5 text-xs leading-relaxed text-muted-light dark:text-muted-dark">
                        {details}
                      </p>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
