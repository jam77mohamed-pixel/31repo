import { Navigate, useLocation } from 'react-router-dom'
import { getHomePath } from '../../constants/permissions'
import { ROLES } from '../../constants/roles'
import { useAuth } from '../../context/AuthContext'
import { usePermissions } from '../../context/PermissionContext'

export function ProtectedRoute({ children, permission, adminOnly = false }) {
  const { user } = useAuth()
  const { can } = usePermissions()
  const location = useLocation()

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  if (adminOnly && user.role !== ROLES.ADMIN) {
    return <Navigate to="/dashboard" replace />
  }

  if (permission && !can(permission)) {
    return <Navigate to="/dashboard" replace />
  }

  return children
}

export function GuestRoute({ children }) {
  const { user } = useAuth()
  const { rolePermissions } = usePermissions()
  if (user) return <Navigate to={getHomePath(user.role, rolePermissions)} replace />
  return children
}
