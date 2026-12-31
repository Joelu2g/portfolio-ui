import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import type { Project, Skill } from '../src/types/portfolio.ts'
import {
  formatDateRange,
  getInitials,
  groupSkillsByCategory,
  isAdminRequestUrl,
  matchesProjectFilters,
  normalizeLanguage,
  parseTechStack,
  pickLocalized,
} from '../src/utils/portfolio.ts'

describe('portfolio utilities', () => {
  it('normalizes language codes safely', () => {
    assert.equal(normalizeLanguage('en'), 'en')
    assert.equal(normalizeLanguage('en-US'), 'en')
    assert.equal(normalizeLanguage('fr-FR'), 'fr')
    assert.equal(normalizeLanguage(undefined), 'fr')
  })

  it('picks localized text with fallback to the alternate language', () => {
    assert.equal(pickLocalized('Bonjour', 'Hello', 'fr'), 'Bonjour')
    assert.equal(pickLocalized('Bonjour', 'Hello', 'en'), 'Hello')
    assert.equal(pickLocalized('Uniquement FR', null, 'en'), 'Uniquement FR')
    assert.equal(pickLocalized(null, 'Only EN', 'fr'), 'Only EN')
    assert.equal(pickLocalized(null, undefined, 'fr'), '')
  })

  it('derives initials cleanly with fallback', () => {
    assert.equal(getInitials('Armel Joël Songho'), 'AJ')
    assert.equal(getInitials('Ada'), 'AD')
    assert.equal(getInitials('   ', 'PF'), 'PF')
    assert.equal(getInitials(null, 'PF'), 'PF')
  })

  it('parses tech stack strings with multiple separators', () => {
    assert.deepEqual(parseTechStack('Java, Spring Boot · React | PostgreSQL'), [
      'Java',
      'Spring Boot',
      'React',
      'PostgreSQL',
    ])
    assert.deepEqual(parseTechStack(null), [])
  })

  it('formats date ranges for ongoing and completed periods', () => {
    const ongoing = formatDateRange('2025-10-01', null, true, 'en', 'Present')
    assert.match(ongoing, /2025 — Present$/)

    const sameMonth = formatDateRange('2026-07-21', '2026-07-22', false, 'en', 'Present')
    assert.ok(!sameMonth.includes('—'))
  })

  it('identifies admin API URLs accurately', () => {
    assert.equal(isAdminRequestUrl('/admin/projects'), true)
    assert.equal(isAdminRequestUrl('admin/profile'), true)
    assert.equal(isAdminRequestUrl('http://localhost:8080/api/admin/skills'), true)
    assert.equal(isAdminRequestUrl('/public/projects'), false)
    assert.equal(isAdminRequestUrl('/auth/login'), false)
    assert.equal(isAdminRequestUrl(undefined), false)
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

    assert.equal(matchesProjectFilters(project, 'ALL', '', 'fr'), true)
    assert.equal(matchesProjectFilters(project, 'PROFESSIONAL', 'spring', 'en'), true)
    assert.equal(matchesProjectFilters(project, 'PROFESSIONAL', 'billing', 'en'), true)
    assert.equal(matchesProjectFilters(project, 'DATA_AI', '', 'en'), false)
    assert.equal(matchesProjectFilters(project, 'ALL', 'nonexistent', 'fr'), false)
  })

  it('groups only visible skills in canonical category order', () => {
    const skills: Skill[] = [
      { id: 1, name: 'Docker', category: 'TOOLS', displayOrder: 1, visible: true },
      { id: 2, name: 'Hidden', category: 'BACKEND', displayOrder: 1, visible: false },
      { id: 3, name: 'Spring Boot', category: 'BACKEND', displayOrder: 2, visible: true },
      { id: 4, name: 'Java', category: 'BACKEND', displayOrder: 1, visible: true },
    ]

    const grouped = groupSkillsByCategory(skills)
    assert.equal(grouped.length, 2)
    assert.equal(grouped[0].category, 'BACKEND')
    assert.deepEqual(
      grouped[0].items.map((item) => item.name),
      ['Java', 'Spring Boot'],
    )
    assert.equal(grouped[1].category, 'TOOLS')
    assert.deepEqual(
      grouped[1].items.map((item) => item.name),
      ['Docker'],
    )
  })
})
