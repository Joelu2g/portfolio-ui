import { createContext, useContext } from 'react'
import type { PublicPortfolioData } from '../types/portfolio'

export const EMPTY_PORTFOLIO_DATA: PublicPortfolioData = {
  profile: null,
  socialLinks: [],
  projects: [],
  experiences: [],
  educations: [],
  skills: [],
}

export interface PortfolioContextValue {
  data: PublicPortfolioData
  loading: boolean
  error: boolean
  refresh: () => Promise<void>
}

export const PortfolioContext = createContext<PortfolioContextValue | undefined>(undefined)

export function usePortfolio(): PortfolioContextValue {
  const context = useContext(PortfolioContext)
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider')
  }
  return context
}
