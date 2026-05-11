import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { APP_ROUTES } from '../../../shared/config/routes'
import { clearAuthSession } from '../../../entities/auth/model/storage'
import { logoutUser } from '../../../features/auth/api/authApi'
import { ThemeToggle } from '../../../shared/ui/ThemeToggle'
import { ADMIN_SIDEBAR_LINKS } from '../model/links'

export const AdminLayout = () => {
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await logoutUser()
    } catch {
      // Local logout should always complete.
    } finally {
      clearAuthSession()
      navigate(APP_ROUTES.login, { replace: true })
    }
  }

  return (
    <section className="admin-layout">
      <aside className="admin-sidebar">
        <header className="admin-sidebar-header">
          <p className="badge">Admin Panel</p>
          <h3>Navigation</h3>
        </header>

        <nav className="admin-nav" aria-label="Admin navigation">
          {ADMIN_SIDEBAR_LINKS.map((section) => (
            <div className="admin-nav-section" key={section.section}>
              <p className="admin-nav-title">{section.section}</p>
              {section.links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `admin-nav-link${isActive ? ' active' : ''}`
                  }
                >
                  {link.title}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        <button className="primary-btn danger" type="button" onClick={handleLogout}>
          Logout
        </button>
      </aside>

      <main className="admin-content">
        <div className="admin-content-topbar">
          <ThemeToggle />
        </div>
        <div className="admin-content-body">
          <Outlet />
        </div>
      </main>
    </section>
  )
}
