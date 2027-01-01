import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import i18n from '../../../i18n'
import en from '../../../i18n/locales/en.json'
import fr from '../../../i18n/locales/fr.json'
import type { Profile, Skill, SocialLink } from '../../../types/portfolio'
import { HeroSection } from '../HeroSection'

const SAMPLE_PROFILE: Profile = {
  id: 1,
  fullName: 'Ada Lovelace',
  titleFr: 'Ingénieure Full-Stack & IA',
  titleEn: 'Full-Stack & AI Engineer',
  bioFr: 'Biographie de démonstration en français.',
  bioEn: 'Sample biography in English.',
  location: 'Dschang, Cameroun',
  availabilityStatus: 'OPEN_TO_OPPORTUNITIES',
  heroImageUrl: 'https://res.cloudinary.com/demo/image/upload/hero.jpg',
  cvUrlFr: 'https://res.cloudinary.com/demo/raw/upload/cv_fr.pdf',
  cvUrlEn: 'https://res.cloudinary.com/demo/raw/upload/cv_en.pdf',
  emailPublic: 'contact@example.com',
  updatedAt: '2026-01-01T00:00:00Z',
}

const SAMPLE_SOCIAL_LINKS: SocialLink[] = [
  { id: 1, platform: 'GitHub', url: 'https://github.com/example', icon: 'github', visible: true, displayOrder: 1 },
  { id: 2, platform: 'LinkedIn', url: 'https://linkedin.com/in/example', icon: 'linkedin', visible: true, displayOrder: 2 },
  { id: 3, platform: 'Hidden', url: 'https://hidden.example.com', icon: 'globe', visible: false, displayOrder: 3 },
]

const SAMPLE_SKILLS: Skill[] = [
  { id: 1, name: 'Spring Boot', category: 'BACKEND', displayOrder: 1, visible: true },
  { id: 2, name: 'React', category: 'FRONTEND', displayOrder: 2, visible: true },
]

describe('HeroSection', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('fr')
  })

  it('renders localized FR profile, background photo, visible social links, stack pills, and FR CV link', () => {
    const { container } = render(
      <MemoryRouter>
        <HeroSection
          profile={SAMPLE_PROFILE}
          socialLinks={SAMPLE_SOCIAL_LINKS}
          projects={[]}
          skills={SAMPLE_SKILLS}
          experiencesCount={3}
          lang="fr"
        />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: SAMPLE_PROFILE.fullName })).toBeInTheDocument()
    expect(screen.getByText(SAMPLE_PROFILE.titleFr)).toBeInTheDocument()
    expect(screen.getByText(SAMPLE_PROFILE.location!)).toBeInTheDocument()
    expect(screen.getByText(fr.availability.OPEN_TO_OPPORTUNITIES)).toBeInTheDocument()

    const cvLink = screen.getByRole('link', { name: fr.hero.downloadCv })
    expect(cvLink).toHaveAttribute('href', SAMPLE_PROFILE.cvUrlFr)

    expect(screen.getByRole('link', { name: fr.hero.ctaProjects })).toHaveAttribute('href', '/#projects')
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/example')
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://linkedin.com/in/example')
    expect(screen.queryByRole('link', { name: 'Hidden' })).not.toBeInTheDocument()
    expect(screen.getByText('Spring Boot')).toBeInTheDocument()

    const bgImage = container.querySelector('img[aria-hidden="true"]')
    expect(bgImage).toHaveAttribute('src', SAMPLE_PROFILE.heroImageUrl)
  })

  it('switches title, availability, and CV download URL to EN when English is active', async () => {
    await i18n.changeLanguage('en')

    render(
      <MemoryRouter>
        <HeroSection
          profile={SAMPLE_PROFILE}
          socialLinks={SAMPLE_SOCIAL_LINKS}
          projects={[]}
          skills={SAMPLE_SKILLS}
          experiencesCount={2}
          lang="en"
        />
      </MemoryRouter>,
    )

    expect(screen.getByText(SAMPLE_PROFILE.titleEn)).toBeInTheDocument()
    expect(screen.getByText(en.availability.OPEN_TO_OPPORTUNITIES)).toBeInTheDocument()

    const cvLink = screen.getByRole('link', { name: en.hero.downloadCv })
    expect(cvLink).toHaveAttribute('href', SAMPLE_PROFILE.cvUrlEn)
  })

  it('falls back to the available CV URL when only one language is uploaded and hides button when none exists', async () => {
    const onlyFrCv: Profile = { ...SAMPLE_PROFILE, cvUrlEn: null }
    await i18n.changeLanguage('en')

    const { rerender } = render(
      <MemoryRouter>
        <HeroSection
          profile={onlyFrCv}
          socialLinks={[]}
          projects={[]}
          skills={[]}
          experiencesCount={0}
          lang="en"
        />
      </MemoryRouter>,
    )

    expect(screen.getByRole('link', { name: en.hero.downloadCv })).toHaveAttribute(
      'href',
      SAMPLE_PROFILE.cvUrlFr,
    )

    const noCv: Profile = { ...SAMPLE_PROFILE, cvUrlFr: null, cvUrlEn: null }
    rerender(
      <MemoryRouter>
        <HeroSection
          profile={noCv}
          socialLinks={[]}
          projects={[]}
          skills={[]}
          experiencesCount={0}
          lang="en"
        />
      </MemoryRouter>,
    )

    expect(screen.queryByRole('link', { name: en.hero.downloadCv })).not.toBeInTheDocument()
  })

  it('applies responsive mobile-to-desktop grid and wrapping CTA layout classes', () => {
    const { container } = render(
      <MemoryRouter>
        <HeroSection
          profile={SAMPLE_PROFILE}
          socialLinks={SAMPLE_SOCIAL_LINKS}
          projects={[]}
          skills={SAMPLE_SKILLS}
          experiencesCount={1}
          lang="fr"
        />
      </MemoryRouter>,
    )

    const section = container.querySelector('section')
    expect(section).toHaveClass('bg-petrol-600')
    expect(container.querySelector('.lg\\:grid-cols-12')).toBeInTheDocument()
    expect(container.querySelector('.grid-cols-2.lg\\:grid-cols-4')).toBeInTheDocument()
  })

  it('renders a clean setup state when profile is not configured yet', () => {
    render(
      <MemoryRouter>
        <HeroSection
          profile={null}
          socialLinks={[]}
          projects={[]}
          skills={[]}
          experiencesCount={0}
          lang="fr"
        />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: fr.hero.emptyTitle })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: fr.common.configureInAdmin })).toHaveAttribute(
      'href',
      '/admin/login',
    )
  })
})
