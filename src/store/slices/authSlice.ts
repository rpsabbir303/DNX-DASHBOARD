import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

import { clearStoredAuth, persistAuth, type StoredAuth } from '@/services/auth/tokenStorage'
import type { AuthTokens, AuthUser } from '@/types/auth'

interface AuthState {
  user: AuthUser | null
  accessToken: string | null
  refreshToken: string | null
  expiresAt: number | null
  hydrated: boolean
}

const initialState: AuthState = {
  user: null,
  accessToken: null,
  refreshToken: null,
  expiresAt: null,
  hydrated: false,
}

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    hydrate(state, action: PayloadAction<StoredAuth | null>) {
      state.hydrated = true
      if (!action.payload) return
      state.user = action.payload.user
      state.accessToken = action.payload.tokens.accessToken
      state.refreshToken = action.payload.tokens.refreshToken
      state.expiresAt = action.payload.tokens.expiresAt
    },
    setCredentials(state, action: PayloadAction<{ user: AuthUser; tokens: AuthTokens }>) {
      state.user = action.payload.user
      state.accessToken = action.payload.tokens.accessToken
      state.refreshToken = action.payload.tokens.refreshToken
      state.expiresAt = action.payload.tokens.expiresAt
      persistAuth({ user: action.payload.user, tokens: action.payload.tokens })
    },
    updateAccessToken(state, action: PayloadAction<{ accessToken: string; expiresAt: number }>) {
      state.accessToken = action.payload.accessToken
      state.expiresAt = action.payload.expiresAt
      if (state.user && state.refreshToken) {
        persistAuth({
          user: state.user,
          tokens: {
            accessToken: action.payload.accessToken,
            refreshToken: state.refreshToken,
            expiresAt: action.payload.expiresAt,
          },
        })
      }
    },
    logout(state) {
      state.user = null
      state.accessToken = null
      state.refreshToken = null
      state.expiresAt = null
      clearStoredAuth()
    },
  },
})

export const { hydrate, setCredentials, updateAccessToken, logout } = authSlice.actions
