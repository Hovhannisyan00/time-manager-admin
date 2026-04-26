import type { AuthSession } from './types'

const SESSION_KEY = 'admin_auth_session'

export const saveAuthSession = (session: AuthSession) => {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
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
}
