import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRightIcon, FolderCodeIcon } from '../../components/Icons'
import { fetchCurrentAdmin, logoutAdmin } from '../../services/authService'
import type { UserAdmin } from '../../types/portfolio'

export function AdminDashboardPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [admin, setAdmin] = useState<UserAdmin | null>(null)

  useEffect(() => {
    let active = true
    void fetchCurrentAdmin()
      .then((current) => {
        if (active) {
          setAdmin(current)
        }
      })
      .catch(() => {
        // 401 is handled automatically by the Axios interceptor + ProtectedRoute
      })

    return () => {
      active = false
    }
  }, [])

  const handleLogout = async () => {
    await logoutAdmin()
    void navigate('/admin/login', { replace: true })
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-border-light bg-surface-light p-6 dark:border-border-dark dark:bg-surface-dark sm:p-8">
        <p className="font-mono text-xs font-semibold tracking-wider text-petrol-600 uppercase dark:text-emerald-accent">
          {t('admin.badge')}
        </p>
        <h1 className="mt-2 text-2xl font-bold text-ink-light dark:text-ink-dark">
          {t('admin.dashboardTitle')}
        </h1>
        <p className="mt-2 text-sm text-muted-light dark:text-muted-dark">
          {t('admin.dashboardSubtitle')}
        </p>
        {admin && (
          <p className="mt-3 font-mono text-xs text-petrol-600 dark:text-emerald-accent">
            {admin.email} · {admin.role}
          </p>
        )}
        <div className="mt-6">
          <button
            type="button"
            onClick={() => void handleLogout()}
            className="inline-flex items-center rounded-full border border-border-light bg-canvas-light px-4 py-2 text-sm font-medium text-ink-light transition-colors hover:border-petrol-600 hover:text-petrol-600 dark:border-border-dark dark:bg-subtle-dark dark:text-ink-dark dark:hover:border-emerald-accent dark:hover:text-emerald-accent"
          >
            {t('admin.logout')}
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div className="card-float animate-reveal group flex flex-col rounded-2xl border border-petrol-300/65 bg-gradient-to-br from-white via-petrol-50/80 to-emerald-accent-soft/25 p-6 hover:border-petrol-600 dark:border-petrol-600/50 dark:from-surface-dark dark:via-petrol-900/60 dark:to-subtle-dark dark:hover:border-emerald-accent">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-petrol-600 text-white transition-transform duration-300 group-hover:scale-110 group-hover:bg-emerald-accent dark:bg-emerald-accent/20 dark:text-emerald-accent dark:group-hover:bg-emerald-accent dark:group-hover:text-petrol-900">
            <FolderCodeIcon className="h-5 w-5" />
          </span>
          <h2 className="mt-4 text-base font-bold text-ink-light dark:text-ink-dark">
            {t('admin.dashboard.manageProjectsTitle')}
          </h2>
          <p className="mt-1.5 flex-1 text-xs leading-relaxed text-muted-light dark:text-muted-dark">
            {t('admin.dashboard.manageProjectsDescription')}
          </p>
          <Link
            to="/admin/projects"
            className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-petrol-600 transition-colors hover:text-petrol-700 dark:text-emerald-accent dark:hover:text-emerald-accent-hover"
          >
            <span>{t('admin.dashboard.manageProjectsCta')}</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  )
}
