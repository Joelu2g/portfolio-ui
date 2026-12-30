import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

export function AdminDashboardPage() {
  const { t } = useTranslation()

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-border-light bg-surface-light p-6 dark:border-border-dark dark:bg-surface-dark sm:p-8">
        <p className="font-mono text-xs font-semibold tracking-wider text-petrol-600 uppercase dark:text-emerald-accent">
          {t('admin.badge')}
        </p>
        <h1 className="mt-2 text-2xl font-bold text-slate-900 dark:text-slate-50">
          {t('admin.dashboardTitle')}
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          {t('admin.dashboardSubtitle')}
        </p>
        <div className="mt-6">
          <Link
            to="/admin/login"
            className="inline-flex items-center rounded-lg border border-border-light px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-petrol-600 hover:text-petrol-600 dark:border-border-dark dark:text-slate-300 dark:hover:border-emerald-accent dark:hover:text-emerald-accent"
          >
            {t('admin.logout')}
          </Link>
        </div>
      </div>
    </div>
  )
}
