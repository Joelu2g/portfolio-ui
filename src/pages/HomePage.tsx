import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  ArrowRightIcon,
  BriefcaseIcon,
  CheckCircleIcon,
  CheckIcon,
  CodeIcon,
  CopyIcon,
  CpuIcon,
  FolderCodeIcon,
  GlobeIcon,
  GraduationCapIcon,
  LayersIcon,
  MailIcon,
  RocketIcon,
  SearchIcon,
  ServerIcon,
} from '../components/Icons'

const PUBLIC_EMAIL = 'songhojoel3@gmail.com'
const GITHUB_URL = 'https://github.com/JoelSongho'

const FEATURED_PROJECTS = [
  {
    key: 'u2gesco',
    statusKey: 'inProduction',
    code: 'U2GESCO // PROD',
    stack: ['Spring Boot', 'React', 'Notch Pay', 'Campay', 'Groq AI'],
  },
  {
    key: 'openHospitalWeb',
    statusKey: 'openSource',
    code: 'OPEN HOSPITAL // WEB',
    stack: ['Java', 'REST API', 'JasperReports', 'Cypress', 'TypeScript'],
  },
  {
    key: 'uni2growFamily',
    statusKey: 'online',
    code: 'UNI2GROW FAMILY // MS',
    stack: ['Spring Boot', 'Microservice', 'JasperReports', 'JSON', 'Docker'],
  },
] as const

const OTHER_PROJECTS = [
  { key: 'openHospitalDesktop', statusKey: 'completed', stack: 'Java · JPA · MySQL · JasperReports' },
  { key: 'dschangConnect', statusKey: 'inAnalysis', stack: 'Analyse fonctionnelle · Architecture 5 blocs' },
  { key: 'churnPrediction', statusKey: 'completed', stack: 'Python · Pandas · XGBoost · LightGBM · ROC AUC' },
  { key: 'ekotrust', statusKey: 'concept', stack: 'Prototype trilingue · Pitch interne' },
  { key: 'dschangSignal', statusKey: 'completed', stack: 'Spring Boot · React · JWT' },
  { key: 'paystock', statusKey: 'completed', stack: 'Spring Boot · Eureka · API Gateway · JWT' },
] as const

const CORE_STACK_PILLS = [
  'Java 17',
  'Spring Boot',
  'React 19',
  'TypeScript',
  'PostgreSQL',
  'Flyway',
  'Docker',
  'Cypress E2E',
  'Groq / ML',
] as const

export function HomePage() {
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
    <div>
      {/* HERO — Couleurs bleu pétrole inspirées du template clair, structure split 2 colonnes */}
      <section className="bg-petrol-700 text-white transition-colors dark:bg-canvas-dark">
        <div className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 lg:px-8 lg:pt-16 lg:pb-20">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-petrol-50 dark:border-border-dark dark:bg-surface-dark dark:text-emerald-accent">
                <span className="h-2 w-2 rounded-full bg-emerald-accent" />
                <span>{t('hero.badge')}</span>
              </div>

              <p className="mt-4 font-mono text-xs tracking-wide text-petrol-200 dark:text-muted-dark">
                {t('hero.greeting')}
              </p>

              <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
                {t('hero.titleStart')}{' '}
                <span className="text-emerald-accent">{t('hero.titleHighlight')}</span>{' '}
                {t('hero.titleEnd')}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-petrol-100 dark:text-muted-dark">
                {t('hero.summary')}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-petrol-700 transition-colors hover:bg-petrol-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-accent dark:bg-petrol-600 dark:text-white dark:hover:bg-petrol-500"
                >
                  <span>{t('hero.ctaProjects')}</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-emerald-accent hover:bg-white/10 dark:border-border-dark dark:bg-surface-dark dark:hover:border-emerald-accent"
                >
                  <MailIcon className="h-4 w-4" />
                  <span>{t('hero.ctaContact')}</span>
                </a>
              </div>

              <p className="mt-7 text-xs font-medium text-petrol-200 dark:text-muted-dark">
                {t('hero.credibility')}
              </p>
            </div>

            {/* Carte d'architecture technique sobre (sans illustration 3D artificielle) */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-petrol-800/80 p-5 shadow-lg backdrop-blur-xs dark:border-border-dark dark:bg-surface-dark sm:p-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-3.5 dark:border-border-dark">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-accent" />
                    <span className="font-mono text-xs text-petrol-100 dark:text-muted-dark">
                      {t('hero.cardHeader')}
                    </span>
                  </div>
                  <span className="rounded-full bg-emerald-accent/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-accent">
                    {t('hero.cardStatus')}
                  </span>
                </div>

                <p className="mt-4 text-sm font-semibold text-white">{t('hero.cardRole')}</p>

                <div className="mt-4 space-y-2.5">
                  <p className="font-mono text-[11px] tracking-wider text-petrol-200 uppercase dark:text-muted-dark">
                    {t('hero.cardFocusLabel')}
                  </p>
                  <div className="grid gap-2">
                    <div className="flex items-center justify-between rounded-xl border border-white/10 bg-petrol-900/60 px-3.5 py-2.5 text-xs dark:border-border-dark dark:bg-subtle-dark">
                      <span className="font-medium text-white">U2gesco</span>
                      <span className="font-mono text-emerald-accent">Notch Pay · Groq AI</span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl border border-white/10 bg-petrol-900/60 px-3.5 py-2.5 text-xs dark:border-border-dark dark:bg-subtle-dark">
                      <span className="font-medium text-white">Open Hospital Web</span>
                      <span className="font-mono text-petrol-200 dark:text-muted-dark">
                        API · Cypress E2E
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl border border-white/10 bg-petrol-900/60 px-3.5 py-2.5 text-xs dark:border-border-dark dark:bg-subtle-dark">
                      <span className="font-medium text-white">Uni2Grow Family</span>
                      <span className="font-mono text-petrol-200 dark:text-muted-dark">
                        JasperReports · Docker
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-5">
                  <p className="font-mono text-[11px] tracking-wider text-petrol-200 uppercase dark:text-muted-dark">
                    {t('hero.cardStackLabel')}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {CORE_STACK_PILLS.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-white/8 px-2.5 py-1 font-mono text-[11px] text-petrol-50 dark:border-border-dark dark:bg-canvas-dark dark:text-ink-dark"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Barre des 4 indicateurs vérifiables (structure du template 2) */}
          <div className="mt-12 grid grid-cols-2 gap-4 rounded-2xl border border-white/15 bg-petrol-800/80 p-5 dark:border-border-dark dark:bg-surface-dark lg:grid-cols-4 lg:gap-6 lg:p-6">
            <div className="flex items-center gap-3.5">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-emerald-accent dark:bg-subtle-dark">
                <FolderCodeIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xl font-bold text-white sm:text-2xl">
                  {t('metrics.projectsValue')}
                </p>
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
                  {t('metrics.productionValue')}
                </p>
                <p className="text-xs text-petrol-100 dark:text-muted-dark">
                  {t('metrics.productionLabel')}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-emerald-accent dark:bg-subtle-dark">
                <LayersIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xl font-bold text-white sm:text-2xl">
                  {t('metrics.domainsValue')}
                </p>
                <p className="text-xs text-petrol-100 dark:text-muted-dark">
                  {t('metrics.domainsLabel')}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-emerald-accent dark:bg-subtle-dark">
                <GlobeIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xl font-bold text-white sm:text-2xl">
                  {t('metrics.languagesValue')}
                </p>
                <p className="text-xs text-petrol-100 dark:text-muted-dark">
                  {t('metrics.languagesLabel')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-20 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        {/* PROJETS SÉLECTIONNÉS (grille 3 colonnes du template 2 + liste complémentaire) */}
        <section id="projects" className="scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-petrol-600 uppercase dark:text-emerald-accent">
                {t('projects.eyebrow')}
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-ink-light dark:text-ink-dark sm:text-3xl">
                {t('projects.title')}
              </h2>
            </div>

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-border-light bg-surface-light px-4 py-2 text-xs font-semibold text-ink-light transition-colors hover:border-petrol-600 hover:text-petrol-600 dark:border-border-dark dark:bg-surface-dark dark:text-ink-dark dark:hover:border-emerald-accent dark:hover:text-emerald-accent"
            >
              <span>{t('projects.viewAll')}</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {FEATURED_PROJECTS.map((project) => (
              <article
                key={project.key}
                className="flex flex-col overflow-hidden rounded-2xl border border-border-light bg-surface-light transition-colors hover:border-petrol-400 dark:border-border-dark dark:bg-surface-dark dark:hover:border-emerald-accent/60"
              >
                <div className="border-b border-border-light bg-petrol-700 p-5 text-white dark:border-border-dark dark:bg-subtle-dark">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-medium text-petrol-100 dark:text-muted-dark">
                      {project.code}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-accent dark:bg-canvas-dark">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-accent" />
                      {t(`projects.status.${project.statusKey}`)}
                    </span>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-[11px] text-petrol-50 dark:bg-canvas-dark dark:text-ink-dark"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <span className="inline-flex w-fit rounded-full bg-subtle-light px-2.5 py-1 text-[11px] font-semibold text-petrol-700 dark:bg-subtle-dark dark:text-emerald-accent">
                    {t(`projects.items.${project.key}.category`)}
                  </span>

                  <h3 className="mt-3 text-lg font-bold text-ink-light dark:text-ink-dark">
                    {t(`projects.items.${project.key}.title`)}
                  </h3>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-light dark:text-muted-dark">
                    {t(`projects.items.${project.key}.summary`)}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-border-light pt-3.5 text-xs font-semibold text-petrol-600 dark:border-border-dark dark:text-emerald-accent">
                    <span>{t('projects.viewDetails')}</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Autres projets documentés */}
          <div className="mt-10">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-muted-light uppercase dark:text-muted-dark">
              {t('projects.otherTitle')}
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {OTHER_PROJECTS.map((project) => (
                <article
                  key={project.key}
                  className="rounded-xl border border-border-light bg-surface-light p-4 transition-colors hover:border-petrol-400 dark:border-border-dark dark:bg-surface-dark dark:hover:border-emerald-accent/50"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-sm font-bold text-ink-light dark:text-ink-dark">
                      {t(`projects.items.${project.key}.title`)}
                    </h4>
                    <span className="shrink-0 rounded-full bg-subtle-light px-2 py-0.5 text-[10px] font-semibold text-petrol-700 dark:bg-subtle-dark dark:text-emerald-accent">
                      {t(`projects.status.${project.statusKey}`)}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted-light dark:text-muted-dark">
                    {t(`projects.items.${project.key}.summary`)}
                  </p>
                  <p className="mt-3 font-mono text-[11px] text-petrol-600 dark:text-muted-dark">
                    {project.stack}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* DOMAINES D'EXPERTISE (3 cartes comme "What I Do" du template 2) */}
        <section id="skills" className="scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-petrol-600 uppercase dark:text-emerald-accent">
                {t('services.eyebrow')}
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-ink-light dark:text-ink-dark sm:text-3xl">
                {t('services.title')}
              </h2>
            </div>

            <a
              href="#experience"
              className="inline-flex items-center gap-1.5 rounded-full border border-border-light bg-surface-light px-4 py-2 text-xs font-semibold text-ink-light transition-colors hover:border-petrol-600 hover:text-petrol-600 dark:border-border-dark dark:bg-surface-dark dark:text-ink-dark dark:hover:border-emerald-accent dark:hover:text-emerald-accent"
            >
              <span>{t('services.viewAll')}</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-border-light bg-surface-light p-6 transition-colors dark:border-border-dark dark:bg-surface-dark">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-subtle-light text-petrol-600 dark:bg-subtle-dark dark:text-emerald-accent">
                <ServerIcon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-base font-bold text-ink-light dark:text-ink-dark">
                {t('services.items.backend.title')}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-light dark:text-muted-dark">
                {t('services.items.backend.description')}
              </p>
            </div>

            <div className="rounded-2xl border border-border-light bg-surface-light p-6 transition-colors dark:border-border-dark dark:bg-surface-dark">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-subtle-light text-petrol-600 dark:bg-subtle-dark dark:text-emerald-accent">
                <CodeIcon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-base font-bold text-ink-light dark:text-ink-dark">
                {t('services.items.frontend.title')}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-light dark:text-muted-dark">
                {t('services.items.frontend.description')}
              </p>
            </div>

            <div className="rounded-2xl border border-border-light bg-surface-light p-6 transition-colors dark:border-border-dark dark:bg-surface-dark">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-subtle-light text-petrol-600 dark:bg-subtle-dark dark:text-emerald-accent">
                <CpuIcon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-base font-bold text-ink-light dark:text-ink-dark">
                {t('services.items.ai.title')}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-light dark:text-muted-dark">
                {t('services.items.ai.description')}
              </p>
            </div>
          </div>
        </section>

        {/* APPROCHE D'INGÉNIERIE (5 étapes horizontales connectées comme "My Design Process") */}
        <section id="about" className="scroll-mt-24">
          <p className="font-mono text-xs font-semibold tracking-wider text-petrol-600 uppercase dark:text-emerald-accent">
            {t('process.eyebrow')}
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-ink-light dark:text-ink-dark sm:text-3xl">
            {t('process.title')}
          </h2>

          <div className="relative mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-6 right-12 left-12 hidden border-t border-dashed border-border-light dark:border-border-dark lg:block"
            />

            {[
              { key: 'analysis', icon: <SearchIcon className="h-5 w-5" /> },
              { key: 'architecture', icon: <LayersIcon className="h-5 w-5" /> },
              { key: 'development', icon: <CodeIcon className="h-5 w-5" /> },
              { key: 'quality', icon: <CheckCircleIcon className="h-5 w-5" /> },
              { key: 'deployment', icon: <RocketIcon className="h-5 w-5" /> },
            ].map((step) => (
              <div key={step.key} className="relative flex flex-col items-start lg:items-center lg:text-center">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-border-light bg-surface-light text-petrol-600 shadow-xs dark:border-border-dark dark:bg-surface-dark dark:text-emerald-accent">
                  {step.icon}
                </span>
                <h3 className="mt-4 text-sm font-bold text-ink-light dark:text-ink-dark">
                  {t(`process.steps.${step.key}.title`)}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-light dark:text-muted-dark">
                  {t(`process.steps.${step.key}.description`)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* EXPÉRIENCES & FORMATIONS (2 colonnes structurées comme la rangée 2 cartes du template 2) */}
        <section id="experience" className="scroll-mt-24">
          <p className="font-mono text-xs font-semibold tracking-wider text-petrol-600 uppercase dark:text-emerald-accent">
            {t('background.eyebrow')}
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-ink-light dark:text-ink-dark sm:text-3xl">
            {t('background.title')}
          </h2>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-border-light bg-surface-light p-6 dark:border-border-dark dark:bg-surface-dark">
              <div className="flex items-center gap-2.5 border-b border-border-light pb-4 dark:border-border-dark">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-subtle-light text-petrol-600 dark:bg-subtle-dark dark:text-emerald-accent">
                  <BriefcaseIcon className="h-4 w-4" />
                </span>
                <h3 className="text-base font-bold text-ink-light dark:text-ink-dark">
                  {t('background.experienceTitle')}
                </h3>
              </div>

              <div className="mt-5 space-y-5">
                {(['uni2growCdd', 'kueka', 'openHospital', 'uni2growIntern'] as const).map(
                  (key) => (
                    <div key={key} className="border-l-2 border-petrol-600/30 pl-4 dark:border-emerald-accent/40">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="text-sm font-bold text-ink-light dark:text-ink-dark">
                          {t(`background.experiences.${key}.role`)}
                        </h4>
                        <span className="font-mono text-[11px] text-petrol-600 dark:text-emerald-accent">
                          {t(`background.experiences.${key}.period`)}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs font-semibold text-muted-light dark:text-muted-dark">
                        {t(`background.experiences.${key}.org`)}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted-light dark:text-muted-dark">
                        {t(`background.experiences.${key}.detail`)}
                      </p>
                    </div>
                  ),
                )}
              </div>
            </div>

            <div className="rounded-2xl border border-border-light bg-surface-light p-6 dark:border-border-dark dark:bg-surface-dark">
              <div className="flex items-center gap-2.5 border-b border-border-light pb-4 dark:border-border-dark">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-subtle-light text-petrol-600 dark:bg-subtle-dark dark:text-emerald-accent">
                  <GraduationCapIcon className="h-4 w-4" />
                </span>
                <h3 className="text-base font-bold text-ink-light dark:text-ink-dark">
                  {t('background.educationTitle')}
                </h3>
              </div>

              <div className="mt-5 space-y-5">
                {(['master', 'licence', 'certs'] as const).map((key) => (
                  <div key={key} className="border-l-2 border-petrol-600/30 pl-4 dark:border-emerald-accent/40">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-sm font-bold text-ink-light dark:text-ink-dark">
                        {t(`background.educations.${key}.degree`)}
                      </h4>
                      <span className="font-mono text-[11px] text-petrol-600 dark:text-emerald-accent">
                        {t(`background.educations.${key}.period`)}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs font-semibold text-muted-light dark:text-muted-dark">
                      {t(`background.educations.${key}.school`)}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-light dark:text-muted-dark">
                      {t(`background.educations.${key}.detail`)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* BANNIÈRE CTA CONTACT (carte bleu pétrole profond comme les 2 templates) */}
        <section
          id="contact"
          className="scroll-mt-24 rounded-3xl border border-petrol-600 bg-petrol-700 px-6 py-10 text-white shadow-sm dark:border-border-dark dark:bg-surface-dark sm:px-10 sm:py-12"
        >
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {t('cta.title')}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-petrol-100 dark:text-muted-dark">
                {t('cta.subtitle')}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PUBLIC_EMAIL}`}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-petrol-700 transition-colors hover:bg-petrol-50 dark:bg-petrol-600 dark:text-white dark:hover:bg-petrol-500"
              >
                <MailIcon className="h-4 w-4" />
                <span>{t('cta.emailButton')}</span>
                <ArrowRightIcon className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={() => void handleCopyEmail()}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition-colors hover:border-emerald-accent dark:border-border-dark dark:bg-subtle-dark"
              >
                {copied ? (
                  <>
                    <CheckIcon className="h-4 w-4 text-emerald-accent" />
                    <span>{t('cta.copied')}</span>
                  </>
                ) : (
                  <>
                    <CopyIcon className="h-4 w-4" />
                    <span>{t('cta.copyButton')}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
