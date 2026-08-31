import { createContext, useCallback, useContext, useMemo } from 'react'
import { DEFAULT_PERMISSIONS } from '../constants/permissions'
import { ROLES } from '../constants/roles'
import { useAuth } from './AuthContext'

const PermissionContext = createContext(null)

export function PermissionProvider({ children }) {
  const { user } = useAuth()
  const rolePermissions = DEFAULT_PERMISSIONS

  const can = useCallback(
    (permission) => {
      if (!user) return false
      if (user.role === ROLES.ADMIN) return true
      return Boolean(rolePermissions[user.role]?.[permission])
    },
    [user],
  )

  const value = useMemo(() => ({ rolePermissions, can }), [can])

  return <PermissionContext.Provider value={value}>{children}</PermissionContext.Provider>
}

export function usePermissions() {
  const context = useContext(PermissionContext)
  if (!context) throw new Error('usePermissions must be used within PermissionProvider')
  return context
}
