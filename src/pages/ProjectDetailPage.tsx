import { useCallback, useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeftIcon,
  CheckIcon,
  CopyIcon,
  DiagramIcon,
  ExternalLinkIcon,
  GithubIcon,
  LockIcon,
  RefreshIcon,
} from '../components/Icons'
import { ProjectStatusBadge } from '../components/ProjectStatusBadge'
import { useCopyToClipboard } from '../hooks/useCopyToClipboard'
import { fetchPublicProjectBySlug } from '../services/portfolioService'
import type { Project } from '../types/portfolio'
import { normalizeLanguage, parseTechStack, pickLocalized } from '../utils/portfolio'

type LoadState = 'loading' | 'loaded' | 'not_found' | 'error'

interface ContentBlock {
  type: 'heading' | 'list' | 'paragraph'
  content: string[]
}

function parseStructuredContent(text: string): ContentBlock[] {
  const blocks: ContentBlock[] = []
  const lines = text.split(/\r?\n/)
  let currentParagraph: string[] = []
  let currentList: string[] = []

  const flushParagraph = () => {
    if (currentParagraph.length > 0) {
      blocks.push({ type: 'paragraph', content: [currentParagraph.join(' ')] })
      currentParagraph = []
    }
  }

  const flushList = () => {
    if (currentList.length > 0) {
      blocks.push({ type: 'list', content: [...currentList] })
      currentList = []
    }
  }

  for (const rawLine of lines) {
    const line = rawLine.trim()
    if (!line) {
      flushParagraph()
      flushList()
      continue
    }
    if (line.startsWith('## ')) {
      flushParagraph()
      flushList()
      blocks.push({ type: 'heading', content: [line.slice(3).trim()] })
      continue
    }
    if (line.startsWith('- ') || line.startsWith('* ')) {
      flushParagraph()
      currentList.push(line.slice(2).trim())
      continue
    }
    flushList()
    currentParagraph.push(line)
  }

  flushParagraph()
  flushList()
  return blocks
}

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const { t, i18n } = useTranslation()
  const { copied, copy } = useCopyToClipboard()
  const lang = normalizeLanguage(i18n.resolvedLanguage)

  const [project, setProject] = useState<Project | null>(null)
  const [state, setState] = useState<LoadState>('loading')

  const loadProject = useCallback(async () => {
    if (!slug) {
      setProject(null)
      setState('not_found')
      return
    }
    setState('loading')
    try {
      const result = await fetchPublicProjectBySlug(slug)
      if (!result) {
        setProject(null)
        setState('not_found')
      } else {
        setProject(result)
        setState('loaded')
      }
    } catch {
      setProject(null)
      setState('error')
    }
  }, [slug])

  useEffect(() => {
    void loadProject()
  }, [loadProject])

  const title = project ? pickLocalized(project.titleFr, project.titleEn, lang) : ''
  const summary = project ? pickLocalized(project.summaryFr, project.summaryEn, lang) : ''
  const description = project
    ? pickLocalized(project.descriptionFr, project.descriptionEn, lang)
    : ''
  const role = project ? pickLocalized(project.roleFr, project.roleEn, lang) : ''

  useEffect(() => {
    if (typeof document !== 'undefined' && title) {
      document.title = `${title} — ${t('projects.eyebrow')}`
    }
  }, [title, t])

  const contentBlocks = useMemo(
    () => parseStructuredContent(description || summary),
    [description, summary],
  )

  const stackTags = useMemo(() => {
    if (!project) {
      return []
    }
    const skillNames = project.skills.map((skill) => skill.name)
    const fallbackTags = parseTechStack(project.techStack)
    const merged = new Set<string>([...skillNames, ...fallbackTags])
    return Array.from(merged)
  }, [project])

  const diagramValue = project?.architectureDiagram?.trim() || ''
  const isDiagramImageUrl = /^https?:\/\/\S+$/i.test(diagramValue)

  if (state === 'loading') {
    return (
      <div className="mx-auto flex max-w-4xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6 lg:px-8">
        <div
          aria-hidden="true"
          className="h-8 w-8 animate-spin rounded-full border-2 border-petrol-600 border-t-transparent dark:border-emerald-accent dark:border-t-transparent"
        />
        <p className="mt-4 text-sm text-muted-light dark:text-muted-dark">
          {t('projects.detail.loading')}
        </p>
      </div>
    )
  }

  if (state === 'not_found' || !project) {
    return (
      <div className="mx-auto flex max-w-3xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6 lg:px-8">
        <p className="font-mono text-sm font-semibold text-petrol-600 dark:text-emerald-accent">
          {t('notFound.code')}
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink-light dark:text-ink-dark">
          {state === 'error'
            ? t('projects.detail.errorTitle')
            : t('projects.detail.notFoundTitle')}
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-light dark:text-muted-dark">
          {state === 'error'
            ? t('projects.detail.errorDescription')
            : t('projects.detail.notFoundDescription')}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          {state === 'error' && (
            <button
              type="button"
              onClick={() => void loadProject()}
              className="inline-flex items-center gap-2 rounded-full border border-border-light bg-surface-light px-5 py-2.5 text-sm font-semibold text-ink-light transition-colors hover:border-petrol-600 hover:text-petrol-600 dark:border-border-dark dark:bg-surface-dark dark:text-ink-dark dark:hover:border-emerald-accent dark:hover:text-emerald-accent"
            >
              <RefreshIcon className="h-4 w-4" />
              <span>{t('common.retry')}</span>
            </button>
          )}
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 rounded-full bg-petrol-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-petrol-700"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            <span>{t('projects.detail.backToProjects')}</span>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <article>
      <header className="relative overflow-hidden bg-petrol-700 text-white dark:bg-surface-dark">
        {project.imageUrl && (
          <>
            <img
              src={project.imageUrl}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-petrol-900 via-petrol-800/90 to-petrol-700/75 dark:from-canvas-dark dark:via-surface-dark/92 dark:to-surface-dark/80"
            />
          </>
        )}

        <div className="relative mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 text-xs font-semibold text-petrol-100 transition-colors hover:text-emerald-accent dark:text-muted-dark dark:hover:text-emerald-accent"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            <span>{t('projects.detail.backToProjects')}</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-white/15 bg-white/10 px-3 py-0.5 text-xs font-semibold text-petrol-50">
              {t(`projects.categories.${project.category}`, {
                defaultValue: project.category,
              })}
            </span>
            <ProjectStatusBadge status={project.status} tone="dark-surface" />
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {title}
          </h1>

          <p className="mt-4 max-w-3xl break-words text-base leading-relaxed text-petrol-100 dark:text-muted-dark sm:text-lg">
            {summary}
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {project.imageUrl && (
          <div className="mb-10 overflow-hidden rounded-2xl border border-border-light bg-surface-light dark:border-border-dark dark:bg-surface-dark">
            <img
              src={project.imageUrl}
              alt={title}
              className="max-h-[420px] w-full object-cover"
            />
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="min-w-0 space-y-8 lg:col-span-8">
            <section className="card-float animate-reveal rounded-2xl border border-petrol-300/65 bg-gradient-to-br from-white via-petrol-50/80 to-emerald-accent-soft/20 p-6 hover:border-petrol-600 dark:border-petrol-600/50 dark:from-surface-dark dark:via-petrol-900/60 dark:to-subtle-dark dark:hover:border-emerald-accent sm:p-8">
              <h2 className="font-mono text-xs font-semibold tracking-wider text-petrol-600 uppercase dark:text-emerald-accent">
                {t('projects.detail.contextTitle')}
              </h2>

              <div className="mt-5 space-y-4 break-words text-sm leading-relaxed text-muted-light dark:text-muted-dark sm:text-base">
                {contentBlocks.map((block, idx) => {
                  if (block.type === 'heading') {
                    return (
                      <h3
                        key={idx}
                        className="pt-2 text-base font-bold text-ink-light dark:text-ink-dark sm:text-lg"
                      >
                        {block.content[0]}
                      </h3>
                    )
                  }
                  if (block.type === 'list') {
                    return (
                      <ul key={idx} className="list-disc space-y-1.5 pl-5">
                        {block.content.map((item, itemIdx) => (
                          <li key={itemIdx}>{item}</li>
                        ))}
                      </ul>
                    )
                  }
                  return <p key={idx}>{block.content[0]}</p>
                })}
              </div>
            </section>

            <section
              aria-label={t('projects.detail.architectureTitle')}
              style={{ animationDelay: '100ms' }}
              className="card-float animate-reveal rounded-2xl border border-petrol-300/65 bg-gradient-to-br from-white via-petrol-50/80 to-emerald-accent-soft/20 p-6 hover:border-petrol-600 dark:border-petrol-600/50 dark:from-surface-dark dark:via-petrol-900/60 dark:to-subtle-dark dark:hover:border-emerald-accent sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-light pb-4 dark:border-border-dark">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-subtle-light text-petrol-600 dark:bg-subtle-dark dark:text-emerald-accent">
                    <DiagramIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <h2 className="text-sm font-bold text-ink-light dark:text-ink-dark">
                      {t('projects.detail.architectureTitle')}
                    </h2>
                    <p className="text-xs text-muted-light dark:text-muted-dark">
                      {t('projects.detail.architectureSubtitle')}
                    </p>
                  </div>
                </div>

                {diagramValue && !isDiagramImageUrl && (
                  <button
                    type="button"
                    onClick={() => void copy(diagramValue)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border-light bg-canvas-light px-3 py-1.5 text-xs font-semibold text-ink-light transition-colors hover:border-petrol-600 hover:text-petrol-600 dark:border-border-dark dark:bg-canvas-dark dark:text-ink-dark dark:hover:border-emerald-accent dark:hover:text-emerald-accent"
                  >
                    {copied ? (
                      <>
                        <CheckIcon className="h-3.5 w-3.5 text-emerald-accent" />
                        <span>{t('projects.detail.diagramCopied')}</span>
                      </>
                    ) : (
                      <>
                        <CopyIcon className="h-3.5 w-3.5" />
                        <span>{t('projects.detail.copyDiagram')}</span>
                      </>
                    )}
                  </button>
                )}
              </div>

              {diagramValue ? (
                isDiagramImageUrl ? (
                  <div className="mt-5 overflow-hidden rounded-xl border border-border-light bg-canvas-light p-4 dark:border-border-dark dark:bg-canvas-dark">
                    <img
                      src={diagramValue}
                      alt={t('projects.detail.architectureTitle')}
                      className="mx-auto max-h-[420px] w-auto object-contain"
                    />
                  </div>
                ) : (
                  <pre className="mt-5 overflow-x-auto rounded-xl border border-border-light bg-petrol-900 p-4 font-mono text-xs leading-relaxed text-petrol-50 dark:border-border-dark dark:bg-canvas-dark">
                    <code>{diagramValue}</code>
                  </pre>
                )
              ) : (
                <p className="mt-5 rounded-xl border border-dashed border-border-light bg-canvas-light px-4 py-6 text-center text-xs text-muted-light dark:border-border-dark dark:bg-canvas-dark dark:text-muted-dark">
                  {t('projects.detail.architectureEmpty')}
                </p>
              )}
            </section>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            {role && (
              <div
                style={{ animationDelay: '80ms' }}
                className="card-float animate-reveal rounded-2xl border border-petrol-300/65 bg-gradient-to-br from-white via-petrol-50/85 to-emerald-accent-soft/25 p-6 hover:border-petrol-600 dark:border-petrol-600/50 dark:from-surface-dark dark:via-petrol-900/65 dark:to-subtle-dark dark:hover:border-emerald-accent"
              >
                <h2 className="font-mono text-xs font-semibold tracking-wider text-petrol-600 uppercase dark:text-emerald-accent">
                  {t('projects.detail.roleTitle')}
                </h2>
                <p className="mt-3 text-sm font-medium leading-relaxed text-ink-light dark:text-ink-dark">
                  {role}
                </p>
              </div>
            )}

            {stackTags.length > 0 && (
              <div
                style={{ animationDelay: '140ms' }}
                className="card-float animate-reveal rounded-2xl border border-petrol-300/65 bg-gradient-to-br from-white via-petrol-50/85 to-emerald-accent-soft/25 p-6 hover:border-petrol-600 dark:border-petrol-600/50 dark:from-surface-dark dark:via-petrol-900/65 dark:to-subtle-dark dark:hover:border-emerald-accent"
              >
                <h2 className="font-mono text-xs font-semibold tracking-wider text-petrol-600 uppercase dark:text-emerald-accent">
                  {t('projects.detail.stackTitle')}
                </h2>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {stackTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-petrol-200/80 bg-white/90 px-2.5 py-1 font-mono text-xs text-petrol-900 transition-transform duration-200 hover:-translate-y-0.5 hover:border-emerald-accent dark:border-petrol-700/60 dark:bg-canvas-dark dark:text-ink-dark dark:hover:border-emerald-accent"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div
              style={{ animationDelay: '200ms' }}
              className="card-float animate-reveal rounded-2xl border border-petrol-300/65 bg-gradient-to-br from-white via-petrol-50/85 to-emerald-accent-soft/25 p-6 hover:border-petrol-600 dark:border-petrol-600/50 dark:from-surface-dark dark:via-petrol-900/65 dark:to-subtle-dark dark:hover:border-emerald-accent"
            >
              <h2 className="font-mono text-xs font-semibold tracking-wider text-petrol-600 uppercase dark:text-emerald-accent">
                {t('projects.detail.linksTitle')}
              </h2>
              <div className="mt-4 flex flex-col gap-2.5">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-border-light bg-canvas-light px-4 py-2.5 text-xs font-semibold text-ink-light transition-colors hover:border-petrol-600 hover:text-petrol-600 dark:border-border-dark dark:bg-subtle-dark dark:text-ink-dark dark:hover:border-emerald-accent dark:hover:text-emerald-accent"
                  >
                    <GithubIcon className="h-4 w-4" />
                    <span>{t('projects.sourceCode')}</span>
                  </a>
                ) : (
                  <div className="inline-flex items-center justify-center gap-2 rounded-full border border-border-light bg-subtle-light px-4 py-2.5 text-xs font-semibold text-muted-light dark:border-border-dark dark:bg-subtle-dark dark:text-muted-dark">
                    <LockIcon className="h-4 w-4" />
                    <span>{t('projects.privateRepo')}</span>
                  </div>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-petrol-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-petrol-700"
                  >
                    <ExternalLinkIcon className="h-4 w-4" />
                    <span>{t('projects.liveDemo')}</span>
                  </a>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </article>
  )
}
