import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

import type { SubscriptionTier } from '@/types/athlete'

interface AthleteListState {
  search: string
  gymFilter: string | null
  tierFilter: SubscriptionTier | null
  page: number
  pageSize: number
}

const initialState: AthleteListState = {
  search: '',
  gymFilter: null,
  tierFilter: null,
  page: 1,
  pageSize: 10,
}

export const athleteSlice = createSlice({
  name: 'athlete',
  initialState,
  reducers: {
    setAthleteFilters(
      state,
      action: PayloadAction<Partial<Pick<AthleteListState, 'search' | 'gymFilter' | 'tierFilter'>>>,
    ) {
      Object.assign(state, action.payload)
      state.page = 1
    },
    setAthletePage(state, action: PayloadAction<number>) {
      state.page = action.payload
    },
    setAthletePagination(state, action: PayloadAction<{ page: number; pageSize: number }>) {
      state.page = action.payload.page
      state.pageSize = action.payload.pageSize
    },
  },
})

export const { setAthleteFilters, setAthletePage, setAthletePagination } = athleteSlice.actions
