import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

interface SubscriptionState {
  planFilter: 'all' | 'monthly' | 'annual' | 'premium'
}

const initialState: SubscriptionState = {
  planFilter: 'all',
}

export const subscriptionSlice = createSlice({
  name: 'subscription',
  initialState,
  reducers: {
    setPlanFilter(state, action: PayloadAction<SubscriptionState['planFilter']>) {
      state.planFilter = action.payload
    },
  },
})

export const { setPlanFilter } = subscriptionSlice.actions
