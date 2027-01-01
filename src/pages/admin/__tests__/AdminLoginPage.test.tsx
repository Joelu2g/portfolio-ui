import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import i18n from '../../../i18n'
import en from '../../../i18n/locales/en.json'
import fr from '../../../i18n/locales/fr.json'
import { AdminLoginPage } from '../AdminLoginPage'

describe('AdminLoginPage', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('fr')
  })

  it('toggles password visibility with the eye button', async () => {
    const user = userEvent.setup()

    render(
      <MemoryRouter>
        <AdminLoginPage />
      </MemoryRouter>,
    )

    const passwordInput = screen.getByLabelText(fr.admin.passwordLabel)
    const toggleButton = screen.getByRole('button', { name: fr.admin.showPassword })

    expect(passwordInput).toHaveAttribute('type', 'password')
    expect(toggleButton).toHaveAttribute('aria-pressed', 'false')

    await user.click(toggleButton)

    expect(passwordInput).toHaveAttribute('type', 'text')
    expect(toggleButton).toHaveAttribute('aria-label', fr.admin.hidePassword)
    expect(toggleButton).toHaveAttribute('aria-pressed', 'true')

    await user.click(toggleButton)

    expect(passwordInput).toHaveAttribute('type', 'password')
    expect(toggleButton).toHaveAttribute('aria-label', fr.admin.showPassword)
    expect(toggleButton).toHaveAttribute('aria-pressed', 'false')
  })

  it('renders localized password toggle labels in English', async () => {
    await i18n.changeLanguage('en')

    render(
      <MemoryRouter>
        <AdminLoginPage />
      </MemoryRouter>,
    )

    expect(screen.getByLabelText(en.admin.passwordLabel)).toHaveAttribute('type', 'password')
    expect(screen.getByRole('button', { name: en.admin.showPassword })).toHaveAttribute(
      'aria-pressed',
      'false',
    )
  })
})
