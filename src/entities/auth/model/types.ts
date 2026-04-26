export interface RegisterPayload {
  firstName: string
  lastName: string
  dateOfBirth: string
  email: string
  phoneNumber: string
  password: string
}

export interface LoginPayload {
  email: string
  password: string
}

export interface ApiExceptionPayload {
  message: string | string[]
  error?: string
  statusCode?: number
}

export interface AuthSession {
  email: string
  firstName?: string
  token?: string
}
