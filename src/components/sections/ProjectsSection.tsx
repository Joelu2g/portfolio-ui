import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import type { Language, Project, ProjectCategory } from '../../types/portfolio'
import {
  PROJECT_CATEGORIES,
  matchesProjectFilters,
  parseTechStack,
  pickLocalized,
} from '../../utils/portfolio'
import { ArrowRightIcon, LockIcon, SearchIcon } from '../Icons'
import { ProjectStatusBadge } from '../ProjectStatusBadge'

interface ProjectsSectionProps {
  projects: readonly Project[]
  lang: Language
}

function getProjectTags(project: Project): string[] {
  if (project.skills.length > 0) {
    return project.skills.map((skill) => skill.name)
  }
  return parseTechStack(project.techStack)
}

function formatCardIndex(index: number): string {
  return String(index + 1).padStart(2, '0')
}

export function ProjectsSection({ projects, lang }: ProjectsSectionProps) {
  const { t } = useTranslation()
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | 'ALL'>('ALL')
  const [searchQuery, setSearchQuery] = useState('')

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
        <div role="tablist" aria-label={t('projects.title')} className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'ALL'}
            onClick={() => setSelectedCategory('ALL')}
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
              role="tab"
              aria-selected={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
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
              <div className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {featuredProjects.map((project, index) => {
                  const tags = getProjectTags(project)
                  const title = pickLocalized(project.titleFr, project.titleEn, lang)
                  const summary = pickLocalized(project.summaryFr, project.summaryEn, lang)
                  const role = pickLocalized(project.roleFr, project.roleEn, lang)

                  return (
                    <article
                      key={project.id}
                      style={{ animationDelay: `${index * 90}ms` }}
                      className="card-float-featured animate-reveal group relative flex flex-col overflow-hidden rounded-2xl border border-emerald-accent/35 bg-gradient-to-br from-petrol-700 via-petrol-800 to-petrol-900 text-white hover:border-emerald-accent dark:border-emerald-accent/30 dark:from-petrol-800 dark:via-surface-dark dark:to-canvas-dark dark:hover:border-emerald-accent"
                    >
                      <div
                        aria-hidden="true"
                        className="h-1 w-full bg-gradient-to-r from-emerald-accent via-teal-300 to-petrol-400"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-emerald-accent/20 blur-3xl transition-opacity duration-500 group-hover:opacity-100 opacity-50"
                      />

                      <div className="relative overflow-hidden border-b border-white/15 bg-petrol-800/80 p-5 dark:border-emerald-accent/15 dark:bg-petrol-900/70">
                        {project.imageUrl && (
                          <>
                            <img
                              src={project.imageUrl}
                              alt=""
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-40"
                            />
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-petrol-900 via-petrol-900/70 to-petrol-700/45 dark:from-surface-dark dark:via-petrol-900/75 dark:to-petrol-800/50"
                            />
                          </>
                        )}

                        <div className="relative flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-semibold tracking-wider text-emerald-accent">
                            {formatCardIndex(index)}
                          </span>
                          <ProjectStatusBadge status={project.status} tone="dark-surface" />
                        </div>

                        <p className="relative mt-3 font-mono text-[11px] tracking-wide text-petrol-200 uppercase dark:text-muted-dark">
                          {t(`projects.categories.${project.category}`, {
                            defaultValue: project.category,
                          })}
                        </p>

                        <h4 className="relative mt-1.5 text-lg font-bold tracking-tight text-white">
                          <Link
                            to={`/projets/${project.slug}`}
                            className="transition-colors hover:text-emerald-accent"
                          >
                            {title}
                          </Link>
                        </h4>
                      </div>

                      <div className="flex flex-1 flex-col p-5">
                        {role && (
                          <p className="text-xs font-medium text-emerald-accent/95">{role}</p>
                        )}

                        <p className="mt-2 flex-1 text-sm leading-relaxed text-petrol-100/90 dark:text-muted-dark">
                          {summary}
                        </p>

                        {tags.length > 0 && (
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {tags.slice(0, 6).map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md border border-white/10 bg-white/8 px-2 py-0.5 font-mono text-[11px] text-petrol-50 dark:border-border-dark dark:bg-canvas-dark dark:text-ink-dark"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}

                        <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3.5 dark:border-border-dark">
                          {!project.githubUrl ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-petrol-200 dark:text-muted-dark">
                              <LockIcon className="h-3 w-3" />
                              <span>{t('projects.privateRepo')}</span>
                            </span>
                          ) : (
                            <span className="font-mono text-[11px] text-petrol-200 dark:text-muted-dark">
                              /{project.slug}
                            </span>
                          )}

                          <Link
                            to={`/projets/${project.slug}`}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-accent transition-colors hover:text-white"
                          >
                            <span>{t('projects.viewDetails')}</span>
                            <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                          </Link>
                        </div>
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
              <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {otherProjects.map((project, index) => {
                  const tags = getProjectTags(project)
                  const title = pickLocalized(project.titleFr, project.titleEn, lang)
                  const summary = pickLocalized(project.summaryFr, project.summaryEn, lang)

                  return (
                    <article
                      key={project.id}
                      style={{ animationDelay: `${index * 75}ms` }}
                      className="card-float animate-reveal group relative flex flex-col overflow-hidden rounded-2xl border border-petrol-300/65 bg-gradient-to-br from-white via-petrol-50/85 to-emerald-accent-soft/35 p-5 hover:border-petrol-600 dark:border-petrol-600/50 dark:from-surface-dark dark:via-petrol-900/65 dark:to-subtle-dark dark:hover:border-emerald-accent"
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-petrol-600 via-emerald-accent to-petrol-400 opacity-75 transition-opacity group-hover:opacity-100"
                      />
                      <div className="flex items-start justify-between gap-2">
                        <span className="rounded-full bg-petrol-600/12 px-2.5 py-0.5 text-[10px] font-semibold text-petrol-700 dark:bg-emerald-accent/15 dark:text-emerald-accent">
                          {t(`projects.categories.${project.category}`, {
                            defaultValue: project.category,
                          })}
                        </span>
                        <ProjectStatusBadge status={project.status} />
                      </div>

                      <h4 className="mt-3 text-base font-bold text-ink-light dark:text-ink-dark">
                        <Link
                          to={`/projets/${project.slug}`}
                          className="transition-colors hover:text-petrol-600 dark:hover:text-emerald-accent"
                        >
                          {title}
                        </Link>
                      </h4>

                      <p className="mt-2 flex-1 text-xs leading-relaxed text-muted-light dark:text-muted-dark">
                        {summary}
                      </p>

                      {tags.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {tags.slice(0, 5).map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-petrol-200/80 bg-white/85 px-2 py-0.5 font-mono text-[11px] text-petrol-800 transition-colors group-hover:border-petrol-400 dark:border-petrol-700/60 dark:bg-canvas-dark/90 dark:text-petrol-100 dark:group-hover:border-emerald-accent/50"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}

                      <Link
                        to={`/projets/${project.slug}`}
                        className="mt-4 inline-flex items-center gap-1.5 border-t border-petrol-200/70 pt-3 text-xs font-semibold text-petrol-700 transition-colors hover:text-petrol-600 dark:border-border-dark dark:text-emerald-accent dark:hover:text-emerald-accent-hover"
                      >
                        <span>{t('projects.viewDetails')}</span>
                        <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </Link>
                    </article>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  )
}
