import { Navigate, Outlet } from 'react-router-dom'
import { getAuthSession } from '../../entities/auth/model/storage'
import { APP_ROUTES } from '../../shared/config/routes'

export const ProtectedRoute = () => {
  const session = getAuthSession()

  if (!session?.email) {
    return <Navigate to={APP_ROUTES.login} replace />
  }

  return <Outlet />
}
