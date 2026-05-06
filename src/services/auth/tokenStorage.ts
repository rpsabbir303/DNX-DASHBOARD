import type { AuthTokens, AuthUser } from '@/types/auth'

const KEY = 'dnx-auth'

export interface StoredAuth {
  user: AuthUser
  tokens: AuthTokens
}

export function loadStoredAuth(): StoredAuth | null {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    return JSON.parse(raw) as StoredAuth
  } catch {
    return null
  }
}

export function persistAuth(data: StoredAuth) {
  localStorage.setItem(KEY, JSON.stringify(data))
}

export function clearStoredAuth() {
  localStorage.removeItem(KEY)
}
