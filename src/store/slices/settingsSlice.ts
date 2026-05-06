import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

interface SettingsState {
  notificationsEnabled: boolean
  socketEndpoint: string
  apiBaseUrl: string
}

const initialState: SettingsState = {
  notificationsEnabled: true,
  socketEndpoint: import.meta.env.VITE_SOCKET_URL || '',
  apiBaseUrl: import.meta.env.VITE_API_URL || '/api',
}

export const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setNotificationsEnabled(state, action: PayloadAction<boolean>) {
      state.notificationsEnabled = action.payload
    },
    setSocketEndpoint(state, action: PayloadAction<string>) {
      state.socketEndpoint = action.payload
    },
    setApiBaseUrl(state, action: PayloadAction<string>) {
      state.apiBaseUrl = action.payload
    },
  },
})

export const { setNotificationsEnabled, setSocketEndpoint, setApiBaseUrl } = settingsSlice.actions
