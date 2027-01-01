import { useTranslation } from 'react-i18next'
import type { ProjectStatus } from '../types/portfolio'

interface ProjectStatusBadgeProps {
  status: ProjectStatus
  tone?: 'dark-surface' | 'adaptive'
}

const STATUS_DOT_STYLES: Record<ProjectStatus, string> = {
  IN_PRODUCTION: 'bg-emerald-accent',
  ONLINE: 'bg-emerald-accent',
  IN_PROGRESS: 'bg-amber-400',
  IN_ANALYSIS: 'bg-amber-400',
  OPEN_SOURCE: 'bg-sky-400',
  COMPLETED: 'bg-teal-400',
  CONCEPT: 'bg-slate-400',
}

const STATUS_ADAPTIVE_STYLES: Record<ProjectStatus, string> = {
  IN_PRODUCTION:
    'border-emerald-accent/35 bg-emerald-accent/12 text-petrol-800 dark:border-emerald-accent/30 dark:bg-emerald-accent/15 dark:text-emerald-accent',
  ONLINE:
    'border-emerald-accent/35 bg-emerald-accent/12 text-petrol-800 dark:border-emerald-accent/30 dark:bg-emerald-accent/15 dark:text-emerald-accent',
  IN_PROGRESS:
    'border-amber-500/35 bg-amber-500/12 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300',
  IN_ANALYSIS:
    'border-amber-500/35 bg-amber-500/12 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300',
  OPEN_SOURCE:
    'border-sky-500/35 bg-sky-500/12 text-sky-800 dark:border-sky-400/30 dark:bg-sky-400/15 dark:text-sky-300',
  COMPLETED:
    'border-petrol-400/35 bg-petrol-500/12 text-petrol-800 dark:border-petrol-400/30 dark:bg-petrol-500/20 dark:text-petrol-200',
  CONCEPT:
    'border-border-light bg-subtle-light text-muted-light dark:border-border-dark dark:bg-subtle-dark dark:text-muted-dark',
}

const STATUS_DARK_STYLES: Record<ProjectStatus, string> = {
  IN_PRODUCTION: 'border-emerald-accent/35 bg-emerald-accent/15 text-emerald-accent',
  ONLINE: 'border-emerald-accent/35 bg-emerald-accent/15 text-emerald-accent',
  IN_PROGRESS: 'border-amber-400/35 bg-amber-400/15 text-amber-300',
  IN_ANALYSIS: 'border-amber-400/35 bg-amber-400/15 text-amber-300',
  OPEN_SOURCE: 'border-sky-400/35 bg-sky-400/15 text-sky-300',
  COMPLETED: 'border-petrol-300/35 bg-white/10 text-petrol-100',
  CONCEPT: 'border-white/20 bg-white/10 text-petrol-100',
}

export function ProjectStatusBadge({ status, tone = 'adaptive' }: ProjectStatusBadgeProps) {
  const { t } = useTranslation()
  const label = t(`projects.status.${status}`, { defaultValue: status })
  const containerClass =
    tone === 'dark-surface' ? STATUS_DARK_STYLES[status] : STATUS_ADAPTIVE_STYLES[status]

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${containerClass}`}
    >
      <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${STATUS_DOT_STYLES[status]}`} />
      <span>{label}</span>
    </span>
  )
}
