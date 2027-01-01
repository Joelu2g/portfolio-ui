export type Language = 'fr' | 'en'

export type Role = 'ADMIN'

export type AvailabilityStatus =
  | 'OPEN_TO_OPPORTUNITIES'
  | 'AVAILABLE'
  | 'BUSY'
  | 'UNAVAILABLE'

export type ProjectCategory =
  | 'PROFESSIONAL'
  | 'OPEN_SOURCE_HEALTH'
  | 'DATA_AI'
  | 'CONCEPTS_ANALYSIS'
  | 'ACADEMIC'

export type ProjectStatus =
  | 'IN_PRODUCTION'
  | 'ONLINE'
  | 'IN_PROGRESS'
  | 'IN_ANALYSIS'
  | 'OPEN_SOURCE'
  | 'COMPLETED'
  | 'CONCEPT'

export type ExperienceType =
  | 'FULL_TIME'
  | 'CONTRACT'
  | 'INTERNSHIP'
  | 'FIELD_MISSION'
  | 'FREELANCE'

export type SkillCategory =
  | 'BACKEND'
  | 'FRONTEND'
  | 'DATABASE'
  | 'INTEGRATIONS_AI'
  | 'TESTING_QUALITY'
  | 'TOOLS'

export type AnalyticsEventType =
  | 'PAGE_VIEW'
  | 'PROJECT_VIEW'
  | 'CV_DOWNLOAD_FR'
  | 'CV_DOWNLOAD_EN'
  | 'CONTACT_SUBMIT'

export interface UserAdmin {
  id: number
  email: string
  role: Role
  createdAt: string
  updatedAt: string
}

export interface Profile {
  id: number
  fullName: string
  titleFr: string
  titleEn: string
  bioFr: string | null
  bioEn: string | null
  location: string | null
  availabilityStatus: AvailabilityStatus | string | null
  heroImageUrl: string | null
  cvUrlFr: string | null
  cvUrlEn: string | null
  emailPublic: string
  updatedAt: string
}

export interface ProfileUpdateRequest {
  fullName: string
  titleFr: string
  titleEn: string
  bioFr?: string | null
  bioEn?: string | null
  location?: string | null
  availabilityStatus?: AvailabilityStatus | string | null
  heroImageUrl?: string | null
  cvUrlFr?: string | null
  cvUrlEn?: string | null
  emailPublic: string
}

export interface SocialLink {
  id: number
  platform: string
  url: string
  icon: string | null
  visible: boolean
  displayOrder: number
}

export interface SocialLinkRequest {
  platform: string
  url: string
  icon?: string | null
  visible: boolean
  displayOrder: number
}

export interface Skill {
  id: number
  name: string
  category: SkillCategory
  displayOrder: number
  visible: boolean
}

export interface SkillRequest {
  name: string
  category: SkillCategory
  displayOrder: number
  visible: boolean
}

export interface Project {
  id: number
  slug: string
  titleFr: string
  titleEn: string
  summaryFr: string
  summaryEn: string
  descriptionFr: string | null
  descriptionEn: string | null
  category: ProjectCategory
  status: ProjectStatus
  roleFr: string | null
  roleEn: string | null
  techStack: string | null
  githubUrl: string | null
  liveUrl: string | null
  imageUrl: string | null
  architectureDiagram: string | null
  featured: boolean
  published: boolean
  displayOrder: number
  skills: Skill[]
  createdAt: string
  updatedAt: string
}

export interface ProjectRequest {
  slug: string
  titleFr: string
  titleEn: string
  summaryFr: string
  summaryEn: string
  descriptionFr?: string | null
  descriptionEn?: string | null
  category: ProjectCategory
  status: ProjectStatus
  roleFr?: string | null
  roleEn?: string | null
  techStack?: string | null
  githubUrl?: string | null
  liveUrl?: string | null
  imageUrl?: string | null
  architectureDiagram?: string | null
  featured: boolean
  published: boolean
  displayOrder: number
  skillIds?: number[]
}

export interface ProjectOrderItem {
  id: number
  displayOrder: number
}

export interface ProjectReorderRequest {
  items: ProjectOrderItem[]
}

export interface Experience {
  id: number
  organization: string
  roleFr: string
  roleEn: string
  startDate: string
  endDate: string | null
  current: boolean
  descriptionFr: string | null
  descriptionEn: string | null
  type: ExperienceType
  visible: boolean
  displayOrder: number
  createdAt: string
  updatedAt: string
}

export interface ExperienceRequest {
  organization: string
  roleFr: string
  roleEn: string
  startDate: string
  endDate?: string | null
  current: boolean
  descriptionFr?: string | null
  descriptionEn?: string | null
  type: ExperienceType
  visible: boolean
  displayOrder: number
}

export interface Education {
  id: number
  institution: string
  degreeFr: string
  degreeEn: string
  startDate: string
  endDate: string | null
  detailsFr: string | null
  detailsEn: string | null
  visible: boolean
  displayOrder: number
  createdAt: string
  updatedAt: string
}

export interface EducationRequest {
  institution: string
  degreeFr: string
  degreeEn: string
  startDate: string
  endDate?: string | null
  detailsFr?: string | null
  detailsEn?: string | null
  visible: boolean
  displayOrder: number
}

export interface ContactMessage {
  id: number
  senderName: string
  senderEmail: string
  subject: string
  message: string
  read: boolean
  archived: boolean
  createdAt: string
}

export interface ContactMessageRequest {
  senderName: string
  senderEmail: string
  subject: string
  message: string
}

export interface AnalyticsEvent {
  id: number
  eventType: AnalyticsEventType
  pagePath: string | null
  projectId: number | null
  createdAt: string
}

export interface AuthLoginRequest {
  email: string
  password: string
}

export interface AuthLoginResponse {
  token: string
  refreshToken?: string
  tokenType?: string
  expiresIn?: number
  refreshExpiresIn?: number
  email?: string
  role?: Role
}

export interface RefreshTokenRequest {
  refreshToken?: string
}

export interface ChangePasswordRequest {
  currentPassword: string
  newPassword: string
}

export interface DashboardStats {
  totalViews: number
  publishedProjects: number
  featuredProjects: number
  cvDownloadsFr: number
  cvDownloadsEn: number
  unreadMessages: number
}

export interface PublicProfileResponse extends Profile {
  socialLinks: SocialLink[]
}

export interface MediaUploadResponse {
  url: string
  publicId: string
  contentType: string
  size: number
  lang?: Language
}

export interface PublicPortfolioData {
  profile: Profile | null
  socialLinks: SocialLink[]
  projects: Project[]
  experiences: Experience[]
  educations: Education[]
  skills: Skill[]
}
