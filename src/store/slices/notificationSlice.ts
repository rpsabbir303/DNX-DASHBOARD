import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

import type { AppNotification } from '@/types/notification'

interface NotificationState {
  items: AppNotification[]
}

const initialState: NotificationState = {
  items: [
    {
      id: 'n1',
      title: 'Firmware batch complete',
      message: 'Pods on Sprint Rack corridor updated to 2.5.1.',
      severity: 'success',
      createdAt: new Date(Date.now() - 600000).toISOString(),
      read: false,
      source: 'device',
    },
    {
      id: 'n2',
      title: 'Competition window',
      message: 'National ranking window closes in 4h.',
      severity: 'warning',
      createdAt: new Date(Date.now() - 3600000).toISOString(),
      read: false,
      source: 'competition',
    },
  ],
}

export const notificationSlice = createSlice({
  name: 'notification',
  initialState,
  reducers: {
    pushNotification(state, action: PayloadAction<AppNotification>) {
      state.items.unshift(action.payload)
    },
    markRead(state, action: PayloadAction<string>) {
      const n = state.items.find((x) => x.id === action.payload)
      if (n) n.read = true
    },
    markAllRead(state) {
      state.items.forEach((n) => {
        n.read = true
      })
    },
  },
})

export const { pushNotification, markRead, markAllRead } = notificationSlice.actions
