import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { canCreateRole, ROLE_LABELS, SEED_USERS } from '../constants/roles'
import { STORAGE_KEYS, readStorage, writeStorage } from '../utils/storage'

const AuthContext = createContext(null)

function loadUsers() {
  const stored = readStorage(STORAGE_KEYS.USERS, null)
  if (Array.isArray(stored) && stored.length) return stored
  writeStorage(STORAGE_KEYS.USERS, SEED_USERS)
  return SEED_USERS
}

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(loadUsers)
  const [user, setUser] = useState(() => readStorage(STORAGE_KEYS.SESSION, null))

  useEffect(() => {
    writeStorage(STORAGE_KEYS.USERS, users)
  }, [users])

  useEffect(() => {
    if (user) writeStorage(STORAGE_KEYS.SESSION, user)
    else localStorage.removeItem(STORAGE_KEYS.SESSION)
  }, [user])

  const findByEmail = (email) => {
    const match = users.find((item) => item.email.toLowerCase() === String(email || '').trim().toLowerCase())
    if (!match) return null
    return { email: match.email, role: match.role, name: match.name }
  }

  const login = (email, password, expectedRole) => {
    const match = users.find((item) => item.email.toLowerCase() === email.trim().toLowerCase())
    if (!match) {
      const err = new Error('No account found for this email')
      err.field = 'email'
      throw err
    }
    if (expectedRole && match.role !== expectedRole) {
      const err = new Error(`This email is for ${ROLE_LABELS[match.role]} login`)
      err.field = 'email'
      throw err
    }
    if (match.password !== password) {
      const err = new Error('Incorrect password')
      err.field = 'password'
      throw err
    }
    const session = {
      id: match.id,
      name: match.name,
      email: match.email,
      role: match.role,
      createdAt: match.createdAt,
      lastLoginAt: new Date().toISOString(),
    }
    setUsers((prev) =>
      prev.map((item) => (item.id === match.id ? { ...item, lastLoginAt: session.lastLoginAt } : item)),
    )
    setUser(session)
    return session
  }

  const createAccount = (form, actor) => {
    if (actor?.role !== 'admin') {
      throw new Error('Only Admin can add accounts')
    }
    if (!canCreateRole(actor.role, form.role)) {
      throw new Error('This account type cannot be added')
    }
    const exists = users.some((item) => item.email.toLowerCase() === form.email.trim().toLowerCase())
    if (exists) {
      throw new Error('An account with this email already exists')
    }
    const created = {
      id: `u-${Date.now()}`,
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      password: form.password,
      role: form.role,
      createdAt: new Date().toISOString(),
      createdBy: actor?.name || '',
      lastLoginAt: '',
    }
    setUsers((prev) => [...prev, created])
    return {
      id: created.id,
      name: created.name,
      email: created.email,
      role: created.role,
      createdAt: created.createdAt,
      lastLoginAt: created.lastLoginAt,
    }
  }

  const logout = () => setUser(null)

  const value = useMemo(
    () => ({ user, users, login, findByEmail, createAccount, logout, isAuthenticated: Boolean(user) }),
    [user, users],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
