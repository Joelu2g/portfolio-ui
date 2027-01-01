import axios from 'axios'
import type { InternalAxiosRequestConfig } from 'axios'
import i18n from '../i18n'
import type { AuthLoginResponse } from '../types/portfolio'
import { isAuthenticatedRequestUrl, normalizeLanguage } from '../utils/portfolio'

export const AUTH_TOKEN_STORAGE_KEY = 'portfolio-admin-token'
export const REFRESH_TOKEN_STORAGE_KEY = 'portfolio-admin-refresh-token'
export const AUTH_EXPIRED_EVENT = 'portfolio:auth-expired'

const apiBaseUrl =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim() || 'http://localhost:8080/api'

interface RetryableRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean
}

export function getAuthToken(): string | null {
  try {
    return window.localStorage.getItem(AUTH_TOKEN_STORAGE_KEY)
  } catch {
    return null
  }
}

export function getRefreshToken(): string | null {
  try {
    return window.localStorage.getItem(REFRESH_TOKEN_STORAGE_KEY)
  } catch {
    return null
  }
}

export function hasAuthToken(): boolean {
  const token = getAuthToken()
  return Boolean(token && token.trim().length > 0)
}

export function setAuthToken(token: string): void {
  try {
    window.localStorage.setItem(AUTH_TOKEN_STORAGE_KEY, token)
  } catch {
    // Ignore storage write errors
  }
}

export function setAuthTokens(token: string, refreshToken?: string | null): void {
  setAuthToken(token)
  if (refreshToken) {
    try {
      window.localStorage.setItem(REFRESH_TOKEN_STORAGE_KEY, refreshToken)
    } catch {
      // Ignore storage write errors
    }
  }
}

export function clearAuthToken(): void {
  try {
    window.localStorage.removeItem(AUTH_TOKEN_STORAGE_KEY)
    window.localStorage.removeItem(REFRESH_TOKEN_STORAGE_KEY)
  } catch {
    // Ignore storage removal errors
  }
}

export const api = axios.create({
  baseURL: apiBaseUrl,
  timeout: 15000,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
})

let refreshInFlight: Promise<string | null> | null = null

async function refreshAccessToken(): Promise<string | null> {
  const refreshToken = getRefreshToken()
  if (!refreshToken) {
    return null
  }
  if (!refreshInFlight) {
    refreshInFlight = axios
      .post<AuthLoginResponse>(
        `${apiBaseUrl}/auth/refresh`,
        { refreshToken },
        {
          timeout: 15000,
          withCredentials: true,
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
            'Accept-Language': normalizeLanguage(i18n.resolvedLanguage),
          },
        },
      )
      .then(({ data }) => {
        if (data.token) {
          setAuthTokens(data.token, data.refreshToken)
          return data.token
        }
        return null
      })
      .catch(() => null)
      .finally(() => {
        refreshInFlight = null
      })
  }
  return refreshInFlight
}

api.interceptors.request.use((config) => {
  config.headers['Accept-Language'] = normalizeLanguage(i18n.resolvedLanguage)
  if (isAuthenticatedRequestUrl(config.url)) {
    const token = getAuthToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    if (axios.isAxiosError(error) && error.response?.status === 401 && error.config) {
      const originalRequest = error.config as RetryableRequestConfig
      if (isAuthenticatedRequestUrl(originalRequest.url) && !originalRequest._retry) {
        originalRequest._retry = true
        const renewedToken = await refreshAccessToken()
        if (renewedToken) {
          originalRequest.headers.Authorization = `Bearer ${renewedToken}`
          return api(originalRequest)
        }
        clearAuthToken()
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new Event(AUTH_EXPIRED_EVENT))
        }
      }
    }
    return Promise.reject(error)
  },
)

export default api
