import type {
  MediaUploadResponse,
  Project,
  ProjectOrderItem,
  ProjectRequest,
  Skill,
} from '../types/portfolio'
import api from './api'

export async function fetchAdminProjects(): Promise<Project[]> {
  const { data } = await api.get<Project[]>('/admin/projects')
  return Array.isArray(data) ? data : []
}

export async function createAdminProject(payload: ProjectRequest): Promise<Project> {
  const { data } = await api.post<Project>('/admin/projects', payload)
  return data
}

export async function updateAdminProject(id: number, payload: ProjectRequest): Promise<Project> {
  const { data } = await api.put<Project>(`/admin/projects/${id}`, payload)
  return data
}

export async function deleteAdminProject(id: number): Promise<void> {
  await api.delete(`/admin/projects/${id}`)
}

export async function setAdminProjectPublished(id: number, published: boolean): Promise<Project> {
  const { data } = await api.patch<Project>(`/admin/projects/${id}/publish`, { published })
  return data
}

export async function setAdminProjectFeatured(id: number, featured: boolean): Promise<Project> {
  const { data } = await api.patch<Project>(`/admin/projects/${id}/featured`, { featured })
  return data
}

export async function reorderAdminProjects(items: ProjectOrderItem[]): Promise<Project[]> {
  const { data } = await api.patch<Project[]>('/admin/projects/reorder', { items })
  return Array.isArray(data) ? data : []
}

export async function uploadAdminImage(file: File): Promise<MediaUploadResponse> {
  const formData = new FormData()
  formData.append('file', file)
  const { data } = await api.post<MediaUploadResponse>('/admin/media/image', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}

export async function uploadAdminProjectCoverImage(id: number, file: File): Promise<Project> {
  const formData = new FormData()
  formData.append('file', file)
  const { data } = await api.post<Project>(`/admin/projects/${id}/image`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}

export async function fetchAdminSkills(): Promise<Skill[]> {
  try {
    const { data } = await api.get<Skill[]>('/admin/skills')
    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}
