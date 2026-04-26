import type { AuthSession } from '../entities/auth/model/types'

interface DashboardPageProps {
  session: AuthSession | null
  onLogout: () => void
}

export const DashboardPage = ({ session, onLogout }: DashboardPageProps) => (
  <section className="dashboard-page">
    <div className="dashboard-card">
      <p className="badge">Login Successful</p>
      <h2>Admin Panel Example</h2>
      <p className="subtitle">
        You are authenticated and this is a protected example page.
      </p>

      <div className="session-box">
        <h3>Saved session payload</h3>
        <pre>{JSON.stringify(session, null, 2)}</pre>
      </div>

      <button className="primary-btn danger" type="button" onClick={onLogout}>
        Logout
      </button>
    </div>
  </section>
)
