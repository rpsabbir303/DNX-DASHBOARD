import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

import type { RankingScope } from '@/types/ranking'

interface RankingState {
  scope: RankingScope
  search: string
  gym: string | null
  country: string | null
  division: 'junior' | 'senior' | 'pro' | null
  gender: 'male' | 'female' | 'mixed' | null
}

const initialState: RankingState = {
  scope: 'national',
  search: '',
  gym: null,
  country: null,
  division: null,
  gender: null,
}

export const rankingSlice = createSlice({
  name: 'ranking',
  initialState,
  reducers: {
    setRankingScope(state, action: PayloadAction<RankingScope>) {
      state.scope = action.payload
    },
    setRankingSearch(state, action: PayloadAction<string>) {
      state.search = action.payload
    },
    setRankingGym(state, action: PayloadAction<string | null>) {
      state.gym = action.payload
    },
    setRankingCountry(state, action: PayloadAction<string | null>) {
      state.country = action.payload
    },
    setRankingDivision(state, action: PayloadAction<'junior' | 'senior' | 'pro' | null>) {
      state.division = action.payload
    },
    setRankingGender(state, action: PayloadAction<'male' | 'female' | 'mixed' | null>) {
      state.gender = action.payload
    },
  },
})

export const {
  setRankingScope,
  setRankingSearch,
  setRankingGym,
  setRankingCountry,
  setRankingDivision,
  setRankingGender,
} = rankingSlice.actions
