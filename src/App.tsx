import { useMemo, useState } from 'react'
import './App.css'
import { AuthPage } from './pages/AuthPage'
import type { AuthSession } from './entities/auth/model/types'
import { DashboardPage } from './pages/DashboardPage'
import { clearAuthSession, getAuthSession } from './entities/auth/model/storage'
import { logoutUser } from './features/auth/api/authApi'

function App() {
  const [session, setSession] = useState<AuthSession | null>(() => getAuthSession())
  const isAuthorized = useMemo(() => Boolean(session?.email), [session])

  const handleLogout = async () => {
    try {
      await logoutUser()
    } catch {
      // We still clear local session even if backend logout fails.
    } finally {
      clearAuthSession()
      setSession(null)
    }
  }

  return (
    <main className="app-shell">
      {isAuthorized ? (
        <DashboardPage session={session} onLogout={handleLogout} />
      ) : (
        <AuthPage onAuthorized={setSession} />
      )}
    </main>
  )
}

export default App
