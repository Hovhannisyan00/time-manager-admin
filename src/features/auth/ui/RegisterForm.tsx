import { useState, type ChangeEvent, type FormEvent } from 'react'
import { registerUser } from '../api/authApi'
import { TextInput } from '../../../shared/ui/TextInput'
import { ApiErrorAlert } from '../../../shared/ui/ApiErrorAlert'
import type { RegisterPayload } from '../../../entities/auth/model/types'
import { ApiException } from '../../../shared/lib/error/normalizeApiException'

interface RegisterFormProps {
  onRegistered: () => void
}

const initialForm: RegisterPayload = {
  firstName: '',
  lastName: '',
  dateOfBirth: '',
  email: '',
  phoneNumber: '',
  password: '',
}

export const RegisterForm = ({ onRegistered }: RegisterFormProps) => {
  const [form, setForm] = useState<RegisterPayload>(initialForm)
  const [isLoading, setIsLoading] = useState(false)
  const [backendError, setBackendError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  const handleChange =
    (field: keyof RegisterPayload) => (event: ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [field]: event.target.value }))
    }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsLoading(true)
    setBackendError(null)
    setSuccessMessage(null)

    try {
      const response = await registerUser(form)
      const message = response.message || 'Registration successful. You can login now.'
      setSuccessMessage(message)
      onRegistered()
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
        id="firstName"
        label="First Name"
        value={form.firstName}
        onChange={handleChange('firstName')}
        placeholder="Arsen"
        required
      />
      <TextInput
        id="lastName"
        label="Last Name"
        value={form.lastName}
        onChange={handleChange('lastName')}
        placeholder="Hovhannisyan"
        required
      />
      <TextInput
        id="dateOfBirth"
        type="date"
        label="Date of Birth"
        value={form.dateOfBirth}
        onChange={handleChange('dateOfBirth')}
        required
      />
      <TextInput
        id="registerEmail"
        type="email"
        label="Email"
        value={form.email}
        onChange={handleChange('email')}
        placeholder="arsen@example.com"
        required
      />
      <TextInput
        id="phoneNumber"
        label="Phone Number"
        value={form.phoneNumber}
        onChange={handleChange('phoneNumber')}
        placeholder="+37499123456"
        required
      />
      <TextInput
        id="registerPassword"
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

      {successMessage ? <p className="ok-message">{successMessage}</p> : null}

      <button className="primary-btn" type="submit" disabled={isLoading}>
        {isLoading ? 'Creating account...' : 'Create account'}
      </button>
    </form>
  )
}
