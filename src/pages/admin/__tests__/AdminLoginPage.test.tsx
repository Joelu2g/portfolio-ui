import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import i18n from '../../../i18n'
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

    const passwordInput = screen.getByLabelText('Mot de passe')
    const toggleButton = screen.getByRole('button', { name: 'Afficher le mot de passe' })

    expect(passwordInput).toHaveAttribute('type', 'password')
    expect(toggleButton).toHaveAttribute('aria-pressed', 'false')

    await user.click(toggleButton)

    expect(passwordInput).toHaveAttribute('type', 'text')
    expect(toggleButton).toHaveAttribute('aria-label', 'Masquer le mot de passe')
    expect(toggleButton).toHaveAttribute('aria-pressed', 'true')

    await user.click(toggleButton)

    expect(passwordInput).toHaveAttribute('type', 'password')
    expect(toggleButton).toHaveAttribute('aria-label', 'Afficher le mot de passe')
    expect(toggleButton).toHaveAttribute('aria-pressed', 'false')
  })
})
