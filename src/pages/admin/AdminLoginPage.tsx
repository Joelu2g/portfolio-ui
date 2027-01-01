import axios from 'axios'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { ArrowLeftIcon, EyeIcon, EyeOffIcon, LockIcon } from '../../components/Icons'
import { hasAuthToken } from '../../services/api'
import { loginAdmin } from '../../services/authService'

export function AdminLoginPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  if (hasAuthToken()) {
    return <Navigate to="/admin/dashboard" replace />
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitting(true)
    setErrorMessage(null)

    try {
      await loginAdmin({ email: email.trim(), password })
      void navigate('/admin/dashboard', { replace: true })
    } catch (error: unknown) {
      if (axios.isAxiosError<{ message?: string }>(error) && error.response?.data?.message) {
        setErrorMessage(error.response.data.message)
      } else {
        setErrorMessage(t('admin.loginError'))
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6">
      <div className="w-full max-w-md rounded-2xl border border-border-light bg-surface-light p-6 shadow-xs transition-colors dark:border-border-dark dark:bg-surface-dark sm:p-8">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-petrol-600 text-white">
          <LockIcon className="h-5 w-5" />
        </div>

        <h1 className="mt-4 text-2xl font-bold tracking-tight text-ink-light dark:text-ink-dark">
          {t('admin.loginTitle')}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-light dark:text-muted-dark">
          {t('admin.loginSubtitle')}
        </p>

        <form onSubmit={(event) => void handleSubmit(event)} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-xs font-semibold tracking-wide text-ink-light uppercase dark:text-ink-dark"
            >
              {t('admin.emailLabel')}
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder={t('admin.emailPlaceholder')}
              className="mt-1.5 block w-full rounded-xl border border-border-light bg-canvas-light px-3.5 py-2.5 text-sm text-ink-light placeholder:text-muted-light/70 focus:border-petrol-600 focus:outline-none dark:border-border-dark dark:bg-canvas-dark dark:text-ink-dark dark:placeholder:text-muted-dark/70 dark:focus:border-emerald-accent"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-semibold tracking-wide text-ink-light uppercase dark:text-ink-dark"
            >
              {t('admin.passwordLabel')}
            </label>
            <div className="relative mt-1.5">
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder={t('admin.passwordPlaceholder')}
                className="block w-full rounded-xl border border-border-light bg-canvas-light py-2.5 pr-11 pl-3.5 text-sm text-ink-light placeholder:text-muted-light/70 focus:border-petrol-600 focus:outline-none dark:border-border-dark dark:bg-canvas-dark dark:text-ink-dark dark:placeholder:text-muted-dark/70 dark:focus:border-emerald-accent"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? t('admin.hidePassword') : t('admin.showPassword')}
                title={showPassword ? t('admin.hidePassword') : t('admin.showPassword')}
                aria-pressed={showPassword}
                className="absolute inset-y-0 right-0 inline-flex items-center justify-center px-3 text-muted-light transition-colors hover:text-petrol-600 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-emerald-accent dark:text-muted-dark dark:hover:text-emerald-accent"
              >
                {showPassword ? <EyeOffIcon className="h-4 w-4" /> : <EyeIcon className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {errorMessage && (
            <p
              role="alert"
              className="rounded-xl border border-red-400/40 bg-red-500/10 px-3.5 py-2.5 text-xs leading-relaxed text-red-700 dark:text-red-300"
            >
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-petrol-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-petrol-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-accent disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? t('admin.submitting') : t('admin.submit')}
          </button>
        </form>

        <div className="mt-6 border-t border-border-light pt-5 dark:border-border-dark">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-light transition-colors hover:text-petrol-600 dark:text-muted-dark dark:hover:text-emerald-accent"
          >
            <ArrowLeftIcon className="h-3.5 w-3.5" />
            <span>{t('admin.backToPortfolio')}</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
