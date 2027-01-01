import axios from 'axios'
import type {
  ContactMessageRequest,
  Education,
  Experience,
  Project,
  ProjectCategory,
  PublicPortfolioData,
  PublicProfileResponse,
  Skill,
} from '../types/portfolio'
import api from './api'

async function fetchPublicProfile(): Promise<PublicProfileResponse | null> {
  try {
    const { data } = await api.get<PublicProfileResponse | null>('/public/profile')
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
  const [publicProfile, projects, experiences, educations, skills] = await Promise.all([
    fetchPublicProfile(),
    fetchCollection<Project>('/public/projects'),
    fetchCollection<Experience>('/public/experiences'),
    fetchCollection<Education>('/public/educations'),
    fetchCollection<Skill>('/public/skills'),
  ])

  const socialLinks = Array.isArray(publicProfile?.socialLinks) ? publicProfile.socialLinks : []

  return {
    profile: publicProfile,
    socialLinks,
    projects,
    experiences,
    educations,
    skills,
  }
}

export async function fetchPublicProjects(params?: {
  category?: ProjectCategory
  featured?: boolean
  q?: string
}): Promise<Project[]> {
  const { data } = await api.get<Project[]>('/public/projects', { params })
  return Array.isArray(data) ? data : []
}

export async function fetchPublicProjectBySlug(slug: string): Promise<Project | null> {
  try {
    const { data } = await api.get<Project>(`/public/projects/${encodeURIComponent(slug)}`)
    return data ?? null
  } catch (error: unknown) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return null
    }
    throw error
  }
}

export async function submitContactMessage(payload: ContactMessageRequest): Promise<void> {
  await api.post('/public/contact', payload)
}
