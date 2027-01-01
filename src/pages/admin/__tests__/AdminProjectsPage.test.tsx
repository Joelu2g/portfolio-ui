import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import i18n from '../../../i18n'
import fr from '../../../i18n/locales/fr.json'
import {
  createAdminProject,
  deleteAdminProject,
  fetchAdminProjects,
  fetchAdminSkills,
  setAdminProjectFeatured,
  setAdminProjectPublished,
} from '../../../services/adminProjectService'
import type { Project, Skill } from '../../../types/portfolio'
import { AdminProjectsPage } from '../AdminProjectsPage'

vi.mock('../../../services/adminProjectService', () => ({
  fetchAdminProjects: vi.fn(),
  fetchAdminSkills: vi.fn(),
  createAdminProject: vi.fn(),
  updateAdminProject: vi.fn(),
  deleteAdminProject: vi.fn(),
  setAdminProjectPublished: vi.fn(),
  setAdminProjectFeatured: vi.fn(),
  reorderAdminProjects: vi.fn(),
  uploadAdminImage: vi.fn(),
}))

const SKILLS: Skill[] = [
  { id: 1, name: 'Java', category: 'BACKEND', displayOrder: 0, visible: true },
  { id: 2, name: 'React', category: 'FRONTEND', displayOrder: 1, visible: true },
]

const PROJECTS: Project[] = [
  {
    id: 1,
    slug: 'published-app',
    titleFr: 'Application Publiée',
    titleEn: 'Published App',
    summaryFr: 'Résumé FR',
    summaryEn: 'Summary EN',
    descriptionFr: null,
    descriptionEn: null,
    category: 'PROFESSIONAL',
    status: 'IN_PRODUCTION',
    roleFr: null,
    roleEn: null,
    techStack: 'Java',
    githubUrl: null,
    liveUrl: null,
    imageUrl: null,
    architectureDiagram: null,
    featured: true,
    published: true,
    displayOrder: 0,
    skills: [SKILLS[0]],
    createdAt: '2026-01-01T00:00:00',
    updatedAt: '2026-01-01T00:00:00',
  },
  {
    id: 2,
    slug: 'draft-app',
    titleFr: 'Projet Brouillon',
    titleEn: 'Draft Project',
    summaryFr: 'Résumé brouillon',
    summaryEn: 'Draft summary',
    descriptionFr: null,
    descriptionEn: null,
    category: 'CONCEPTS_ANALYSIS',
    status: 'IN_ANALYSIS',
    roleFr: null,
    roleEn: null,
    techStack: 'React',
    githubUrl: null,
    liveUrl: null,
    imageUrl: null,
    architectureDiagram: null,
    featured: false,
    published: false,
    displayOrder: 1,
    skills: [],
    createdAt: '2026-01-02T00:00:00',
    updatedAt: '2026-01-02T00:00:00',
  },
]

describe('AdminProjectsPage', () => {
  beforeEach(async () => {
    vi.clearAllMocks()
    await i18n.changeLanguage('fr')
    vi.mocked(fetchAdminProjects).mockResolvedValue(PROJECTS)
    vi.mocked(fetchAdminSkills).mockResolvedValue(SKILLS)
  })

  it('filters projects by All / Published / Drafts and supports quick publish and featured toggles', async () => {
    const user = userEvent.setup()
    vi.mocked(setAdminProjectPublished).mockResolvedValueOnce({ ...PROJECTS[1], published: true })
    vi.mocked(setAdminProjectFeatured).mockResolvedValueOnce({ ...PROJECTS[1], featured: true })

    render(
      <MemoryRouter>
        <AdminProjectsPage />
      </MemoryRouter>,
    )

    await waitFor(() => {
      expect(screen.getByText('Application Publiée')).toBeInTheDocument()
      expect(screen.getByText('Projet Brouillon')).toBeInTheDocument()
    })

    // Filter to drafts only
    await user.click(
      screen.getByRole('tab', { name: new RegExp(fr.admin.projects.filters.drafts) }),
    )
    expect(screen.queryByText('Application Publiée')).not.toBeInTheDocument()
    expect(screen.getByText('Projet Brouillon')).toBeInTheDocument()

    // Toggle publish on draft
    await user.click(
      screen.getByRole('button', {
        name: `${fr.admin.projects.actions.togglePublish}: Projet Brouillon`,
      }),
    )
    expect(setAdminProjectPublished).toHaveBeenCalledWith(2, true)

    // Switch back to All and toggle featured
    await user.click(screen.getByRole('tab', { name: new RegExp(fr.admin.projects.filters.all) }))
    await user.click(
      screen.getByRole('button', {
        name: `${fr.admin.projects.actions.toggleFeatured}: Projet Brouillon`,
      }),
    )
    expect(setAdminProjectFeatured).toHaveBeenCalledWith(2, true)
  })

  it('creates a bilingual published project via modal and deletes with confirmation', async () => {
    const user = userEvent.setup()
    const createdProject: Project = {
      ...PROJECTS[0],
      id: 3,
      slug: 'nouveau-projet',
      titleFr: 'Nouveau Projet',
      titleEn: 'New Project',
      summaryFr: 'Résumé nouveau',
      summaryEn: 'New summary',
      published: true,
      featured: false,
      displayOrder: 2,
      skills: [SKILLS[1]],
    }
    vi.mocked(createAdminProject).mockResolvedValueOnce(createdProject)
    vi.mocked(deleteAdminProject).mockResolvedValueOnce(undefined)

    render(
      <MemoryRouter>
        <AdminProjectsPage />
      </MemoryRouter>,
    )

    await waitFor(() => {
      expect(screen.getByText('Application Publiée')).toBeInTheDocument()
    })

    // Open create modal
    await user.click(screen.getByRole('button', { name: fr.admin.projects.addButton }))

    await user.type(screen.getByLabelText(new RegExp(fr.admin.projects.form.titleFrLabel)), 'Nouveau Projet')
    await user.type(screen.getByLabelText(new RegExp(fr.admin.projects.form.summaryFrLabel)), 'Résumé nouveau')

    // Switch to EN tab and fill English required fields
    await user.click(screen.getByRole('tab', { name: fr.admin.projects.form.tabEn }))
    await user.type(screen.getByLabelText(new RegExp(fr.admin.projects.form.titleEnLabel)), 'New Project')
    await user.type(screen.getByLabelText(new RegExp(fr.admin.projects.form.summaryEnLabel)), 'New summary')

    // Select skill and publish checkbox
    await user.click(screen.getByRole('button', { name: 'React' }))
    await user.click(screen.getByLabelText(fr.admin.projects.form.publishedLabel))

    await user.click(screen.getByRole('button', { name: fr.admin.projects.form.save }))

    await waitFor(() => {
      expect(createAdminProject).toHaveBeenCalledWith(
        expect.objectContaining({
          slug: 'nouveau-projet',
          titleFr: 'Nouveau Projet',
          titleEn: 'New Project',
          published: true,
          skillIds: [2],
        }),
      )
      expect(screen.getByText('Nouveau Projet')).toBeInTheDocument()
    })

    // Delete with confirmation
    await user.click(
      screen.getByRole('button', {
        name: `${fr.admin.projects.actions.delete}: Nouveau Projet`,
      }),
    )
    expect(screen.getByText(fr.admin.projects.deleteModal.title)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: fr.admin.projects.deleteModal.confirm }))

    await waitFor(() => {
      expect(deleteAdminProject).toHaveBeenCalledWith(3)
      expect(screen.queryByText('Nouveau Projet')).not.toBeInTheDocument()
    })
  })
})
