import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import i18n from '../../../i18n'
import en from '../../../i18n/locales/en.json'
import fr from '../../../i18n/locales/fr.json'
import type { Education, Experience, Profile, Skill } from '../../../types/portfolio'
import { AboutSection } from '../AboutSection'

const SAMPLE_PROFILE: Profile = {
  id: 1,
  fullName: 'Ada Lovelace',
  titleFr: 'Analyste Développeur Full-Stack',
  titleEn: 'Full-Stack Software Analyst & Developer',
  bioFr: 'Paragraphe 1 en français.\n\nParagraphe 2 orienté qualité et IA.',
  bioEn: 'Paragraph 1 in English.\n\nParagraph 2 focused on quality and AI.',
  location: 'Dschang, Cameroun',
  availabilityStatus: 'OPEN_TO_OPPORTUNITIES',
  heroImageUrl: null,
  cvUrlFr: null,
  cvUrlEn: null,
  emailPublic: 'contact@example.com',
  updatedAt: '2026-01-01T00:00:00Z',
}

const SAMPLE_EXPERIENCES: Experience[] = [
  {
    id: 1,
    organization: 'Uni2Grow Cameroun',
    roleFr: 'Analyste Développeur Full-Stack',
    roleEn: 'Full-Stack Software Analyst & Developer',
    startDate: '2025-10-01',
    endDate: null,
    current: true,
    descriptionFr: null,
    descriptionEn: null,
    type: 'CONTRACT',
    visible: true,
    displayOrder: 1,
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-01-01T00:00:00Z',
  },
]

const SAMPLE_EDUCATIONS: Education[] = [
  {
    id: 1,
    institution: 'Université de Dschang',
    degreeFr: 'Master 1 Informatique (IA)',
    degreeEn: 'Master 1 Computer Science (AI)',
    startDate: '2025-10-01',
    endDate: null,
    detailsFr: null,
    detailsEn: null,
    visible: true,
    displayOrder: 1,
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-01-01T00:00:00Z',
  },
]

const SAMPLE_SKILLS: Skill[] = [
  { id: 1, name: 'Java', category: 'BACKEND', displayOrder: 1, visible: true },
  { id: 2, name: 'React', category: 'FRONTEND', displayOrder: 1, visible: true },
]

describe('AboutSection', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('fr')
  })

  it('renders bilingual biography paragraphs, engineering pillars, and factual landmarks in FR', () => {
    render(
      <MemoryRouter>
        <AboutSection
          profile={SAMPLE_PROFILE}
          experiences={SAMPLE_EXPERIENCES}
          educations={SAMPLE_EDUCATIONS}
          skills={SAMPLE_SKILLS}
          lang="fr"
        />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: fr.about.title })).toBeInTheDocument()
    expect(screen.getByText('Paragraphe 1 en français.')).toBeInTheDocument()
    expect(screen.getByText('Paragraphe 2 orienté qualité et IA.')).toBeInTheDocument()
    expect(screen.getByText(fr.about.pillars.analysis.title)).toBeInTheDocument()
    expect(screen.getByText(fr.about.pillars.quality.title)).toBeInTheDocument()
    expect(screen.getByText(fr.about.pillars.ai.title)).toBeInTheDocument()
    expect(screen.getByText(SAMPLE_EXPERIENCES[0].roleFr)).toBeInTheDocument()
    expect(screen.getByText(SAMPLE_EXPERIENCES[0].organization)).toBeInTheDocument()
    expect(screen.getByText(SAMPLE_EDUCATIONS[0].degreeFr)).toBeInTheDocument()
    expect(screen.getByText(fr.availability.OPEN_TO_OPPORTUNITIES)).toBeInTheDocument()
    expect(screen.getByText('2')).toBeInTheDocument()
  })

  it('switches completely to EN when English is active', async () => {
    await i18n.changeLanguage('en')

    render(
      <MemoryRouter>
        <AboutSection
          profile={SAMPLE_PROFILE}
          experiences={SAMPLE_EXPERIENCES}
          educations={SAMPLE_EDUCATIONS}
          skills={SAMPLE_SKILLS}
          lang="en"
        />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: en.about.title })).toBeInTheDocument()
    expect(screen.getByText('Paragraph 1 in English.')).toBeInTheDocument()
    expect(screen.getByText(en.about.pillars.analysis.title)).toBeInTheDocument()
    expect(screen.getByText(en.about.pillars.quality.title)).toBeInTheDocument()
    expect(screen.getByText(en.about.pillars.ai.title)).toBeInTheDocument()
    expect(screen.getByText(SAMPLE_EXPERIENCES[0].roleEn)).toBeInTheDocument()
    expect(screen.getByText(SAMPLE_EDUCATIONS[0].degreeEn)).toBeInTheDocument()
    expect(screen.getByText(en.availability.OPEN_TO_OPPORTUNITIES)).toBeInTheDocument()
  })

  it('renders an empty configuration state when biography is missing', () => {
    render(
      <MemoryRouter>
        <AboutSection profile={null} experiences={[]} educations={[]} skills={[]} lang="fr" />
      </MemoryRouter>,
    )

    expect(screen.getByText(fr.about.empty)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: fr.common.configureInAdmin })).toHaveAttribute(
      'href',
      '/admin/login',
    )
  })
})
