export const STORAGE_KEYS = {
  USERS: 'shopkart_users',
  SESSION: 'shopkart_session',
  ACTIVITIES: 'shopkart_activities',
  LOGIN_HISTORY: 'shopkart_login_history',
  PRODUCT_OVERLAY: 'shopkart_products',
}

export function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function writeStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}
