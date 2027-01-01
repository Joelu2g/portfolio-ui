import axios from 'axios'
import { useEffect, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { uploadAdminImage } from '../../services/adminProjectService'
import type {
  Project,
  ProjectCategory,
  ProjectRequest,
  ProjectStatus,
  Skill,
} from '../../types/portfolio'
import { PROJECT_CATEGORIES, slugifyProjectSlug } from '../../utils/portfolio'
import { CloseIcon, UploadIcon } from '../Icons'

const PROJECT_STATUSES: readonly ProjectStatus[] = [
  'IN_PRODUCTION',
  'ONLINE',
  'IN_PROGRESS',
  'IN_ANALYSIS',
  'OPEN_SOURCE',
  'COMPLETED',
  'CONCEPT',
]

interface ProjectFormModalProps {
  project: Project | null
  availableSkills: readonly Skill[]
  defaultDisplayOrder: number
  onClose: () => void
  onSubmit: (payload: ProjectRequest) => Promise<void>
}

export function ProjectFormModal({
  project,
  availableSkills,
  defaultDisplayOrder,
  onClose,
  onSubmit,
}: ProjectFormModalProps) {
  const { t } = useTranslation()
  const [activeTab, setActiveTab] = useState<'fr' | 'en'>('fr')
  const [slugTouched, setSlugTouched] = useState(Boolean(project))

  const [slug, setSlug] = useState(project?.slug ?? '')
  const [titleFr, setTitleFr] = useState(project?.titleFr ?? '')
  const [titleEn, setTitleEn] = useState(project?.titleEn ?? '')
  const [summaryFr, setSummaryFr] = useState(project?.summaryFr ?? '')
  const [summaryEn, setSummaryEn] = useState(project?.summaryEn ?? '')
  const [roleFr, setRoleFr] = useState(project?.roleFr ?? '')
  const [roleEn, setRoleEn] = useState(project?.roleEn ?? '')
  const [descriptionFr, setDescriptionFr] = useState(project?.descriptionFr ?? '')
  const [descriptionEn, setDescriptionEn] = useState(project?.descriptionEn ?? '')
  const [category, setCategory] = useState<ProjectCategory>(project?.category ?? 'PROFESSIONAL')
  const [status, setStatus] = useState<ProjectStatus>(project?.status ?? 'IN_PROGRESS')
  const [techStack, setTechStack] = useState(project?.techStack ?? '')
  const [githubUrl, setGithubUrl] = useState(project?.githubUrl ?? '')
  const [liveUrl, setLiveUrl] = useState(project?.liveUrl ?? '')
  const [imageUrl, setImageUrl] = useState(project?.imageUrl ?? '')
  const [architectureDiagram, setArchitectureDiagram] = useState(
    project?.architectureDiagram ?? '',
  )
  const [featured, setFeatured] = useState(project?.featured ?? false)
  const [published, setPublished] = useState(project?.published ?? false)
  const [displayOrder, setDisplayOrder] = useState(project?.displayOrder ?? defaultDisplayOrder)
  const [selectedSkillIds, setSelectedSkillIds] = useState<number[]>(
    project ? project.skills.map((skill) => skill.id) : [],
  )

  const [uploadingImage, setUploadingImage] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !submitting) {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose, submitting])

  const handleTitleFrChange = (value: string) => {
    setTitleFr(value)
    if (!slugTouched) {
      setSlug(slugifyProjectSlug(value))
    }
  }

  const toggleSkill = (skillId: number) => {
    setSelectedSkillIds((prev) =>
      prev.includes(skillId) ? prev.filter((id) => id !== skillId) : [...prev, skillId],
    )
  }

  const handleImageFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) {
      return
    }
    setUploadingImage(true)
    setErrorMessage(null)
    try {
      const uploaded = await uploadAdminImage(file)
      setImageUrl(uploaded.url)
    } catch (error: unknown) {
      if (axios.isAxiosError<{ message?: string }>(error) && error.response?.data?.message) {
        setErrorMessage(error.response.data.message)
      } else {
        setErrorMessage(t('admin.projects.form.uploadError'))
      }
    } finally {
      setUploadingImage(false)
      event.target.value = ''
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setErrorMessage(null)

    if (!slug.trim()) {
      setErrorMessage(t('admin.projects.form.missingSlug'))
      return
    }
    if (!titleFr.trim() || !summaryFr.trim()) {
      setActiveTab('fr')
      setErrorMessage(t('admin.projects.form.missingRequiredFr'))
      return
    }
    if (!titleEn.trim() || !summaryEn.trim()) {
      setActiveTab('en')
      setErrorMessage(t('admin.projects.form.missingRequiredEn'))
      return
    }

    setSubmitting(true)

    const payload: ProjectRequest = {
      slug: slug.trim(),
      titleFr: titleFr.trim(),
      titleEn: titleEn.trim(),
      summaryFr: summaryFr.trim(),
      summaryEn: summaryEn.trim(),
      descriptionFr: descriptionFr.trim() || null,
      descriptionEn: descriptionEn.trim() || null,
      category,
      status,
      roleFr: roleFr.trim() || null,
      roleEn: roleEn.trim() || null,
      techStack: techStack.trim() || null,
      githubUrl: githubUrl.trim() || null,
      liveUrl: liveUrl.trim() || null,
      imageUrl: imageUrl.trim() || null,
      architectureDiagram: architectureDiagram.trim() || null,
      featured,
      published,
      displayOrder: Math.max(0, Number.isFinite(displayOrder) ? displayOrder : 0),
      skillIds: selectedSkillIds,
    }

    try {
      await onSubmit(payload)
      onClose()
    } catch (error: unknown) {
      if (axios.isAxiosError<{ message?: string; fieldErrors?: Record<string, string> }>(error)) {
        const fieldErrors = error.response?.data?.fieldErrors
        if (fieldErrors && Object.keys(fieldErrors).length > 0) {
          setErrorMessage(Object.values(fieldErrors).join(' · '))
        } else if (error.response?.data?.message) {
          setErrorMessage(error.response.data.message)
        } else {
          setErrorMessage(t('admin.projects.actionError'))
        }
      } else {
        setErrorMessage(t('admin.projects.actionError'))
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-form-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={() => {
        if (!submitting) {
          onClose()
        }
      }}
    >
      <div
        className="max-h-[92svh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-border-light bg-canvas-light p-6 shadow-xl dark:border-border-dark dark:bg-surface-dark sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border-light pb-4 dark:border-border-dark">
          <h2
            id="project-form-modal-title"
            className="text-xl font-bold text-ink-light dark:text-ink-dark"
          >
            {project ? t('admin.projects.form.editTitle') : t('admin.projects.form.createTitle')}
          </h2>

          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            aria-label={t('common.close')}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-light text-muted-light transition-colors hover:border-petrol-600 hover:text-ink-light dark:border-border-dark dark:text-muted-dark dark:hover:border-emerald-accent dark:hover:text-white"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <form noValidate onSubmit={(event) => void handleSubmit(event)} className="mt-6 space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="project-slug"
                className="block text-xs font-semibold tracking-wide text-ink-light uppercase dark:text-ink-dark"
              >
                {t('admin.projects.form.slugLabel')} *
              </label>
              <input
                id="project-slug"
                type="text"
                required
                value={slug}
                onChange={(event) => {
                  setSlugTouched(true)
                  setSlug(event.target.value)
                }}
                placeholder={t('admin.projects.form.slugPlaceholder')}
                className="mt-1.5 block w-full rounded-xl border border-border-light bg-surface-light px-3.5 py-2 font-mono text-sm text-ink-light focus:border-petrol-600 focus:outline-none dark:border-border-dark dark:bg-canvas-dark dark:text-ink-dark dark:focus:border-emerald-accent"
              />
              <p className="mt-1 text-[11px] text-muted-light dark:text-muted-dark">
                {t('admin.projects.form.slugHint')}
              </p>
            </div>

            <div>
              <label
                htmlFor="project-order"
                className="block text-xs font-semibold tracking-wide text-ink-light uppercase dark:text-ink-dark"
              >
                {t('admin.projects.form.displayOrderLabel')}
              </label>
              <input
                id="project-order"
                type="number"
                min={0}
                value={displayOrder}
                onChange={(event) => setDisplayOrder(Number(event.target.value))}
                className="mt-1.5 block w-full rounded-xl border border-border-light bg-surface-light px-3.5 py-2 text-sm text-ink-light focus:border-petrol-600 focus:outline-none dark:border-border-dark dark:bg-canvas-dark dark:text-ink-dark dark:focus:border-emerald-accent"
              />
            </div>

            <div>
              <label
                htmlFor="project-category"
                className="block text-xs font-semibold tracking-wide text-ink-light uppercase dark:text-ink-dark"
              >
                {t('admin.projects.form.categoryLabel')} *
              </label>
              <select
                id="project-category"
                value={category}
                onChange={(event) => setCategory(event.target.value as ProjectCategory)}
                className="mt-1.5 block w-full rounded-xl border border-border-light bg-surface-light px-3.5 py-2 text-sm text-ink-light focus:border-petrol-600 focus:outline-none dark:border-border-dark dark:bg-canvas-dark dark:text-ink-dark dark:focus:border-emerald-accent"
              >
                {PROJECT_CATEGORIES.map((item) => (
                  <option key={item} value={item}>
                    {t(`projects.categories.${item}`)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="project-status"
                className="block text-xs font-semibold tracking-wide text-ink-light uppercase dark:text-ink-dark"
              >
                {t('admin.projects.form.statusLabel')} *
              </label>
              <select
                id="project-status"
                value={status}
                onChange={(event) => setStatus(event.target.value as ProjectStatus)}
                className="mt-1.5 block w-full rounded-xl border border-border-light bg-surface-light px-3.5 py-2 text-sm text-ink-light focus:border-petrol-600 focus:outline-none dark:border-border-dark dark:bg-canvas-dark dark:text-ink-dark dark:focus:border-emerald-accent"
              >
                {PROJECT_STATUSES.map((item) => (
                  <option key={item} value={item}>
                    {t(`projects.status.${item}`)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="rounded-2xl border border-border-light bg-surface-light p-4 dark:border-border-dark dark:bg-canvas-dark/60">
            <div role="tablist" className="flex items-center gap-2 border-b border-border-light pb-3 dark:border-border-dark">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'fr'}
                onClick={() => setActiveTab('fr')}
                className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-colors ${
                  activeTab === 'fr'
                    ? 'bg-petrol-600 text-white dark:bg-emerald-accent dark:text-petrol-900'
                    : 'text-muted-light hover:text-ink-light dark:text-muted-dark dark:hover:text-white'
                }`}
              >
                {t('admin.projects.form.tabFr')}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'en'}
                onClick={() => setActiveTab('en')}
                className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-colors ${
                  activeTab === 'en'
                    ? 'bg-petrol-600 text-white dark:bg-emerald-accent dark:text-petrol-900'
                    : 'text-muted-light hover:text-ink-light dark:text-muted-dark dark:hover:text-white'
                }`}
              >
                {t('admin.projects.form.tabEn')}
              </button>
            </div>

            <div className={activeTab === 'fr' ? 'mt-4 space-y-4' : 'hidden'}>
              <div>
                <label
                  htmlFor="project-title-fr"
                  className="block text-xs font-semibold tracking-wide text-ink-light uppercase dark:text-ink-dark"
                >
                  {t('admin.projects.form.titleFrLabel')} *
                </label>
                <input
                  id="project-title-fr"
                  type="text"
                  required
                  value={titleFr}
                  onChange={(event) => handleTitleFrChange(event.target.value)}
                  className="mt-1.5 block w-full rounded-xl border border-border-light bg-canvas-light px-3.5 py-2 text-sm text-ink-light focus:border-petrol-600 focus:outline-none dark:border-border-dark dark:bg-surface-dark dark:text-ink-dark dark:focus:border-emerald-accent"
                />
              </div>

              <div>
                <label
                  htmlFor="project-summary-fr"
                  className="block text-xs font-semibold tracking-wide text-ink-light uppercase dark:text-ink-dark"
                >
                  {t('admin.projects.form.summaryFrLabel')} *
                </label>
                <textarea
                  id="project-summary-fr"
                  rows={2}
                  required
                  value={summaryFr}
                  onChange={(event) => setSummaryFr(event.target.value)}
                  className="mt-1.5 block w-full rounded-xl border border-border-light bg-canvas-light px-3.5 py-2 text-sm text-ink-light focus:border-petrol-600 focus:outline-none dark:border-border-dark dark:bg-surface-dark dark:text-ink-dark dark:focus:border-emerald-accent"
                />
              </div>

              <div>
                <label
                  htmlFor="project-role-fr"
                  className="block text-xs font-semibold tracking-wide text-ink-light uppercase dark:text-ink-dark"
                >
                  {t('admin.projects.form.roleFrLabel')}
                </label>
                <input
                  id="project-role-fr"
                  type="text"
                  value={roleFr}
                  onChange={(event) => setRoleFr(event.target.value)}
                  className="mt-1.5 block w-full rounded-xl border border-border-light bg-canvas-light px-3.5 py-2 text-sm text-ink-light focus:border-petrol-600 focus:outline-none dark:border-border-dark dark:bg-surface-dark dark:text-ink-dark dark:focus:border-emerald-accent"
                />
              </div>

              <div>
                <label
                  htmlFor="project-description-fr"
                  className="block text-xs font-semibold tracking-wide text-ink-light uppercase dark:text-ink-dark"
                >
                  {t('admin.projects.form.descriptionFrLabel')}
                </label>
                <textarea
                  id="project-description-fr"
                  rows={5}
                  value={descriptionFr}
                  onChange={(event) => setDescriptionFr(event.target.value)}
                  className="mt-1.5 block w-full rounded-xl border border-border-light bg-canvas-light px-3.5 py-2 text-sm text-ink-light focus:border-petrol-600 focus:outline-none dark:border-border-dark dark:bg-surface-dark dark:text-ink-dark dark:focus:border-emerald-accent"
                />
                <p className="mt-1 text-[11px] text-muted-light dark:text-muted-dark">
                  {t('admin.projects.form.descriptionHint')}
                </p>
              </div>
            </div>

            <div className={activeTab === 'en' ? 'mt-4 space-y-4' : 'hidden'}>
              <div>
                <label
                  htmlFor="project-title-en"
                  className="block text-xs font-semibold tracking-wide text-ink-light uppercase dark:text-ink-dark"
                >
                  {t('admin.projects.form.titleEnLabel')} *
                </label>
                <input
                  id="project-title-en"
                  type="text"
                  required
                  value={titleEn}
                  onChange={(event) => setTitleEn(event.target.value)}
                  className="mt-1.5 block w-full rounded-xl border border-border-light bg-canvas-light px-3.5 py-2 text-sm text-ink-light focus:border-petrol-600 focus:outline-none dark:border-border-dark dark:bg-surface-dark dark:text-ink-dark dark:focus:border-emerald-accent"
                />
              </div>

              <div>
                <label
                  htmlFor="project-summary-en"
                  className="block text-xs font-semibold tracking-wide text-ink-light uppercase dark:text-ink-dark"
                >
                  {t('admin.projects.form.summaryEnLabel')} *
                </label>
                <textarea
                  id="project-summary-en"
                  rows={2}
                  required
                  value={summaryEn}
                  onChange={(event) => setSummaryEn(event.target.value)}
                  className="mt-1.5 block w-full rounded-xl border border-border-light bg-canvas-light px-3.5 py-2 text-sm text-ink-light focus:border-petrol-600 focus:outline-none dark:border-border-dark dark:bg-surface-dark dark:text-ink-dark dark:focus:border-emerald-accent"
                />
              </div>

              <div>
                <label
                  htmlFor="project-role-en"
                  className="block text-xs font-semibold tracking-wide text-ink-light uppercase dark:text-ink-dark"
                >
                  {t('admin.projects.form.roleEnLabel')}
                </label>
                <input
                  id="project-role-en"
                  type="text"
                  value={roleEn}
                  onChange={(event) => setRoleEn(event.target.value)}
                  className="mt-1.5 block w-full rounded-xl border border-border-light bg-canvas-light px-3.5 py-2 text-sm text-ink-light focus:border-petrol-600 focus:outline-none dark:border-border-dark dark:bg-surface-dark dark:text-ink-dark dark:focus:border-emerald-accent"
                />
              </div>

              <div>
                <label
                  htmlFor="project-description-en"
                  className="block text-xs font-semibold tracking-wide text-ink-light uppercase dark:text-ink-dark"
                >
                  {t('admin.projects.form.descriptionEnLabel')}
                </label>
                <textarea
                  id="project-description-en"
                  rows={5}
                  value={descriptionEn}
                  onChange={(event) => setDescriptionEn(event.target.value)}
                  className="mt-1.5 block w-full rounded-xl border border-border-light bg-canvas-light px-3.5 py-2 text-sm text-ink-light focus:border-petrol-600 focus:outline-none dark:border-border-dark dark:bg-surface-dark dark:text-ink-dark dark:focus:border-emerald-accent"
                />
                <p className="mt-1 text-[11px] text-muted-light dark:text-muted-dark">
                  {t('admin.projects.form.descriptionHint')}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-xs font-semibold tracking-wide text-ink-light uppercase dark:text-ink-dark">
                {t('admin.projects.form.skillsLabel')}
              </p>
              {availableSkills.length > 0 ? (
                <div className="mt-2 flex flex-wrap gap-2">
                  {availableSkills.map((skill) => {
                    const selected = selectedSkillIds.includes(skill.id)
                    return (
                      <button
                        key={skill.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => toggleSkill(skill.id)}
                        className={`rounded-full px-3 py-1 font-mono text-xs font-medium transition-colors ${
                          selected
                            ? 'bg-petrol-600 text-white dark:bg-emerald-accent dark:text-petrol-900'
                            : 'border border-border-light bg-surface-light text-ink-light hover:border-petrol-600 dark:border-border-dark dark:bg-canvas-dark dark:text-ink-dark dark:hover:border-emerald-accent'
                        }`}
                      >
                        {skill.name}
                      </button>
                    )
                  })}
                </div>
              ) : (
                <p className="mt-1.5 text-xs text-muted-light dark:text-muted-dark">
                  {t('admin.projects.form.skillsEmpty')}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="project-tech-stack"
                className="block text-xs font-semibold tracking-wide text-ink-light uppercase dark:text-ink-dark"
              >
                {t('admin.projects.form.techStackLabel')}
              </label>
              <input
                id="project-tech-stack"
                type="text"
                value={techStack}
                onChange={(event) => setTechStack(event.target.value)}
                placeholder={t('admin.projects.form.techStackPlaceholder')}
                className="mt-1.5 block w-full rounded-xl border border-border-light bg-surface-light px-3.5 py-2 text-sm text-ink-light focus:border-petrol-600 focus:outline-none dark:border-border-dark dark:bg-canvas-dark dark:text-ink-dark dark:focus:border-emerald-accent"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="project-github-url"
                  className="block text-xs font-semibold tracking-wide text-ink-light uppercase dark:text-ink-dark"
                >
                  {t('admin.projects.form.githubUrlLabel')}
                </label>
                <input
                  id="project-github-url"
                  type="url"
                  value={githubUrl}
                  onChange={(event) => setGithubUrl(event.target.value)}
                  placeholder="https://github.com/..."
                  className="mt-1.5 block w-full rounded-xl border border-border-light bg-surface-light px-3.5 py-2 text-sm text-ink-light focus:border-petrol-600 focus:outline-none dark:border-border-dark dark:bg-canvas-dark dark:text-ink-dark dark:focus:border-emerald-accent"
                />
              </div>

              <div>
                <label
                  htmlFor="project-live-url"
                  className="block text-xs font-semibold tracking-wide text-ink-light uppercase dark:text-ink-dark"
                >
                  {t('admin.projects.form.liveUrlLabel')}
                </label>
                <input
                  id="project-live-url"
                  type="url"
                  value={liveUrl}
                  onChange={(event) => setLiveUrl(event.target.value)}
                  placeholder="https://..."
                  className="mt-1.5 block w-full rounded-xl border border-border-light bg-surface-light px-3.5 py-2 text-sm text-ink-light focus:border-petrol-600 focus:outline-none dark:border-border-dark dark:bg-canvas-dark dark:text-ink-dark dark:focus:border-emerald-accent"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="project-image-url"
                className="block text-xs font-semibold tracking-wide text-ink-light uppercase dark:text-ink-dark"
              >
                {t('admin.projects.form.imageLabel')}
              </label>
              <div className="mt-1.5 flex flex-wrap items-center gap-2">
                <input
                  id="project-image-url"
                  type="url"
                  value={imageUrl}
                  onChange={(event) => setImageUrl(event.target.value)}
                  placeholder={t('admin.projects.form.imageUrlPlaceholder')}
                  className="min-w-0 flex-1 rounded-xl border border-border-light bg-surface-light px-3.5 py-2 text-sm text-ink-light focus:border-petrol-600 focus:outline-none dark:border-border-dark dark:bg-canvas-dark dark:text-ink-dark dark:focus:border-emerald-accent"
                />

                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border-light bg-surface-light px-4 py-2 text-xs font-semibold text-ink-light transition-colors hover:border-petrol-600 hover:text-petrol-600 dark:border-border-dark dark:bg-subtle-dark dark:text-ink-dark dark:hover:border-emerald-accent dark:hover:text-emerald-accent">
                  <UploadIcon className="h-3.5 w-3.5" />
                  <span>
                    {uploadingImage
                      ? t('admin.projects.form.imageUploading')
                      : t('admin.projects.form.imageUploadButton')}
                  </span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    disabled={uploadingImage}
                    onChange={(event) => void handleImageFileChange(event)}
                    className="sr-only"
                  />
                </label>

                {imageUrl && (
                  <button
                    type="button"
                    onClick={() => setImageUrl('')}
                    className="rounded-full border border-border-light px-3 py-2 text-xs font-medium text-muted-light hover:border-red-400 hover:text-red-600 dark:border-border-dark dark:text-muted-dark dark:hover:text-red-300"
                  >
                    {t('admin.projects.form.imageRemove')}
                  </button>
                )}
              </div>

              {imageUrl && (
                <div className="mt-2.5 overflow-hidden rounded-xl border border-border-light dark:border-border-dark">
                  <img src={imageUrl} alt="" className="max-h-36 w-full object-cover" />
                </div>
              )}
            </div>

            <div>
              <label
                htmlFor="project-architecture"
                className="block text-xs font-semibold tracking-wide text-ink-light uppercase dark:text-ink-dark"
              >
                {t('admin.projects.form.architectureLabel')}
              </label>
              <textarea
                id="project-architecture"
                rows={3}
                value={architectureDiagram}
                onChange={(event) => setArchitectureDiagram(event.target.value)}
                placeholder={t('admin.projects.form.architecturePlaceholder')}
                className="mt-1.5 block w-full rounded-xl border border-border-light bg-surface-light px-3.5 py-2 font-mono text-xs text-ink-light focus:border-petrol-600 focus:outline-none dark:border-border-dark dark:bg-canvas-dark dark:text-ink-dark dark:focus:border-emerald-accent"
              />
            </div>

            <div className="flex flex-wrap gap-6 pt-1">
              <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-ink-light dark:text-ink-dark">
                <input
                  type="checkbox"
                  checked={published}
                  onChange={(event) => setPublished(event.target.checked)}
                  className="h-4 w-4 rounded border-border-light text-petrol-600 focus:ring-emerald-accent"
                />
                <span>{t('admin.projects.form.publishedLabel')}</span>
              </label>

              <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-ink-light dark:text-ink-dark">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(event) => setFeatured(event.target.checked)}
                  className="h-4 w-4 rounded border-border-light text-petrol-600 focus:ring-emerald-accent"
                />
                <span>{t('admin.projects.form.featuredLabel')}</span>
              </label>
            </div>
          </div>

          {errorMessage && (
            <p
              role="alert"
              className="rounded-xl border border-red-400/40 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-700 dark:text-red-300"
            >
              {errorMessage}
            </p>
          )}

          <div className="flex items-center justify-end gap-3 border-t border-border-light pt-5 dark:border-border-dark">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="rounded-full border border-border-light px-5 py-2 text-sm font-semibold text-ink-light transition-colors hover:border-petrol-600 dark:border-border-dark dark:text-ink-dark"
            >
              {t('admin.projects.form.cancel')}
            </button>
            <button
              type="submit"
              disabled={submitting || uploadingImage}
              className="rounded-full bg-petrol-600 px-6 py-2 text-sm font-semibold text-white transition-colors hover:bg-petrol-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? t('admin.projects.form.saving') : t('admin.projects.form.save')}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
