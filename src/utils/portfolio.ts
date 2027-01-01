import type {
  Language,
  Project,
  ProjectCategory,
  Skill,
  SkillCategory,
} from '../types/portfolio.ts'

export const PROJECT_CATEGORIES: readonly ProjectCategory[] = [
  'PROFESSIONAL',
  'OPEN_SOURCE_HEALTH',
  'DATA_AI',
  'CONCEPTS_ANALYSIS',
  'ACADEMIC',
]

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  'BACKEND',
  'FRONTEND',
  'DATABASE',
  'INTEGRATIONS_AI',
  'TESTING_QUALITY',
  'TOOLS',
]

export function normalizeLanguage(lng: string | undefined): Language {
  return lng?.toLowerCase().startsWith('en') ? 'en' : 'fr'
}

export function pickLocalized(
  fr: string | null | undefined,
  en: string | null | undefined,
  lang: Language,
): string {
  const primary = lang === 'en' ? en : fr
  const fallback = lang === 'en' ? fr : en
  return (primary ?? fallback ?? '').trim()
}

export function getInitials(fullName: string | null | undefined, fallback = 'PF'): string {
  if (!fullName) {
    return fallback
  }
  const parts = fullName
    .trim()
    .split(/\s+/)
    .filter((part) => part.length > 0)

  if (parts.length === 0) {
    return fallback
  }
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase()
  }
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase()
}

export function parseTechStack(techStack: string | null | undefined): string[] {
  if (!techStack) {
    return []
  }
  return techStack
    .split(/[,·|]/)
    .map((item) => item.trim())
    .filter((item) => item.length > 0)
}

export function formatIsoMonthYear(isoDate: string, lang: Language): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim())
  if (!match) {
    return isoDate
  }
  const year = Number(match[1])
  const monthIndex = Number(match[2]) - 1
  if (monthIndex < 0 || monthIndex > 11) {
    return isoDate
  }
  const date = new Date(Date.UTC(year, monthIndex, 1))
  return new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'fr-FR', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date)
}

export function formatDateRange(
  startDate: string,
  endDate: string | null,
  isCurrent: boolean,
  lang: Language,
  presentLabel: string,
): string {
  const start = formatIsoMonthYear(startDate, lang)
  if (isCurrent || !endDate) {
    return `${start} — ${presentLabel}`
  }
  const end = formatIsoMonthYear(endDate, lang)
  return start === end ? start : `${start} — ${end}`
}

export function isAdminRequestUrl(url: string | undefined): boolean {
  if (!url) {
    return false
  }
  const trimmed = url.trim().toLowerCase()
  return (
    trimmed.startsWith('/admin') ||
    trimmed.startsWith('admin/') ||
    trimmed === 'admin' ||
    trimmed.includes('/admin/')
  )
}

export function isAuthenticatedRequestUrl(url: string | undefined): boolean {
  if (!url) {
    return false
  }
  if (isAdminRequestUrl(url)) {
    return true
  }
  const trimmed = url.trim().toLowerCase().split('?')[0]
  return (
    trimmed === '/auth/me' ||
    trimmed === 'auth/me' ||
    trimmed.endsWith('/auth/me') ||
    trimmed === '/auth/change-password' ||
    trimmed === 'auth/change-password' ||
    trimmed.endsWith('/auth/change-password')
  )
}

export function slugifyProjectSlug(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-')
}

export function matchesProjectFilters(
  project: Project,
  category: ProjectCategory | 'ALL',
  query: string,
  lang: Language,
): boolean {
  if (category !== 'ALL' && project.category !== category) {
    return false
  }
  const normalizedQuery = query.trim().toLowerCase()
  if (!normalizedQuery) {
    return true
  }

  const haystack = [
    project.slug,
    pickLocalized(project.titleFr, project.titleEn, lang),
    project.titleFr,
    project.titleEn,
    pickLocalized(project.summaryFr, project.summaryEn, lang),
    pickLocalized(project.roleFr, project.roleEn, lang),
    pickLocalized(project.descriptionFr, project.descriptionEn, lang),
    project.techStack ?? '',
    ...project.skills.map((skill) => skill.name),
  ]
    .join(' ')
    .toLowerCase()

  return haystack.includes(normalizedQuery)
}

export function groupSkillsByCategory(
  skills: readonly Skill[],
): { category: SkillCategory; items: Skill[] }[] {
  return SKILL_CATEGORIES.map((category) => ({
    category,
    items: skills
      .filter((skill) => skill.visible && skill.category === category)
      .sort((a, b) => a.displayOrder - b.displayOrder || a.name.localeCompare(b.name)),
  })).filter((group) => group.items.length > 0)
}
