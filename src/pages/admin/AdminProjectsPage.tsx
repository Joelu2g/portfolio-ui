import { useCallback, useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import {
  ArrowDownIcon,
  ArrowUpIcon,
  EditIcon,
  ExternalLinkIcon,
  PlusIcon,
  SearchIcon,
  StarIcon,
  TrashIcon,
} from '../../components/Icons'
import { ProjectStatusBadge } from '../../components/ProjectStatusBadge'
import { ProjectFormModal } from '../../components/admin/ProjectFormModal'
import {
  createAdminProject,
  deleteAdminProject,
  fetchAdminProjects,
  fetchAdminSkills,
  reorderAdminProjects,
  setAdminProjectFeatured,
  setAdminProjectPublished,
  updateAdminProject,
} from '../../services/adminProjectService'
import type { Project, ProjectRequest, Skill } from '../../types/portfolio'
import { normalizeLanguage, pickLocalized } from '../../utils/portfolio'

type VisibilityFilter = 'ALL' | 'PUBLISHED' | 'DRAFT'

export function AdminProjectsPage() {
  const { t, i18n } = useTranslation()
  const lang = normalizeLanguage(i18n.resolvedLanguage)

  const [projects, setProjects] = useState<Project[]>([])
  const [skills, setSkills] = useState<Skill[]>([])
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [visibilityFilter, setVisibilityFilter] = useState<VisibilityFilter>('ALL')
  const [searchQuery, setSearchQuery] = useState('')
  const [busyId, setBusyId] = useState<number | null>(null)

  const [formOpen, setFormOpen] = useState(false)
  const [editingProject, setEditingProject] = useState<Project | null>(null)
  const [deletingProject, setDeletingProject] = useState<Project | null>(null)
  const [deleting, setDeleting] = useState(false)

  const loadData = useCallback(async () => {
    setLoading(true)
    setErrorMessage(null)
    try {
      const [projectsData, skillsData] = await Promise.all([
        fetchAdminProjects(),
        fetchAdminSkills(),
      ])
      setProjects(projectsData)
      setSkills(skillsData)
    } catch {
      setErrorMessage(t('admin.projects.loadError'))
    } finally {
      setLoading(false)
    }
  }, [t])

  useEffect(() => {
    void loadData()
  }, [loadData])

  const publishedCount = useMemo(
    () => projects.filter((project) => project.published).length,
    [projects],
  )
  const draftCount = projects.length - publishedCount

  const filteredProjects = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase()
    return projects.filter((project) => {
      if (visibilityFilter === 'PUBLISHED' && !project.published) {
        return false
      }
      if (visibilityFilter === 'DRAFT' && project.published) {
        return false
      }
      if (!normalizedQuery) {
        return true
      }
      const haystack = [
        project.slug,
        project.titleFr,
        project.titleEn,
        project.summaryFr,
        project.summaryEn,
        project.techStack ?? '',
        ...project.skills.map((skill) => skill.name),
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(normalizedQuery)
    })
  }, [projects, visibilityFilter, searchQuery])

  const handleTogglePublished = async (project: Project) => {
    setBusyId(project.id)
    setErrorMessage(null)
    try {
      const updated = await setAdminProjectPublished(project.id, !project.published)
      setProjects((prev) => prev.map((item) => (item.id === updated.id ? updated : item)))
    } catch {
      setErrorMessage(t('admin.projects.actionError'))
    } finally {
      setBusyId(null)
    }
  }

  const handleToggleFeatured = async (project: Project) => {
    setBusyId(project.id)
    setErrorMessage(null)
    try {
      const updated = await setAdminProjectFeatured(project.id, !project.featured)
      setProjects((prev) => prev.map((item) => (item.id === updated.id ? updated : item)))
    } catch {
      setErrorMessage(t('admin.projects.actionError'))
    } finally {
      setBusyId(null)
    }
  }

  const handleMove = async (projectId: number, direction: -1 | 1) => {
    const currentIndex = projects.findIndex((item) => item.id === projectId)
    const targetIndex = currentIndex + direction
    if (currentIndex < 0 || targetIndex < 0 || targetIndex >= projects.length) {
      return
    }

    const reordered = [...projects]
    const [moved] = reordered.splice(currentIndex, 1)
    reordered.splice(targetIndex, 0, moved)

    setBusyId(projectId)
    setErrorMessage(null)
    try {
      const updatedList = await reorderAdminProjects(
        reordered.map((item, idx) => ({ id: item.id, displayOrder: idx })),
      )
      setProjects(updatedList)
    } catch {
      setErrorMessage(t('admin.projects.actionError'))
    } finally {
      setBusyId(null)
    }
  }

  const handleFormSubmit = async (payload: ProjectRequest) => {
    if (editingProject) {
      const updated = await updateAdminProject(editingProject.id, payload)
      setProjects((prev) =>
        prev
          .map((item) => (item.id === updated.id ? updated : item))
          .sort((a, b) => a.displayOrder - b.displayOrder),
      )
    } else {
      const created = await createAdminProject(payload)
      setProjects((prev) =>
        [...prev, created].sort((a, b) => a.displayOrder - b.displayOrder),
      )
    }
  }

  const handleConfirmDelete = async () => {
    if (!deletingProject) {
      return
    }
    setDeleting(true)
    setErrorMessage(null)
    try {
      await deleteAdminProject(deletingProject.id)
      setProjects((prev) => prev.filter((item) => item.id !== deletingProject.id))
      setDeletingProject(null)
    } catch {
      setErrorMessage(t('admin.projects.actionError'))
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs font-semibold tracking-wider text-petrol-600 uppercase dark:text-emerald-accent">
            {t('admin.badge')}
          </p>
          <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-ink-light dark:text-ink-dark sm:text-3xl">
            {t('admin.projects.title')}
          </h1>
          <p className="mt-1 text-sm text-muted-light dark:text-muted-dark">
            {t('admin.projects.subtitle')}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingProject(null)
            setFormOpen(true)
          }}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-petrol-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-petrol-700"
        >
          <PlusIcon className="h-4 w-4" />
          <span>{t('admin.projects.addButton')}</span>
        </button>
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div role="tablist" className="flex flex-wrap gap-2">
          {(
            [
              { key: 'ALL', label: t('admin.projects.filters.all'), count: projects.length },
              {
                key: 'PUBLISHED',
                label: t('admin.projects.filters.published'),
                count: publishedCount,
              },
              { key: 'DRAFT', label: t('admin.projects.filters.drafts'), count: draftCount },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={visibilityFilter === tab.key}
              onClick={() => setVisibilityFilter(tab.key)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                visibilityFilter === tab.key
                  ? 'bg-petrol-600 text-white dark:bg-emerald-accent dark:text-petrol-900'
                  : 'border border-border-light bg-surface-light text-muted-light hover:border-petrol-600 hover:text-petrol-600 dark:border-border-dark dark:bg-surface-dark dark:text-muted-dark dark:hover:border-emerald-accent dark:hover:text-emerald-accent'
              }`}
            >
              <span>{tab.label}</span>
              <span className="font-mono text-[11px] opacity-80">({tab.count})</span>
            </button>
          ))}
        </div>

        <div className="relative w-full sm:max-w-xs">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-light dark:text-muted-dark" />
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            aria-label={t('admin.projects.searchLabel')}
            placeholder={t('admin.projects.searchPlaceholder')}
            className="w-full rounded-full border border-border-light bg-surface-light py-2 pr-4 pl-10 text-sm text-ink-light placeholder:text-muted-light/80 focus:border-petrol-600 focus:outline-none dark:border-border-dark dark:bg-surface-dark dark:text-ink-dark dark:placeholder:text-muted-dark/80 dark:focus:border-emerald-accent"
          />
        </div>
      </div>

      {errorMessage && (
        <p
          role="alert"
          className="mt-5 rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-xs text-red-700 dark:text-red-300"
        >
          {errorMessage}
        </p>
      )}

      {loading ? (
        <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-border-light bg-surface-light py-16 dark:border-border-dark dark:bg-surface-dark">
          <div
            aria-hidden="true"
            className="h-7 w-7 animate-spin rounded-full border-2 border-petrol-600 border-t-transparent dark:border-emerald-accent dark:border-t-transparent"
          />
          <p className="mt-3 text-sm text-muted-light dark:text-muted-dark">
            {t('admin.projects.loading')}
          </p>
        </div>
      ) : projects.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-border-light bg-surface-light p-10 text-center text-sm text-muted-light dark:border-border-dark dark:bg-surface-dark dark:text-muted-dark">
          {t('admin.projects.empty')}
        </div>
      ) : filteredProjects.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-border-light bg-surface-light p-10 text-center text-sm text-muted-light dark:border-border-dark dark:bg-surface-dark dark:text-muted-dark">
          {t('admin.projects.noMatch')}
        </div>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-border-light bg-surface-light dark:border-border-dark dark:bg-surface-dark">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border-light text-[11px] font-semibold tracking-wider text-muted-light uppercase dark:border-border-dark dark:text-muted-dark">
                <th className="px-4 py-3">{t('admin.projects.columns.order')}</th>
                <th className="px-4 py-3">{t('admin.projects.columns.project')}</th>
                <th className="px-4 py-3">{t('admin.projects.columns.categoryStatus')}</th>
                <th className="px-4 py-3">{t('admin.projects.columns.visibility')}</th>
                <th className="px-4 py-3">{t('admin.projects.columns.featured')}</th>
                <th className="px-4 py-3 text-right">{t('admin.projects.columns.actions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-light dark:divide-border-dark">
              {filteredProjects.map((project) => {
                const fullIndex = projects.findIndex((item) => item.id === project.id)
                const isBusy = busyId === project.id
                const title = pickLocalized(project.titleFr, project.titleEn, lang)

                return (
                  <tr
                    key={project.id}
                    className="transition-colors hover:bg-canvas-light/60 dark:hover:bg-canvas-dark/40"
                  >
                    <td className="px-4 py-3.5 align-middle">
                      <div className="inline-flex items-center gap-1">
                        <span className="w-6 font-mono text-xs text-muted-light dark:text-muted-dark">
                          {project.displayOrder}
                        </span>
                        <button
                          type="button"
                          disabled={isBusy || fullIndex <= 0}
                          onClick={() => void handleMove(project.id, -1)}
                          aria-label={t('admin.projects.actions.moveUp')}
                          title={t('admin.projects.actions.moveUp')}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-border-light text-muted-light transition-colors hover:border-petrol-600 hover:text-petrol-600 disabled:opacity-35 dark:border-border-dark dark:text-muted-dark dark:hover:border-emerald-accent dark:hover:text-emerald-accent"
                        >
                          <ArrowUpIcon className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={isBusy || fullIndex >= projects.length - 1}
                          onClick={() => void handleMove(project.id, 1)}
                          aria-label={t('admin.projects.actions.moveDown')}
                          title={t('admin.projects.actions.moveDown')}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-border-light text-muted-light transition-colors hover:border-petrol-600 hover:text-petrol-600 disabled:opacity-35 dark:border-border-dark dark:text-muted-dark dark:hover:border-emerald-accent dark:hover:text-emerald-accent"
                        >
                          <ArrowDownIcon className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>

                    <td className="px-4 py-3.5 align-middle">
                      <div className="flex items-center gap-3">
                        {project.imageUrl ? (
                          <img
                            src={project.imageUrl}
                            alt=""
                            className="h-10 w-14 shrink-0 rounded-lg border border-border-light object-cover dark:border-border-dark"
                          />
                        ) : (
                          <div className="flex h-10 w-14 shrink-0 items-center justify-center rounded-lg bg-petrol-700 font-mono text-[10px] font-bold text-emerald-accent">
                            {project.slug.slice(0, 3).toUpperCase()}
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-ink-light dark:text-ink-dark">
                            {title}
                          </p>
                          <p className="truncate font-mono text-xs text-muted-light dark:text-muted-dark">
                            /projets/{project.slug}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-3.5 align-middle">
                      <div className="flex flex-col items-start gap-1.5">
                        <span className="text-xs font-medium text-muted-light dark:text-muted-dark">
                          {t(`projects.categories.${project.category}`)}
                        </span>
                        <ProjectStatusBadge status={project.status} />
                      </div>
                    </td>

                    <td className="px-4 py-3.5 align-middle">
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => void handleTogglePublished(project)}
                        aria-label={`${t('admin.projects.actions.togglePublish')}: ${title}`}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors disabled:opacity-50 ${
                          project.published
                            ? 'bg-emerald-accent/15 text-petrol-800 hover:bg-emerald-accent/25 dark:text-emerald-accent'
                            : 'border border-border-light bg-canvas-light text-muted-light hover:border-petrol-600 dark:border-border-dark dark:bg-canvas-dark dark:text-muted-dark'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            project.published ? 'bg-emerald-accent' : 'bg-slate-400'
                          }`}
                        />
                        <span>
                          {project.published
                            ? t('admin.projects.badges.published')
                            : t('admin.projects.badges.draft')}
                        </span>
                      </button>
                    </td>

                    <td className="px-4 py-3.5 align-middle">
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => void handleToggleFeatured(project)}
                        aria-label={`${t('admin.projects.actions.toggleFeatured')}: ${title}`}
                        aria-pressed={project.featured}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors disabled:opacity-50 ${
                          project.featured
                            ? 'bg-amber-500/15 text-amber-800 hover:bg-amber-500/25 dark:text-amber-300'
                            : 'border border-border-light bg-canvas-light text-muted-light hover:border-amber-400 dark:border-border-dark dark:bg-canvas-dark dark:text-muted-dark'
                        }`}
                      >
                        <StarIcon
                          className={`h-3.5 w-3.5 ${project.featured ? 'fill-current' : ''}`}
                        />
                        <span>
                          {project.featured
                            ? t('admin.projects.badges.featured')
                            : t('admin.projects.badges.standard')}
                        </span>
                      </button>
                    </td>

                    <td className="px-4 py-3.5 text-right align-middle">
                      <div className="inline-flex items-center gap-1.5">
                        {project.published && (
                          <Link
                            to={`/projets/${project.slug}`}
                            aria-label={`${t('admin.projects.actions.viewPublic')}: ${title}`}
                            title={t('admin.projects.actions.viewPublic')}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-light text-muted-light transition-colors hover:border-petrol-600 hover:text-petrol-600 dark:border-border-dark dark:text-muted-dark dark:hover:border-emerald-accent dark:hover:text-emerald-accent"
                          >
                            <ExternalLinkIcon className="h-3.5 w-3.5" />
                          </Link>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            setEditingProject(project)
                            setFormOpen(true)
                          }}
                          aria-label={`${t('admin.projects.actions.edit')}: ${title}`}
                          title={t('admin.projects.actions.edit')}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-light text-muted-light transition-colors hover:border-petrol-600 hover:text-petrol-600 dark:border-border-dark dark:text-muted-dark dark:hover:border-emerald-accent dark:hover:text-emerald-accent"
                        >
                          <EditIcon className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeletingProject(project)}
                          aria-label={`${t('admin.projects.actions.delete')}: ${title}`}
                          title={t('admin.projects.actions.delete')}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-light text-muted-light transition-colors hover:border-red-500 hover:text-red-600 dark:border-border-dark dark:text-muted-dark dark:hover:border-red-400 dark:hover:text-red-300"
                        >
                          <TrashIcon className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      {formOpen && (
        <ProjectFormModal
          project={editingProject}
          availableSkills={skills}
          defaultDisplayOrder={projects.length}
          onClose={() => {
            setFormOpen(false)
            setEditingProject(null)
          }}
          onSubmit={handleFormSubmit}
        />
      )}

      {deletingProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-project-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={() => {
            if (!deleting) {
              setDeletingProject(null)
            }
          }}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-border-light bg-canvas-light p-6 shadow-xl dark:border-border-dark dark:bg-surface-dark"
            onClick={(event) => event.stopPropagation()}
          >
            <h2
              id="delete-project-title"
              className="text-lg font-bold text-ink-light dark:text-ink-dark"
            >
              {t('admin.projects.deleteModal.title')}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-light dark:text-muted-dark">
              {t('admin.projects.deleteModal.description')}
            </p>
            <p className="mt-3 rounded-lg bg-surface-light px-3 py-2 font-mono text-xs text-ink-light dark:bg-canvas-dark dark:text-ink-dark">
              {pickLocalized(deletingProject.titleFr, deletingProject.titleEn, lang)} (
              {deletingProject.slug})
            </p>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setDeletingProject(null)}
                className="rounded-full border border-border-light px-4 py-2 text-xs font-semibold text-ink-light dark:border-border-dark dark:text-ink-dark"
              >
                {t('admin.projects.deleteModal.cancel')}
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={() => void handleConfirmDelete()}
                className="rounded-full bg-red-600 px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-red-700 disabled:opacity-60"
              >
                {deleting
                  ? t('admin.projects.deleteModal.deleting')
                  : t('admin.projects.deleteModal.confirm')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
