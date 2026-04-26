import { request } from '../../../shared/api/httpClient'
import type { LoginPayload, RegisterPayload } from '../../../entities/auth/model/types'

interface AuthSuccessResponse {
  token?: string
  accessToken?: string
  message?: string
  user?: {
    firstName?: string
    email?: string
  }
}

export const registerUser = (payload: RegisterPayload) =>
  request<AuthSuccessResponse>('/auth/register', {
    method: 'POST',
    body: payload,
  })

export const loginUser = (payload: LoginPayload) =>
  request<AuthSuccessResponse>('/auth/login', {
    method: 'POST',
    body: payload,
  })

export const refreshAuthSession = () =>
  request<AuthSuccessResponse>('/auth/refresh', {
    method: 'POST',
  })

export const logoutUser = () =>
  request<{ message?: string }>('/auth/logout', {
    method: 'POST',
  })
