import type {
  AuthLoginRequest,
  AuthLoginResponse,
  ChangePasswordRequest,
  UserAdmin,
} from '../types/portfolio'
import api, { clearAuthToken, getRefreshToken, setAuthTokens } from './api'

export async function loginAdmin(payload: AuthLoginRequest): Promise<AuthLoginResponse> {
  const { data } = await api.post<AuthLoginResponse>('/auth/login', payload)
  setAuthTokens(data.token, data.refreshToken)
  return data
}

export async function fetchCurrentAdmin(): Promise<UserAdmin> {
  const { data } = await api.get<UserAdmin>('/auth/me')
  return data
}

export async function logoutAdmin(): Promise<void> {
  const refreshToken = getRefreshToken()
  try {
    await api.post('/auth/logout', refreshToken ? { refreshToken } : {})
  } catch {
    // Always clear local session even if the revoke call fails
  } finally {
    clearAuthToken()
  }
}

export async function changeAdminPassword(payload: ChangePasswordRequest): Promise<void> {
  await api.post('/auth/change-password', payload)
  clearAuthToken()
}
