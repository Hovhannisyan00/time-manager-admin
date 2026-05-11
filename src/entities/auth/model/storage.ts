import type { AuthSession } from './types'

const SESSION_KEY = 'admin_auth_session'
const AUTH_TOKEN_COOKIE_KEY = 'auth_token'
const AUTH_TOKEN_MAX_AGE_SECONDS = 60 * 60 * 24 * 7

const buildCookieString = (value: string, maxAgeSeconds: number) =>
  `${AUTH_TOKEN_COOKIE_KEY}=${encodeURIComponent(value)}; path=/; max-age=${maxAgeSeconds}; samesite=lax`

const parseCookieValue = (cookieKey: string): string | null => {
  if (typeof document === 'undefined') {
    return null
  }

  const cookies = document.cookie ? document.cookie.split('; ') : []
  const tokenPair = cookies.find((cookie) => cookie.startsWith(`${cookieKey}=`))

  if (!tokenPair) {
    return null
  }

  const rawValue = tokenPair.slice(cookieKey.length + 1)
  return rawValue ? decodeURIComponent(rawValue) : null
}

export const saveAuthTokenToCookie = (token?: string) => {
  if (typeof document === 'undefined' || !token) {
    return
  }

  document.cookie = buildCookieString(token, AUTH_TOKEN_MAX_AGE_SECONDS)
}

export const getAuthTokenFromCookie = (): string | null => parseCookieValue(AUTH_TOKEN_COOKIE_KEY)

export const clearAuthTokenCookie = () => {
  if (typeof document === 'undefined') {
    return
  }

  document.cookie = buildCookieString('', 0)
}

export const saveAuthSession = (session: AuthSession) => {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
  saveAuthTokenToCookie(session.token)
}

export const getAuthSession = (): AuthSession | null => {
  const rawValue = localStorage.getItem(SESSION_KEY)

  if (!rawValue) {
    return null
  }

  try {
    return JSON.parse(rawValue) as AuthSession
  } catch {
    localStorage.removeItem(SESSION_KEY)
    return null
  }
}

export const clearAuthSession = () => {
  localStorage.removeItem(SESSION_KEY)
  clearAuthTokenCookie()
}
