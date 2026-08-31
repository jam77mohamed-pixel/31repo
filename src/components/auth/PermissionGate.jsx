import { usePermissions } from '../../context/PermissionContext'

export function PermissionGate({ permission, children, fallback = null }) {
  const { can } = usePermissions()
  if (!can(permission)) return fallback
  return children
}
