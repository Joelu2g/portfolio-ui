import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { logoutAdmin } from '../../services/authService'

export function AdminDashboardPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()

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
    </div>
  )
}
