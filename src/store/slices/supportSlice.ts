import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

interface SupportState {
  selectedTicketId: string | null
  unreadCount: number
}

const initialState: SupportState = {
  selectedTicketId: 'T-1024',
  unreadCount: 3,
}

export const supportSlice = createSlice({
  name: 'support',
  initialState,
  reducers: {
    setSelectedTicket(state, action: PayloadAction<string | null>) {
      state.selectedTicketId = action.payload
    },
    setUnreadCount(state, action: PayloadAction<number>) {
      state.unreadCount = action.payload
    },
  },
})

export const { setSelectedTicket, setUnreadCount } = supportSlice.actions
