import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { Language, Project, ProjectCategory } from '../../types/portfolio'
import {
  PROJECT_CATEGORIES,
  matchesProjectFilters,
  parseTechStack,
  pickLocalized,
} from '../../utils/portfolio'
import {
  ArrowRightIcon,
  CloseIcon,
  ExternalLinkIcon,
  GithubIcon,
  SearchIcon,
} from '../Icons'

interface ProjectsSectionProps {
  projects: readonly Project[]
  lang: Language
}

export function ProjectsSection({ projects, lang }: ProjectsSectionProps) {
  const { t } = useTranslation()
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | 'ALL'>('ALL')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeProject, setActiveProject] = useState<Project | null>(null)

  useEffect(() => {
    if (!activeProject) {
      return
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProject(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeProject])

  const filteredProjects = useMemo(
    () =>
      projects.filter((project) =>
        matchesProjectFilters(project, selectedCategory, searchQuery, lang),
      ),
    [projects, selectedCategory, searchQuery, lang],
  )

  const featuredProjects = useMemo(
    () => filteredProjects.filter((project) => project.featured),
    [filteredProjects],
  )
  const otherProjects = useMemo(
    () => filteredProjects.filter((project) => !project.featured),
    [filteredProjects],
  )

  const getProjectTags = (project: Project): string[] => {
    if (project.skills.length > 0) {
      return project.skills.map((skill) => skill.name)
    }
    return parseTechStack(project.techStack)
  }

  return (
    <section id="projects" className="scroll-mt-24">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs font-semibold tracking-wider text-petrol-600 uppercase dark:text-emerald-accent">
            {t('projects.eyebrow')}
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-ink-light dark:text-ink-dark sm:text-3xl">
            {t('projects.title')}
          </h2>
        </div>

        {projects.length > 0 && (
          <div className="relative w-full sm:max-w-xs">
            <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-light dark:text-muted-dark" />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              aria-label={t('projects.searchLabel')}
              placeholder={t('projects.searchPlaceholder')}
              className="w-full rounded-full border border-border-light bg-surface-light py-2 pr-4 pl-10 text-sm text-ink-light placeholder:text-muted-light/80 focus:border-petrol-600 focus:outline-none dark:border-border-dark dark:bg-surface-dark dark:text-ink-dark dark:placeholder:text-muted-dark/80 dark:focus:border-emerald-accent"
            />
          </div>
        )}
      </div>

      {projects.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('ALL')}
            aria-pressed={selectedCategory === 'ALL'}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              selectedCategory === 'ALL'
                ? 'bg-petrol-600 text-white dark:bg-emerald-accent dark:text-petrol-900'
                : 'border border-border-light bg-surface-light text-muted-light hover:border-petrol-600 hover:text-petrol-600 dark:border-border-dark dark:bg-surface-dark dark:text-muted-dark dark:hover:border-emerald-accent dark:hover:text-emerald-accent'
            }`}
          >
            {t('projects.allCategories')}
          </button>

          {PROJECT_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              aria-pressed={selectedCategory === category}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                selectedCategory === category
                  ? 'bg-petrol-600 text-white dark:bg-emerald-accent dark:text-petrol-900'
                  : 'border border-border-light bg-surface-light text-muted-light hover:border-petrol-600 hover:text-petrol-600 dark:border-border-dark dark:bg-surface-dark dark:text-muted-dark dark:hover:border-emerald-accent dark:hover:text-emerald-accent'
              }`}
            >
              {t(`projects.categories.${category}`)}
            </button>
          ))}
        </div>
      )}

      {projects.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-border-light bg-surface-light p-8 text-center text-sm text-muted-light dark:border-border-dark dark:bg-surface-dark dark:text-muted-dark">
          {t('projects.empty')}
        </div>
      ) : filteredProjects.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-border-light bg-surface-light p-8 text-center dark:border-border-dark dark:bg-surface-dark">
          <p className="text-sm text-muted-light dark:text-muted-dark">{t('projects.noMatch')}</p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('ALL')
              setSearchQuery('')
            }}
            className="mt-4 inline-flex items-center rounded-full border border-border-light bg-canvas-light px-4 py-2 text-xs font-semibold text-ink-light transition-colors hover:border-petrol-600 hover:text-petrol-600 dark:border-border-dark dark:bg-subtle-dark dark:text-ink-dark dark:hover:border-emerald-accent dark:hover:text-emerald-accent"
          >
            {t('projects.resetFilters')}
          </button>
        </div>
      ) : (
        <div className="mt-8 space-y-10">
          {featuredProjects.length > 0 && (
            <div>
              <h3 className="font-mono text-xs font-semibold tracking-wider text-muted-light uppercase dark:text-muted-dark">
                {t('projects.featuredTitle')}
              </h3>
              <div className="mt-4 grid gap-6 md:grid-cols-3">
                {featuredProjects.map((project) => {
                  const tags = getProjectTags(project)
                  return (
                    <article
                      key={project.id}
                      className="flex flex-col overflow-hidden rounded-2xl border border-border-light bg-surface-light transition-colors hover:border-petrol-400 dark:border-border-dark dark:bg-surface-dark dark:hover:border-emerald-accent/60"
                    >
                      <div className="border-b border-border-light bg-petrol-700 p-5 text-white dark:border-border-dark dark:bg-subtle-dark">
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate font-mono text-[11px] font-medium text-petrol-100 uppercase dark:text-muted-dark">
                            {project.slug}
                          </span>
                          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/12 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-accent dark:bg-canvas-dark">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-accent" />
                            {t(`projects.status.${project.status}`, {
                              defaultValue: project.status,
                            })}
                          </span>
                        </div>
                        {tags.length > 0 && (
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {tags.slice(0, 5).map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-[11px] text-petrol-50 dark:bg-canvas-dark dark:text-ink-dark"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col p-5">
                        <span className="inline-flex w-fit rounded-full bg-subtle-light px-2.5 py-1 text-[11px] font-semibold text-petrol-700 dark:bg-subtle-dark dark:text-emerald-accent">
                          {t(`projects.categories.${project.category}`, {
                            defaultValue: project.category,
                          })}
                        </span>

                        <h4 className="mt-3 text-lg font-bold text-ink-light dark:text-ink-dark">
                          {pickLocalized(project.titleFr, project.titleEn, lang)}
                        </h4>

                        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-light dark:text-muted-dark">
                          {pickLocalized(project.summaryFr, project.summaryEn, lang)}
                        </p>

                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          className="mt-5 flex w-full items-center justify-between border-t border-border-light pt-3.5 text-left text-xs font-semibold text-petrol-600 transition-colors hover:text-petrol-700 dark:border-border-dark dark:text-emerald-accent dark:hover:text-emerald-accent-hover"
                        >
                          <span>{t('projects.viewDetails')}</span>
                          <ArrowRightIcon className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </article>
                  )
                })}
              </div>
            </div>
          )}

          {otherProjects.length > 0 && (
            <div>
              {featuredProjects.length > 0 && (
                <h3 className="font-mono text-xs font-semibold tracking-wider text-muted-light uppercase dark:text-muted-dark">
                  {t('projects.otherTitle')}
                </h3>
              )}
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {otherProjects.map((project) => {
                  const tags = getProjectTags(project)
                  return (
                    <article
                      key={project.id}
                      className="flex flex-col rounded-xl border border-border-light bg-surface-light p-4 transition-colors hover:border-petrol-400 dark:border-border-dark dark:bg-surface-dark dark:hover:border-emerald-accent/50"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-sm font-bold text-ink-light dark:text-ink-dark">
                          {pickLocalized(project.titleFr, project.titleEn, lang)}
                        </h4>
                        <span className="shrink-0 rounded-full bg-subtle-light px-2 py-0.5 text-[10px] font-semibold text-petrol-700 dark:bg-subtle-dark dark:text-emerald-accent">
                          {t(`projects.status.${project.status}`, {
                            defaultValue: project.status,
                          })}
                        </span>
                      </div>
                      <p className="mt-2 flex-1 text-xs leading-relaxed text-muted-light dark:text-muted-dark">
                        {pickLocalized(project.summaryFr, project.summaryEn, lang)}
                      </p>
                      {tags.length > 0 && (
                        <p className="mt-3 font-mono text-[11px] text-petrol-600 dark:text-muted-dark">
                          {tags.slice(0, 5).join(' · ')}
                        </p>
                      )}
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-petrol-600 transition-colors hover:text-petrol-700 dark:text-emerald-accent"
                      >
                        <span>{t('projects.viewDetails')}</span>
                        <ArrowRightIcon className="h-3 w-3" />
                      </button>
                    </article>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="max-h-[90svh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border-light bg-canvas-light p-6 shadow-xl dark:border-border-dark dark:bg-surface-dark sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-subtle-light px-2.5 py-0.5 text-xs font-semibold text-petrol-700 dark:bg-subtle-dark dark:text-emerald-accent">
                    {t(`projects.categories.${activeProject.category}`, {
                      defaultValue: activeProject.category,
                    })}
                  </span>
                  <span className="rounded-full bg-petrol-600/10 px-2.5 py-0.5 text-xs font-semibold text-petrol-700 dark:bg-canvas-dark dark:text-petrol-200">
                    {t(`projects.status.${activeProject.status}`, {
                      defaultValue: activeProject.status,
                    })}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-3 text-2xl font-bold text-ink-light dark:text-ink-dark"
                >
                  {pickLocalized(activeProject.titleFr, activeProject.titleEn, lang)}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label={t('common.close')}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border-light text-muted-light transition-colors hover:border-petrol-600 hover:text-ink-light dark:border-border-dark dark:text-muted-dark dark:hover:border-emerald-accent dark:hover:text-white"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            {pickLocalized(activeProject.roleFr, activeProject.roleEn, lang) && (
              <p className="mt-4 text-xs font-semibold text-petrol-600 dark:text-emerald-accent">
                {t('projects.roleLabel')} :{' '}
                <span className="font-normal text-ink-light dark:text-ink-dark">
                  {pickLocalized(activeProject.roleFr, activeProject.roleEn, lang)}
                </span>
              </p>
            )}

            <p className="mt-4 text-sm leading-relaxed text-muted-light dark:text-muted-dark">
              {pickLocalized(activeProject.descriptionFr, activeProject.descriptionEn, lang) ||
                pickLocalized(activeProject.summaryFr, activeProject.summaryEn, lang)}
            </p>

            {getProjectTags(activeProject).length > 0 && (
              <div className="mt-6">
                <p className="font-mono text-xs font-semibold tracking-wider text-muted-light uppercase dark:text-muted-dark">
                  {t('projects.stackLabel')}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {getProjectTags(activeProject).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-border-light bg-surface-light px-2.5 py-1 font-mono text-xs text-ink-light dark:border-border-dark dark:bg-canvas-dark dark:text-ink-dark"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {(activeProject.githubUrl || activeProject.liveUrl) && (
              <div className="mt-6 flex flex-wrap gap-3 border-t border-border-light pt-5 dark:border-border-dark">
                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border-light bg-surface-light px-4 py-2 text-xs font-semibold text-ink-light transition-colors hover:border-petrol-600 hover:text-petrol-600 dark:border-border-dark dark:bg-subtle-dark dark:text-ink-dark dark:hover:border-emerald-accent dark:hover:text-emerald-accent"
                  >
                    <GithubIcon className="h-4 w-4" />
                    <span>{t('projects.sourceCode')}</span>
                  </a>
                )}
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-petrol-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-petrol-700"
                  >
                    <ExternalLinkIcon className="h-4 w-4" />
                    <span>{t('projects.liveDemo')}</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
