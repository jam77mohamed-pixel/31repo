import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { STORAGE_KEYS, readStorage, writeStorage } from '../utils/storage'

const ActivityContext = createContext(null)

export function ActivityProvider({ children }) {
  const [activities, setActivities] = useState(() => readStorage(STORAGE_KEYS.ACTIVITIES, []))
  const [loginHistory, setLoginHistory] = useState(() =>
    readStorage(STORAGE_KEYS.LOGIN_HISTORY, []),
  )

  useEffect(() => {
    writeStorage(STORAGE_KEYS.ACTIVITIES, activities)
  }, [activities])

  useEffect(() => {
    writeStorage(STORAGE_KEYS.LOGIN_HISTORY, loginHistory)
  }, [loginHistory])

  const logActivity = ({ type, message, actor, role }) => {
    const entry = {
      id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      type,
      message,
      actor,
      role,
      createdAt: new Date().toISOString(),
    }
    setActivities((prev) => [entry, ...prev].slice(0, 80))
    return entry
  }

  const logLogin = (session) => {
    const entry = {
      id: `login-${Date.now()}`,
      userId: session.id,
      name: session.name,
      email: session.email,
      role: session.role,
      createdAt: new Date().toISOString(),
    }
    setLoginHistory((prev) => [entry, ...prev].slice(0, 50))
    logActivity({
      type: 'login',
      message: `${session.name} signed in`,
      actor: session.name,
      role: session.role,
    })
  }

  const value = useMemo(
    () => ({ activities, loginHistory, logActivity, logLogin }),
    [activities, loginHistory],
  )

  return <ActivityContext.Provider value={value}>{children}</ActivityContext.Provider>
}

export function useActivity() {
  const context = useContext(ActivityContext)
  if (!context) throw new Error('useActivity must be used within ActivityProvider')
  return context
}
