import { Link } from 'react-router-dom'
import { APP_ROUTES } from '../../shared/config/routes'

export const DashboardPage = () => {
  return (
    <section className="admin-page">
      <div className="dashboard-card">
        <p className="badge">Welcome</p>
        <h2>Admin Dashboard</h2>
        <p className="subtitle">
          Use the left menu to open admin sections. Start with users management.
        </p>
        <p className="subtitle">
          Open <Link to={APP_ROUTES.users}>Users table</Link>.
        </p>
      </div>
    </section>
  )
}
