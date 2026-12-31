import axios from 'axios'
import type {
  ContactMessageRequest,
  Education,
  Experience,
  Profile,
  Project,
  PublicPortfolioData,
  Skill,
  SocialLink,
} from '../types/portfolio'
import api from './api'

async function fetchProfile(): Promise<Profile | null> {
  try {
    const { data } = await api.get<Profile | null>('/public/profile')
    return data ?? null
  } catch (error: unknown) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return null
    }
    throw error
  }
}

async function fetchCollection<T>(endpoint: string): Promise<T[]> {
  try {
    const { data } = await api.get<T[]>(endpoint)
    return Array.isArray(data) ? data : []
  } catch (error: unknown) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return []
    }
    throw error
  }
}

export async function fetchPublicPortfolio(): Promise<PublicPortfolioData> {
  const [profile, socialLinks, projects, experiences, educations, skills] = await Promise.all([
    fetchProfile(),
    fetchCollection<SocialLink>('/public/social-links'),
    fetchCollection<Project>('/public/projects'),
    fetchCollection<Experience>('/public/experiences'),
    fetchCollection<Education>('/public/educations'),
    fetchCollection<Skill>('/public/skills'),
  ])

  return {
    profile,
    socialLinks,
    projects,
    experiences,
    educations,
    skills,
  }
}

export async function submitContactMessage(payload: ContactMessageRequest): Promise<void> {
  await api.post('/public/contact', payload)
}
