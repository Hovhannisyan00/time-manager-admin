import { API_BASE_URL } from '../config/api'
import { getAuthTokenFromCookie } from '../../entities/auth/model/storage'
import { normalizeApiException } from '../lib/error/normalizeApiException'

interface RequestOptions extends Omit<RequestInit, 'body'> {
  body?: unknown
}

export const request = async <TResponse>(
  path: string,
  options: RequestOptions = {},
): Promise<TResponse> => {
  const token = getAuthTokenFromCookie()
  const headers = new Headers(options.headers)

  if (!headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }

  if (token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`)
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    credentials: options.credentials || 'include',
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  })

  const responseBody = await response.json().catch(() => null)

  if (!response.ok) {
    throw normalizeApiException(responseBody)
  }

  return responseBody as TResponse
}
