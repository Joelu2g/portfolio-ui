import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import i18n, { LANG_STORAGE_KEY } from '../../i18n'
import { LangToggle } from '../LangToggle'

describe('LangToggle', () => {
  beforeEach(async () => {
    window.localStorage.clear()
    await i18n.changeLanguage('fr')
  })

  it('renders FR and EN options and switches language with persistence', async () => {
    const user = userEvent.setup()

    render(<LangToggle />)

    const group = screen.getByRole('group', { name: 'Sélection de la langue' })
    expect(group).toBeInTheDocument()

    const frButton = screen.getByRole('button', { name: "Passer l'interface en français" })
    const enButton = screen.getByRole('button', { name: "Passer l'interface en anglais" })

    expect(frButton).toHaveAttribute('aria-pressed', 'true')
    expect(enButton).toHaveAttribute('aria-pressed', 'false')
    expect(document.documentElement.lang).toBe('fr')

    await user.click(enButton)

    expect(i18n.resolvedLanguage).toBe('en')
    expect(document.documentElement.lang).toBe('en')
    expect(window.localStorage.getItem(LANG_STORAGE_KEY)).toBe('en')
    expect(screen.getByRole('button', { name: 'Switch interface to English' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(screen.getByRole('button', { name: 'Switch interface to French' })).toHaveAttribute(
      'aria-pressed',
      'false',
    )

    await user.click(screen.getByRole('button', { name: 'Switch interface to French' }))

    expect(i18n.resolvedLanguage).toBe('fr')
    expect(document.documentElement.lang).toBe('fr')
    expect(window.localStorage.getItem(LANG_STORAGE_KEY)).toBe('fr')
  })
})
