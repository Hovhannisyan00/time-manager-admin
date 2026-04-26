import type { ApiExceptionPayload } from '../../../entities/auth/model/types'

export class ApiException extends Error {
  statusCode?: number

  constructor(message: string, statusCode?: number) {
    super(message)
    this.name = 'ApiException'
    this.statusCode = statusCode
  }
}

const parseFromObject = (payload: ApiExceptionPayload) => {
  const messages = Array.isArray(payload.message)
    ? payload.message.join('\n')
    : payload.message

  return new ApiException(messages || payload.error || 'Request failed', payload.statusCode)
}

export const normalizeApiException = (payload: unknown): ApiException => {
  if (!payload) {
    return new ApiException('Unknown backend error')
  }

  if (typeof payload === 'string') {
    return new ApiException(payload)
  }

  if (typeof payload === 'object' && payload !== null && 'message' in payload) {
    return parseFromObject(payload as ApiExceptionPayload)
  }

  return new ApiException('Unexpected error format from backend')
}
