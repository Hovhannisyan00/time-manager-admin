import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { getAuthSession } from '../../entities/auth/model/storage'
import { APP_ROUTES } from '../../shared/config/routes'
import { ProtectedRoute } from './ProtectedRoute'
import { LoginPage } from '../../pages/login/page'
import { RegisterPage } from '../../pages/register/page'
import { DashboardPage } from '../../pages/dashboard/page'
import { UsersPage } from '../../pages/users/page'
import { AdminLayout } from '../../widgets/admin-layout/ui/AdminLayout'

const RootRedirect = () => {
  const session = getAuthSession()
  const destination = session?.email ? APP_ROUTES.admin : APP_ROUTES.login
  return <Navigate to={destination} replace />
}

export const AppRouter = () => (
  <BrowserRouter>
    <main className="app-shell">
      <Routes>
        <Route path={APP_ROUTES.root} element={<RootRedirect />} />
        <Route path={APP_ROUTES.login} element={<LoginPage />} />
        <Route path={APP_ROUTES.register} element={<RegisterPage />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<AdminLayout />}>
            <Route path={APP_ROUTES.admin} element={<DashboardPage />} />
            <Route path={APP_ROUTES.users} element={<UsersPage />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to={APP_ROUTES.login} replace />} />
      </Routes>
    </main>
  </BrowserRouter>
)
