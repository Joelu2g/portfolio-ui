import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { ArrowLeftIcon } from '../components/Icons'

export function NotFoundPage() {
  const { t } = useTranslation()

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <span className="font-mono text-sm font-semibold text-emerald-accent">
        {t('notFound.code')}
      </span>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink-light dark:text-ink-dark">
        {t('notFound.title')}
      </h1>
      <p className="mt-3 text-sm text-muted-light dark:text-muted-dark">
        {t('notFound.description')}
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-petrol-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-petrol-700"
      >
        <ArrowLeftIcon className="h-4 w-4" />
        <span>{t('notFound.backHome')}</span>
      </Link>
    </div>
  )
}
