import { useTranslation } from 'react-i18next'
import { RefreshIcon } from '../components/Icons'
import { BackgroundSection } from '../components/sections/BackgroundSection'
import { ContactSection } from '../components/sections/ContactSection'
import { HeroSection } from '../components/sections/HeroSection'
import { ProjectsSection } from '../components/sections/ProjectsSection'
import { SkillsSection } from '../components/sections/SkillsSection'
import { usePortfolio } from '../context/portfolio-context'
import { normalizeLanguage, pickLocalized } from '../utils/portfolio'

export function HomePage() {
  const { t, i18n } = useTranslation()
  const { data, loading, error, refresh } = usePortfolio()
  const lang = normalizeLanguage(i18n.resolvedLanguage)

  const bio = data.profile ? pickLocalized(data.profile.bioFr, data.profile.bioEn, lang) : ''

  if (loading) {
    return (
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6 lg:px-8">
        <div
          aria-hidden="true"
          className="h-8 w-8 animate-spin rounded-full border-2 border-petrol-600 border-t-transparent dark:border-emerald-accent dark:border-t-transparent"
        />
        <p className="mt-4 text-sm text-muted-light dark:text-muted-dark">{t('common.loading')}</p>
      </div>
    )
  }

  return (
    <div>
      {error && (
        <div className="border-b border-amber-500/30 bg-amber-500/10">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs sm:px-6 lg:px-8">
            <div>
              <p className="font-semibold text-ink-light dark:text-ink-dark">
                {t('common.errorTitle')}
              </p>
              <p className="text-muted-light dark:text-muted-dark">
                {t('common.errorDescription')}
              </p>
            </div>
            <button
              type="button"
              onClick={() => void refresh()}
              className="inline-flex items-center gap-1.5 rounded-full border border-border-light bg-canvas-light px-3.5 py-1.5 font-semibold text-ink-light transition-colors hover:border-petrol-600 hover:text-petrol-600 dark:border-border-dark dark:bg-surface-dark dark:text-ink-dark dark:hover:border-emerald-accent dark:hover:text-emerald-accent"
            >
              <RefreshIcon className="h-3.5 w-3.5" />
              <span>{t('common.retry')}</span>
            </button>
          </div>
        </div>
      )}

      <HeroSection
        profile={data.profile}
        socialLinks={data.socialLinks}
        projects={data.projects}
        skills={data.skills}
        experiencesCount={data.experiences.length}
        lang={lang}
      />

      <div className="mx-auto max-w-6xl space-y-20 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <section id="about" className="scroll-mt-24">
          <p className="font-mono text-xs font-semibold tracking-wider text-petrol-600 uppercase dark:text-emerald-accent">
            {t('about.eyebrow')}
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-ink-light dark:text-ink-dark sm:text-3xl">
            {t('about.title')}
          </h2>
          <div className="mt-6 rounded-2xl border border-border-light bg-surface-light p-6 text-sm leading-relaxed text-muted-light dark:border-border-dark dark:bg-surface-dark dark:text-muted-dark sm:p-8">
            {bio || t('about.empty')}
          </div>
        </section>

        <ProjectsSection projects={data.projects} lang={lang} />

        <SkillsSection skills={data.skills} />

        <BackgroundSection
          experiences={data.experiences}
          educations={data.educations}
          lang={lang}
        />

        <ContactSection profile={data.profile} />
      </div>
    </div>
  )
}
