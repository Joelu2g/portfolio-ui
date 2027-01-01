import { act, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Navigate, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ProtectedRoute } from '../../../components/ProtectedRoute'
import { ThemeProvider } from '../../../context/ThemeContext'
import i18n from '../../../i18n'
import fr from '../../../i18n/locales/fr.json'
import { AdminLayout } from '../../../layouts/AdminLayout'
import {
  AUTH_EXPIRED_EVENT,
  AUTH_TOKEN_STORAGE_KEY,
  clearAuthToken,
  setAuthTokens,
} from '../../../services/api'
import * as authService from '../../../services/authService'
import { AdminDashboardPage } from '../AdminDashboardPage'
import { AdminLoginPage } from '../AdminLoginPage'

function renderAdminRouter(initialPath: string) {
  return render(
    <ThemeProvider>
      <MemoryRouter initialEntries={[initialPath]}>
        <Routes>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="login" element={<AdminLoginPage />} />
            <Route element={<ProtectedRoute />}>
              <Route path="dashboard" element={<AdminDashboardPage />} />
            </Route>
            <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
          </Route>
        </Routes>
      </MemoryRouter>
    </ThemeProvider>,
  )
}

describe('Admin authentication flow and route guards', () => {
  beforeEach(async () => {
    vi.restoreAllMocks()
    clearAuthToken()
    await i18n.changeLanguage('fr')
  })

  it('redirects an unauthenticated visitor from /admin and /admin/dashboard to /admin/login', () => {
    renderAdminRouter('/admin')
    expect(screen.getByRole('heading', { name: fr.admin.loginTitle })).toBeInTheDocument()
  })

  it('redirects an unauthenticated visitor from /admin/dashboard directly to /admin/login', () => {
    renderAdminRouter('/admin/dashboard')
    expect(screen.getByRole('heading', { name: fr.admin.loginTitle })).toBeInTheDocument()
  })

  it('logs in, stores the token, navigates to dashboard, and logs out back to login', async () => {
    const user = userEvent.setup()

    vi.spyOn(authService, 'loginAdmin').mockImplementation(async (payload) => {
      setAuthTokens('valid-jwt-token', 'valid-refresh-token')
      return {
        token: 'valid-jwt-token',
        refreshToken: 'valid-refresh-token',
        tokenType: 'Bearer',
        expiresIn: 3600,
        email: payload.email,
        role: 'ADMIN',
      }
    })

    vi.spyOn(authService, 'fetchCurrentAdmin').mockResolvedValue({
      id: 1,
      email: 'admin@example.com',
      role: 'ADMIN',
      createdAt: '2026-01-01T00:00:00Z',
      updatedAt: '2026-01-01T00:00:00Z',
    })

    const logoutSpy = vi.spyOn(authService, 'logoutAdmin').mockImplementation(async () => {
      clearAuthToken()
    })

    renderAdminRouter('/admin/login')

    await user.type(screen.getByLabelText(fr.admin.emailLabel), 'admin@example.com')
    await user.type(screen.getByLabelText(fr.admin.passwordLabel), 'SecretPass123!')
    await user.click(screen.getByRole('button', { name: fr.admin.submit }))

    expect(await screen.findByRole('heading', { name: fr.admin.dashboardTitle })).toBeInTheDocument()
    expect(window.localStorage.getItem(AUTH_TOKEN_STORAGE_KEY)).toBe('valid-jwt-token')
    expect(await screen.findByText(/admin@example\.com/)).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: fr.admin.logout }))

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: fr.admin.loginTitle })).toBeInTheDocument()
    })
    expect(logoutSpy).toHaveBeenCalledTimes(1)
    expect(window.localStorage.getItem(AUTH_TOKEN_STORAGE_KEY)).toBeNull()
  })

  it('automatically redirects from /admin/dashboard to /admin/login when session expires (401)', async () => {
    setAuthTokens('expired-jwt-token')
    vi.spyOn(authService, 'fetchCurrentAdmin').mockResolvedValue({
      id: 1,
      email: 'admin@example.com',
      role: 'ADMIN',
      createdAt: '2026-01-01T00:00:00Z',
      updatedAt: '2026-01-01T00:00:00Z',
    })

    renderAdminRouter('/admin/dashboard')
    expect(await screen.findByRole('heading', { name: fr.admin.dashboardTitle })).toBeInTheDocument()

    act(() => {
      clearAuthToken()
      window.dispatchEvent(new Event(AUTH_EXPIRED_EVENT))
    })

    expect(await screen.findByRole('heading', { name: fr.admin.loginTitle })).toBeInTheDocument()
  })
})
