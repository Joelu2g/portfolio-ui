import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Footer } from '../components/Footer'
import { Navbar } from '../components/Navbar'
import { PortfolioProvider } from '../context/PortfolioContext'

export function PublicLayout() {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      return
    }
    const id = hash.replace(/^#/, '')
    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }, [hash])

  return (
    <PortfolioProvider>
      <div className="flex min-h-svh flex-col bg-canvas-light text-ink-light transition-colors dark:bg-canvas-dark dark:text-ink-dark">
        <Navbar />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
    </PortfolioProvider>
  )
}
