import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import i18n from '../../../i18n'
import en from '../../../i18n/locales/en.json'
import fr from '../../../i18n/locales/fr.json'
import type { Project } from '../../../types/portfolio'
import { ProjectsSection } from '../ProjectsSection'

const SAMPLE_PROJECTS: Project[] = [
  {
    id: 1,
    slug: 'erp-alpha',
    titleFr: 'ERP Alpha',
    titleEn: 'Alpha ERP',
    summaryFr: 'Application de gestion interne en production.',
    summaryEn: 'Internal management application in production.',
    descriptionFr: null,
    descriptionEn: null,
    category: 'PROFESSIONAL',
    status: 'IN_PRODUCTION',
    roleFr: 'Analyste développeur',
    roleEn: 'Software Analyst & Developer',
    techStack: 'Java, Spring Boot, PostgreSQL',
    githubUrl: null,
    liveUrl: 'https://erp.example.com',
    imageUrl: null,
    architectureDiagram: null,
    featured: true,
    published: true,
    displayOrder: 0,
    skills: [
      { id: 1, name: 'Spring Boot', category: 'BACKEND', displayOrder: 0, visible: true },
    ],
    createdAt: '2026-01-01T00:00:00',
    updatedAt: '2026-01-01T00:00:00',
  },
  {
    id: 2,
    slug: 'city-connect',
    titleFr: 'Portail Citoyen',
    titleEn: 'Citizen Portal',
    summaryFr: 'Plateforme en phase de conception fonctionnelle.',
    summaryEn: 'Platform currently in functional analysis phase.',
    descriptionFr: null,
    descriptionEn: null,
    category: 'CONCEPTS_ANALYSIS',
    status: 'IN_ANALYSIS',
    roleFr: 'Conception & analyse',
    roleEn: 'Design & analysis',
    techStack: 'UML, React, TypeScript',
    githubUrl: 'https://github.com/example/city-connect',
    liveUrl: null,
    imageUrl: null,
    architectureDiagram: null,
    featured: true,
    published: true,
    displayOrder: 1,
    skills: [{ id: 2, name: 'React', category: 'FRONTEND', displayOrder: 1, visible: true }],
    createdAt: '2026-01-02T00:00:00',
    updatedAt: '2026-01-02T00:00:00',
  },
  {
    id: 3,
    slug: 'ai-lab',
    titleFr: 'Laboratoire IA',
    titleEn: 'AI Lab',
    summaryFr: 'Prototype de classification de documents.',
    summaryEn: 'Document classification prototype.',
    descriptionFr: null,
    descriptionEn: null,
    category: 'DATA_AI',
    status: 'CONCEPT',
    roleFr: null,
    roleEn: null,
    techStack: 'Python, FastAPI',
    githubUrl: 'https://github.com/example/ai-lab',
    liveUrl: null,
    imageUrl: null,
    architectureDiagram: null,
    featured: false,
    published: true,
    displayOrder: 2,
    skills: [
      { id: 3, name: 'Python', category: 'INTEGRATIONS_AI', displayOrder: 2, visible: true },
    ],
    createdAt: '2026-01-03T00:00:00',
    updatedAt: '2026-01-03T00:00:00',
  },
]

describe('ProjectsSection', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('fr')
  })

  it('renders featured numbering, exact status badges, private repo badge, and detail links in FR', () => {
    render(
      <MemoryRouter>
        <ProjectsSection projects={SAMPLE_PROJECTS} lang="fr" />
      </MemoryRouter>,
    )

    expect(screen.getByText('01')).toBeInTheDocument()
    expect(screen.getByText('02')).toBeInTheDocument()
    expect(screen.getByText(fr.projects.status.IN_PRODUCTION)).toBeInTheDocument()
    expect(screen.getByText(fr.projects.status.IN_ANALYSIS)).toBeInTheDocument()
    expect(screen.getByText(fr.projects.status.CONCEPT)).toBeInTheDocument()
    expect(screen.getByText(fr.projects.privateRepo)).toBeInTheDocument()

    const erpLink = screen.getByRole('link', { name: 'ERP Alpha' })
    expect(erpLink).toHaveAttribute('href', '/projets/erp-alpha')
  })

  it('filters projects by category tab and keyword search, then resets filters', async () => {
    const user = userEvent.setup()

    render(
      <MemoryRouter>
        <ProjectsSection projects={SAMPLE_PROJECTS} lang="fr" />
      </MemoryRouter>,
    )

    await user.click(screen.getByRole('tab', { name: fr.projects.categories.DATA_AI }))
    expect(screen.getByText('Laboratoire IA')).toBeInTheDocument()
    expect(screen.queryByText('ERP Alpha')).not.toBeInTheDocument()
    expect(screen.queryByText('Portail Citoyen')).not.toBeInTheDocument()

    await user.click(screen.getByRole('tab', { name: fr.projects.allCategories }))
    expect(screen.getByText('ERP Alpha')).toBeInTheDocument()

    const searchInput = screen.getByLabelText(fr.projects.searchLabel)
    await user.type(searchInput, 'Spring Boot')
    expect(screen.getByText('ERP Alpha')).toBeInTheDocument()
    expect(screen.queryByText('Laboratoire IA')).not.toBeInTheDocument()

    await user.clear(searchInput)
    await user.type(searchInput, 'unmatched-keyword-xyz')
    expect(screen.getByText(fr.projects.noMatch)).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: fr.projects.resetFilters }))
    expect(screen.getByText('ERP Alpha')).toBeInTheDocument()
    expect(screen.getByText('Laboratoire IA')).toBeInTheDocument()
  })

  it('renders localized status badges and titles when switched to EN', async () => {
    await i18n.changeLanguage('en')

    render(
      <MemoryRouter>
        <ProjectsSection projects={SAMPLE_PROJECTS} lang="en" />
      </MemoryRouter>,
    )

    expect(screen.getByText('Alpha ERP')).toBeInTheDocument()
    expect(screen.getByText('Citizen Portal')).toBeInTheDocument()
    expect(screen.getByText(en.projects.status.IN_PRODUCTION)).toBeInTheDocument()
    expect(screen.getByText(en.projects.status.IN_ANALYSIS)).toBeInTheDocument()
    expect(screen.getByText(en.projects.status.CONCEPT)).toBeInTheDocument()
  })
})
