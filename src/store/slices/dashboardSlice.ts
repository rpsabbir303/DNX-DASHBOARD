import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

interface DashboardState {
  period: '24h' | '7d' | '30d'
}

const initialState: DashboardState = {
  period: '7d',
}

export const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    setDashboardPeriod(state, action: PayloadAction<DashboardState['period']>) {
      state.period = action.payload
    },
  },
})

export const { setDashboardPeriod } = dashboardSlice.actions
