import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { fetchPublicPortfolio } from '../services/portfolioService'
import type { PublicPortfolioData } from '../types/portfolio'
import { normalizeLanguage, pickLocalized } from '../utils/portfolio'
import { EMPTY_PORTFOLIO_DATA, PortfolioContext } from './portfolio-context'
import type { PortfolioContextValue } from './portfolio-context'

interface PortfolioProviderProps {
  children: ReactNode
}

export function PortfolioProvider({ children }: PortfolioProviderProps) {
  const { i18n, t } = useTranslation()
  const [data, setData] = useState<PublicPortfolioData>(EMPTY_PORTFOLIO_DATA)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  const refresh = useCallback(async () => {
    setLoading(true)
    setError(false)
    try {
      const portfolio = await fetchPublicPortfolio()
      setData(portfolio)
    } catch {
      setData(EMPTY_PORTFOLIO_DATA)
      setError(true)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void refresh()
  }, [refresh])

  useEffect(() => {
    if (typeof document === 'undefined') {
      return
    }
    const lang = normalizeLanguage(i18n.resolvedLanguage)
    const profile = data.profile
    if (profile?.fullName) {
      const localizedTitle = pickLocalized(profile.titleFr, profile.titleEn, lang)
      document.title = localizedTitle
        ? `${profile.fullName} — ${localizedTitle}`
        : profile.fullName
    } else {
      document.title = t('meta.title')
    }
  }, [data.profile, i18n.resolvedLanguage, t])

  const value = useMemo<PortfolioContextValue>(
    () => ({
      data,
      loading,
      error,
      refresh,
    }),
    [data, loading, error, refresh],
  )

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>
}
