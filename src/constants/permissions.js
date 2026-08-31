export const PERMISSIONS = {
  DASHBOARD: 'dashboard',
  VIEW_RECORDS: 'viewRecords',
  CREATE_RECORDS: 'createRecords',
  EDIT_RECORDS: 'editRecords',
  DELETE_RECORDS: 'deleteRecords',
  PEOPLE: 'people',
}

export const DEFAULT_PERMISSIONS = {
  admin: { ...Object.fromEntries(Object.values(PERMISSIONS).map((key) => [key, true])) },
  manager: {
    dashboard: true,
    viewRecords: true,
    createRecords: true,
    editRecords: true,
    deleteRecords: false,
    people: false,
  },
  employee: {
    dashboard: true,
    viewRecords: true,
    createRecords: false,
    editRecords: false,
    deleteRecords: false,
    people: false,
  },
}

export function getHomePath(role, rolePermissions) {
  if (role === 'admin') return '/dashboard'
  const order = [
    ['dashboard', '/dashboard'],
    ['viewRecords', '/products'],
  ]
  for (const [key, path] of order) {
    if (rolePermissions[role]?.[key]) return path
  }
  return '/dashboard'
}

export const NAV_ITEMS = [
  { to: '/dashboard', label: 'Home', permission: PERMISSIONS.DASHBOARD },
  { to: '/products', label: 'Shop', permission: PERMISSIONS.VIEW_RECORDS },
  { to: '/products/new', label: 'Sell', permission: PERMISSIONS.CREATE_RECORDS },
  { to: '/team', label: 'Team', permission: PERMISSIONS.PEOPLE, adminOnly: true },
]
