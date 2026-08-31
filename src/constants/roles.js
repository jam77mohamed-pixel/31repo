export const ROLES = {
  ADMIN: 'admin',
  MANAGER: 'manager',
  EMPLOYEE: 'employee',
}

export const ROLE_LABELS = {
  admin: 'Admin',
  manager: 'Manager',
  employee: 'Employee',
}

export function creatableRoles(actorRole) {
  if (actorRole === ROLES.ADMIN) {
    return [
      { value: ROLES.ADMIN, label: 'Admin' },
      { value: ROLES.MANAGER, label: 'Manager' },
      { value: ROLES.EMPLOYEE, label: 'Employee' },
    ]
  }
  return []
}

export function canCreateRole(actorRole, newRole) {
  return creatableRoles(actorRole).some((item) => item.value === newRole)
}

export const SEED_USERS = [
  {
    id: 'u-admin',
    name: 'Ravi Sharma',
    email: 'admin@store.com',
    password: 'Admin@123',
    role: ROLES.ADMIN,
    createdAt: '2026-01-08T09:00:00.000Z',
  },
  {
    id: 'u-manager',
    name: 'Neha Gupta',
    email: 'manager@store.com',
    password: 'Manager@123',
    role: ROLES.MANAGER,
    createdAt: '2026-02-14T11:30:00.000Z',
  },
  {
    id: 'u-employee',
    name: 'Kiran Das',
    email: 'employee@store.com',
    password: 'Employee@123',
    role: ROLES.EMPLOYEE,
    createdAt: '2026-03-02T16:15:00.000Z',
  },
]
