import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import i18n, { LANG_STORAGE_KEY } from '../../i18n'
import en from '../../i18n/locales/en.json'
import fr from '../../i18n/locales/fr.json'
import { LangToggle } from '../LangToggle'

describe('LangToggle', () => {
  beforeEach(async () => {
    window.localStorage.clear()
    await i18n.changeLanguage('fr')
  })

  it('renders FR and EN options and switches language with persistence', async () => {
    const user = userEvent.setup()

    render(<LangToggle />)

    const group = screen.getByRole('group', { name: fr.lang.label })
    expect(group).toBeInTheDocument()

    const frButton = screen.getByRole('button', { name: fr.lang.switchToFr })
    const enButton = screen.getByRole('button', { name: fr.lang.switchToEn })

    expect(frButton).toHaveAttribute('aria-pressed', 'true')
    expect(enButton).toHaveAttribute('aria-pressed', 'false')
    expect(document.documentElement.lang).toBe('fr')

    await user.click(enButton)

    expect(i18n.resolvedLanguage).toBe('en')
    expect(document.documentElement.lang).toBe('en')
    expect(window.localStorage.getItem(LANG_STORAGE_KEY)).toBe('en')
    expect(screen.getByRole('button', { name: en.lang.switchToEn })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(screen.getByRole('button', { name: en.lang.switchToFr })).toHaveAttribute(
      'aria-pressed',
      'false',
    )

    await user.click(screen.getByRole('button', { name: en.lang.switchToFr }))

    expect(i18n.resolvedLanguage).toBe('fr')
    expect(document.documentElement.lang).toBe('fr')
    expect(window.localStorage.getItem(LANG_STORAGE_KEY)).toBe('fr')
  })
})
