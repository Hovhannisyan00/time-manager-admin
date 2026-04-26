import { useState } from 'react'
import { LoginForm } from '../features/auth/ui/LoginForm'
import { RegisterForm } from '../features/auth/ui/RegisterForm'
import type { AuthSession } from '../entities/auth/model/types'

type AuthTab = 'login' | 'register'

interface AuthPageProps {
  onAuthorized: (session: AuthSession) => void
}

export const AuthPage = ({ onAuthorized }: AuthPageProps) => {
  const [activeTab, setActiveTab] = useState<AuthTab>('login')

  return (
    <section className="auth-page">
      <div className="auth-card">
        <header className="auth-header">
          <p className="badge">Admin Access</p>
          <h1>Welcome back</h1>
          <p className="subtitle">
            Beautiful authorization page connected to your backend API.
          </p>
        </header>

        <div className="tabs">
          <button
            className={activeTab === 'login' ? 'tab-btn active' : 'tab-btn'}
            type="button"
            onClick={() => setActiveTab('login')}
          >
            Login
          </button>
          <button
            className={activeTab === 'register' ? 'tab-btn active' : 'tab-btn'}
            type="button"
            onClick={() => setActiveTab('register')}
          >
            Register
          </button>
        </div>

        {activeTab === 'register' ? (
          <RegisterForm
            onRegistered={() => {
              setActiveTab('login')
            }}
          />
        ) : (
          <LoginForm onLoggedIn={onAuthorized} />
        )}
      </div>
    </section>
  )
}
