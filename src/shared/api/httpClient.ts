import { API_BASE_URL } from '../config/api'
import { normalizeApiException } from '../lib/error/normalizeApiException'

interface RequestOptions extends Omit<RequestInit, 'body'> {
  body?: unknown
}

export const request = async <TResponse>(
  path: string,
  options: RequestOptions = {},
): Promise<TResponse> => {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    credentials: options.credentials || 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  })

  const responseBody = await response.json().catch(() => null)

  if (!response.ok) {
    throw normalizeApiException(responseBody)
  }

  return responseBody as TResponse
}
