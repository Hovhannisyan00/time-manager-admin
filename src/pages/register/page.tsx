import { Link, useNavigate } from 'react-router-dom'
import { RegisterForm } from '../../features/auth/ui/RegisterForm'
import { APP_ROUTES } from '../../shared/config/routes'
import { ThemeToggle } from '../../shared/ui/ThemeToggle'

export const RegisterPage = () => {
  const navigate = useNavigate()

  return (
    <section className="auth-page">
      <ThemeToggle variant="floating" />
      <div className="auth-card">
        <header className="auth-header">
          <p className="badge">Admin Access</p>
          <h1>Register</h1>
          <p className="subtitle">Create administrator account in your system.</p>
        </header>

        <RegisterForm onRegistered={() => navigate(APP_ROUTES.login, { replace: true })} />

        <p className="auth-footer">
          Already have account? <Link to={APP_ROUTES.login}>Go to login</Link>
        </p>
      </div>
    </section>
  )
}
