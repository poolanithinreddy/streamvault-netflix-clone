import { Navigate, Outlet, useLocation } from 'react-router-dom'
import Spinner from './Spinner.jsx'
import { useAuthStore } from '../../store/authStore.js'

export default function PrivateRoute() {
  const location = useLocation()
  const session = useAuthStore((state) => state.session)
  const hydrated = useAuthStore((state) => state.hydrated)

  if (!hydrated) return <Spinner label="Restoring session" />
  if (!session) return <Navigate to="/login" state={{ from: location }} replace />
  return <Outlet />
}
