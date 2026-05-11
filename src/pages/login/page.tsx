import { Link, useNavigate } from 'react-router-dom'
import { LoginForm } from '../../features/auth/ui/LoginForm'
import { APP_ROUTES } from '../../shared/config/routes'
import { ThemeToggle } from '../../shared/ui/ThemeToggle'

export const LoginPage = () => {
  const navigate = useNavigate()

  return (
    <section className="auth-page">
      <ThemeToggle variant="floating" />
      <div className="auth-card">
        <header className="auth-header">
          <p className="badge">Admin Access</p>
          <h1>Login</h1>
          <p className="subtitle">Sign in to your admin panel.</p>
        </header>

        <LoginForm onLoggedIn={() => navigate(APP_ROUTES.admin, { replace: true })} />

        <p className="auth-footer">
          No account yet? <Link to={APP_ROUTES.register}>Create one</Link>
        </p>
      </div>
    </section>
  )
}
