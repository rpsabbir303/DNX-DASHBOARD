import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

type UserStatus = 'active' | 'suspended' | 'banned'

interface UserState {
  search: string
  statusFilter: UserStatus | null
  selectedUserId: string | null
}

const initialState: UserState = {
  search: '',
  statusFilter: null,
  selectedUserId: null,
}

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUserSearch(state, action: PayloadAction<string>) {
      state.search = action.payload
    },
    setUserStatusFilter(state, action: PayloadAction<UserStatus | null>) {
      state.statusFilter = action.payload
    },
    setSelectedUser(state, action: PayloadAction<string | null>) {
      state.selectedUserId = action.payload
    },
  },
})

export const { setUserSearch, setUserStatusFilter, setSelectedUser } = userSlice.actions
