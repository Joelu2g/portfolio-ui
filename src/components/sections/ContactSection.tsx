import { useState } from 'react'
import type { FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard'
import { submitContactMessage } from '../../services/portfolioService'
import type { Profile } from '../../types/portfolio'
import { ArrowRightIcon, CheckIcon, CopyIcon, MailIcon } from '../Icons'

interface ContactSectionProps {
  profile: Profile | null
}

type SubmitState = 'idle' | 'submitting' | 'success' | 'error'

export function ContactSection({ profile }: ContactSectionProps) {
  const { t } = useTranslation()
  const { copied, copy } = useCopyToClipboard()

  const [senderName, setSenderName] = useState('')
  const [senderEmail, setSenderEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [submitState, setSubmitState] = useState<SubmitState>('idle')

  const publicEmail = profile?.emailPublic?.trim() || ''

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitState('submitting')
    try {
      await submitContactMessage({
        senderName: senderName.trim(),
        senderEmail: senderEmail.trim(),
        subject: subject.trim(),
        message: message.trim(),
      })
      setSenderName('')
      setSenderEmail('')
      setSubject('')
      setMessage('')
      setSubmitState('success')
    } catch {
      setSubmitState('error')
    }
  }

  return (
    <section
      id="contact"
      className="card-float-featured animate-reveal scroll-mt-24 rounded-3xl border border-emerald-accent/35 bg-gradient-to-br from-petrol-600 via-petrol-700 to-petrol-900 px-6 py-10 text-white dark:border-emerald-accent/30 dark:from-petrol-900 dark:via-surface-dark dark:to-canvas-dark sm:px-10 sm:py-12"
    >
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs font-semibold tracking-wider text-emerald-accent uppercase">
            {t('contact.eyebrow')}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {t('contact.title')}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-petrol-100 dark:text-muted-dark">
            {t('contact.subtitle')}
          </p>

          {publicEmail && (
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${publicEmail}`}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-petrol-700 transition-colors hover:bg-petrol-50 dark:bg-petrol-600 dark:text-white dark:hover:bg-petrol-500"
              >
                <MailIcon className="h-4 w-4" />
                <span>{t('contact.emailButton')}</span>
              </a>

              <button
                type="button"
                onClick={() => void copy(publicEmail)}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-emerald-accent dark:border-border-dark dark:bg-subtle-dark"
              >
                {copied ? (
                  <>
                    <CheckIcon className="h-4 w-4 text-emerald-accent" />
                    <span>{t('contact.copied')}</span>
                  </>
                ) : (
                  <>
                    <CopyIcon className="h-4 w-4" />
                    <span>{t('contact.copyButton')}</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        <form onSubmit={(event) => void handleSubmit(event)} className="space-y-4 lg:col-span-7">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs font-semibold tracking-wide text-petrol-100 uppercase dark:text-muted-dark"
              >
                {t('contact.nameLabel')}
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={senderName}
                onChange={(event) => setSenderName(event.target.value)}
                placeholder={t('contact.namePlaceholder')}
                className="mt-1.5 block w-full rounded-xl border border-white/15 bg-petrol-800/80 px-3.5 py-2.5 text-sm text-white placeholder:text-petrol-200/70 focus:border-emerald-accent focus:outline-none dark:border-border-dark dark:bg-canvas-dark dark:placeholder:text-muted-dark/70"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-xs font-semibold tracking-wide text-petrol-100 uppercase dark:text-muted-dark"
              >
                {t('contact.emailLabel')}
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={senderEmail}
                onChange={(event) => setSenderEmail(event.target.value)}
                placeholder={t('contact.emailPlaceholder')}
                className="mt-1.5 block w-full rounded-xl border border-white/15 bg-petrol-800/80 px-3.5 py-2.5 text-sm text-white placeholder:text-petrol-200/70 focus:border-emerald-accent focus:outline-none dark:border-border-dark dark:bg-canvas-dark dark:placeholder:text-muted-dark/70"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="block text-xs font-semibold tracking-wide text-petrol-100 uppercase dark:text-muted-dark"
            >
              {t('contact.subjectLabel')}
            </label>
            <input
              id="contact-subject"
              type="text"
              required
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
              placeholder={t('contact.subjectPlaceholder')}
              className="mt-1.5 block w-full rounded-xl border border-white/15 bg-petrol-800/80 px-3.5 py-2.5 text-sm text-white placeholder:text-petrol-200/70 focus:border-emerald-accent focus:outline-none dark:border-border-dark dark:bg-canvas-dark dark:placeholder:text-muted-dark/70"
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-xs font-semibold tracking-wide text-petrol-100 uppercase dark:text-muted-dark"
            >
              {t('contact.messageLabel')}
            </label>
            <textarea
              id="contact-message"
              rows={4}
              required
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder={t('contact.messagePlaceholder')}
              className="mt-1.5 block w-full rounded-xl border border-white/15 bg-petrol-800/80 px-3.5 py-2.5 text-sm text-white placeholder:text-petrol-200/70 focus:border-emerald-accent focus:outline-none dark:border-border-dark dark:bg-canvas-dark dark:placeholder:text-muted-dark/70"
            />
          </div>

          {submitState === 'success' && (
            <p
              role="status"
              className="rounded-xl border border-emerald-accent/40 bg-emerald-accent/15 px-3.5 py-2.5 text-xs text-white"
            >
              {t('contact.success')}
            </p>
          )}

          {submitState === 'error' && (
            <p
              role="alert"
              className="rounded-xl border border-red-400/40 bg-red-500/15 px-3.5 py-2.5 text-xs text-red-100"
            >
              {t('contact.error')}
            </p>
          )}

          <button
            type="submit"
            disabled={submitState === 'submitting'}
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-petrol-700 transition-colors hover:bg-petrol-50 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-emerald-accent dark:text-petrol-900 dark:hover:bg-emerald-accent-hover dark:hover:text-white"
          >
            <span>
              {submitState === 'submitting' ? t('contact.sending') : t('contact.submit')}
            </span>
            <ArrowRightIcon className="h-4 w-4" />
          </button>
        </form>
      </div>
    </section>
  )
}
