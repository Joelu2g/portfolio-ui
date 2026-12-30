import { Outlet } from 'react-router-dom'
import { Footer } from '../components/Footer'
import { Navbar } from '../components/Navbar'

export function PublicLayout() {
  return (
    <div className="flex min-h-svh flex-col bg-canvas-light text-slate-900 transition-colors dark:bg-canvas-dark dark:text-slate-100">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
