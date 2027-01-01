import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import i18n from '../../i18n'
import fr from '../../i18n/locales/fr.json'
import { fetchPublicProjectBySlug } from '../../services/portfolioService'
import type { Project } from '../../types/portfolio'
import { ProjectDetailPage } from '../ProjectDetailPage'

vi.mock('../../services/portfolioService', () => ({
  fetchPublicProjectBySlug: vi.fn(),
}))

const SAMPLE_DETAIL: Project = {
  id: 10,
  slug: 'erp-alpha',
  titleFr: 'ERP Alpha',
  titleEn: 'Alpha ERP',
  summaryFr: 'Synthèse fonctionnelle du projet.',
  summaryEn: 'Functional summary of the project.',
  descriptionFr: '## Contexte\nApplication métier.\n- Répartition des tâches\n- Suivi qualitatif',
  descriptionEn: '## Context\nBusiness application.\n- Task allocation\n- Quality tracking',
  category: 'PROFESSIONAL',
  status: 'IN_PRODUCTION',
  roleFr: 'Répartition des tâches et suivi',
  roleEn: 'Task allocation and tracking',
  techStack: 'PostgreSQL',
  githubUrl: null,
  liveUrl: 'https://demo.example.com',
  imageUrl: null,
  architectureDiagram: 'flowchart LR\n  Web --> API --> DB',
  featured: true,
  published: true,
  displayOrder: 0,
  skills: [
    { id: 1, name: 'Spring Boot', category: 'BACKEND', displayOrder: 0, visible: true },
    { id: 2, name: 'React', category: 'FRONTEND', displayOrder: 1, visible: true },
  ],
  createdAt: '2026-01-01T00:00:00',
  updatedAt: '2026-01-01T00:00:00',
}

describe('ProjectDetailPage', () => {
  beforeEach(async () => {
    vi.clearAllMocks()
    await i18n.changeLanguage('fr')
  })

  it('loads project directly by slug and renders role, structured content, private repo badge, and diagram', async () => {
    vi.mocked(fetchPublicProjectBySlug).mockResolvedValueOnce(SAMPLE_DETAIL)

    render(
      <MemoryRouter initialEntries={['/projets/erp-alpha']}>
        <Routes>
          <Route path="/projets/:slug" element={<ProjectDetailPage />} />
        </Routes>
      </MemoryRouter>,
    )

    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: 'ERP Alpha' })).toBeInTheDocument()
    })

    expect(fetchPublicProjectBySlug).toHaveBeenCalledWith('erp-alpha')
    expect(screen.getByText('Répartition des tâches et suivi')).toBeInTheDocument()
    expect(screen.getByText('Contexte')).toBeInTheDocument()
    expect(screen.getByText('Répartition des tâches')).toBeInTheDocument()
    expect(screen.getByText('Spring Boot')).toBeInTheDocument()
    expect(screen.getByText('React')).toBeInTheDocument()
    expect(screen.getByText(fr.projects.privateRepo)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: fr.projects.liveDemo })).toHaveAttribute(
      'href',
      'https://demo.example.com',
    )
    expect(screen.getByText(/flowchart LR/)).toBeInTheDocument()
  })

  it('renders 404 state when the slug is missing or unpublished', async () => {
    vi.mocked(fetchPublicProjectBySlug).mockResolvedValueOnce(null)

    render(
      <MemoryRouter initialEntries={['/projets/unknown-draft']}>
        <Routes>
          <Route path="/projets/:slug" element={<ProjectDetailPage />} />
        </Routes>
      </MemoryRouter>,
    )

    await waitFor(() => {
      expect(screen.getByText(fr.projects.detail.notFoundTitle)).toBeInTheDocument()
    })

    expect(screen.getByText(fr.projects.detail.notFoundDescription)).toBeInTheDocument()
  })
})
