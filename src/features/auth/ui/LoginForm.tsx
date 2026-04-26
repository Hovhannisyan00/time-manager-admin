import { useState, type ChangeEvent, type FormEvent } from 'react'
import { loginUser } from '../api/authApi'
import { TextInput } from '../../../shared/ui/TextInput'
import { ApiErrorAlert } from '../../../shared/ui/ApiErrorAlert'
import { ApiException } from '../../../shared/lib/error/normalizeApiException'
import type { AuthSession, LoginPayload } from '../../../entities/auth/model/types'
import { saveAuthSession } from '../../../entities/auth/model/storage'

interface LoginFormProps {
  onLoggedIn: (session: AuthSession) => void
}

export const LoginForm = ({ onLoggedIn }: LoginFormProps) => {
  const [form, setForm] = useState<LoginPayload>({
    email: '',
    password: '',
  })
  const [isLoading, setIsLoading] = useState(false)
  const [backendError, setBackendError] = useState<string | null>(null)

  const handleChange =
    (field: keyof LoginPayload) => (event: ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [field]: event.target.value }))
    }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsLoading(true)
    setBackendError(null)

    try {
      const response = await loginUser(form)
      const session: AuthSession = {
        email: response.user?.email || form.email,
        firstName: response.user?.firstName,
        token: response.accessToken || response.token,
      }

      saveAuthSession(session)
      onLoggedIn(session)
    } catch (error) {
      if (error instanceof ApiException) {
        setBackendError(error.message)
      } else {
        setBackendError('Unexpected frontend error')
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <TextInput
        id="loginEmail"
        type="email"
        label="Email"
        value={form.email}
        onChange={handleChange('email')}
        placeholder="arsen@example.com"
        required
      />
      <TextInput
        id="loginPassword"
        type="password"
        label="Password"
        value={form.password}
        onChange={handleChange('password')}
        placeholder="StrongPass123"
        required
        minLength={8}
        maxLength={72}
      />

      <ApiErrorAlert message={backendError} />

      <button className="primary-btn" type="submit" disabled={isLoading}>
        {isLoading ? 'Signing in...' : 'Login to Admin Panel'}
      </button>
    </form>
  )
}
