import { describe, expect, it } from 'vitest'
import type { Project, Skill } from '../src/types/portfolio.ts'
import {
  formatDateRange,
  getInitials,
  groupSkillsByCategory,
  isAdminRequestUrl,
  isAuthenticatedRequestUrl,
  matchesProjectFilters,
  normalizeLanguage,
  parseTechStack,
  pickLocalized,
} from '../src/utils/portfolio.ts'

describe('portfolio utilities', () => {
  it('normalizes language codes safely', () => {
    expect(normalizeLanguage('en')).toBe('en')
    expect(normalizeLanguage('en-US')).toBe('en')
    expect(normalizeLanguage('fr-FR')).toBe('fr')
    expect(normalizeLanguage(undefined)).toBe('fr')
  })

  it('picks localized text with fallback to the alternate language', () => {
    expect(pickLocalized('Bonjour', 'Hello', 'fr')).toBe('Bonjour')
    expect(pickLocalized('Bonjour', 'Hello', 'en')).toBe('Hello')
    expect(pickLocalized('Uniquement FR', null, 'en')).toBe('Uniquement FR')
    expect(pickLocalized(null, 'Only EN', 'fr')).toBe('Only EN')
    expect(pickLocalized(null, undefined, 'fr')).toBe('')
  })

  it('derives initials cleanly with fallback', () => {
    expect(getInitials('Armel Joël Songho')).toBe('AJ')
    expect(getInitials('Ada')).toBe('AD')
    expect(getInitials('   ', 'PF')).toBe('PF')
    expect(getInitials(null, 'PF')).toBe('PF')
  })

  it('parses tech stack strings with multiple separators', () => {
    expect(parseTechStack('Java, Spring Boot · React | PostgreSQL')).toEqual([
      'Java',
      'Spring Boot',
      'React',
      'PostgreSQL',
    ])
    expect(parseTechStack(null)).toEqual([])
  })

  it('formats date ranges for ongoing and completed periods', () => {
    const ongoing = formatDateRange('2025-10-01', null, true, 'en', 'Present')
    expect(ongoing).toMatch(/2025 — Present$/)

    const sameMonth = formatDateRange('2026-07-21', '2026-07-22', false, 'en', 'Present')
    expect(sameMonth).not.toContain('—')
  })

  it('identifies admin and authenticated API URLs accurately', () => {
    expect(isAdminRequestUrl('/admin/projects')).toBe(true)
    expect(isAdminRequestUrl('admin/profile')).toBe(true)
    expect(isAdminRequestUrl('http://localhost:8080/api/admin/skills')).toBe(true)
    expect(isAdminRequestUrl('/public/projects')).toBe(false)
    expect(isAdminRequestUrl('/auth/login')).toBe(false)
    expect(isAdminRequestUrl(undefined)).toBe(false)

    expect(isAuthenticatedRequestUrl('/admin/projects')).toBe(true)
    expect(isAuthenticatedRequestUrl('/auth/me')).toBe(true)
    expect(isAuthenticatedRequestUrl('/auth/change-password')).toBe(true)
    expect(isAuthenticatedRequestUrl('/auth/login')).toBe(false)
    expect(isAuthenticatedRequestUrl('/auth/refresh')).toBe(false)
    expect(isAuthenticatedRequestUrl('/public/profile')).toBe(false)
  })

  it('filters projects by category and search query across skills and localized text', () => {
    const skill: Skill = {
      id: 1,
      name: 'Spring Boot',
      category: 'BACKEND',
      displayOrder: 1,
      visible: true,
    }
    const project: Project = {
      id: 10,
      slug: 'sample-api',
      titleFr: 'Plateforme Facturation',
      titleEn: 'Billing Platform',
      summaryFr: 'Gestion des paiements mobiles',
      summaryEn: 'Mobile payment management',
      descriptionFr: null,
      descriptionEn: null,
      category: 'PROFESSIONAL',
      status: 'IN_PRODUCTION',
      roleFr: null,
      roleEn: null,
      techStack: 'Java, PostgreSQL',
      githubUrl: null,
      liveUrl: null,
      imageUrl: null,
      featured: true,
      published: true,
      displayOrder: 1,
      skills: [skill],
      createdAt: '2026-01-01T00:00:00Z',
      updatedAt: '2026-01-01T00:00:00Z',
    }

    expect(matchesProjectFilters(project, 'ALL', '', 'fr')).toBe(true)
    expect(matchesProjectFilters(project, 'PROFESSIONAL', 'spring', 'en')).toBe(true)
    expect(matchesProjectFilters(project, 'PROFESSIONAL', 'billing', 'en')).toBe(true)
    expect(matchesProjectFilters(project, 'DATA_AI', '', 'en')).toBe(false)
    expect(matchesProjectFilters(project, 'ALL', 'nonexistent', 'fr')).toBe(false)
  })

  it('groups only visible skills in canonical category order', () => {
    const skills: Skill[] = [
      { id: 1, name: 'Docker', category: 'TOOLS', displayOrder: 1, visible: true },
      { id: 2, name: 'Hidden', category: 'BACKEND', displayOrder: 1, visible: false },
      { id: 3, name: 'Spring Boot', category: 'BACKEND', displayOrder: 2, visible: true },
      { id: 4, name: 'Java', category: 'BACKEND', displayOrder: 1, visible: true },
    ]

    const grouped = groupSkillsByCategory(skills)
    expect(grouped).toHaveLength(2)
    expect(grouped[0].category).toBe('BACKEND')
    expect(grouped[0].items.map((item) => item.name)).toEqual(['Java', 'Spring Boot'])
    expect(grouped[1].category).toBe('TOOLS')
    expect(grouped[1].items.map((item) => item.name)).toEqual(['Docker'])
  })
})
