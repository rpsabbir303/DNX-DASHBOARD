import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

interface GymState {
  country: string | null
  onlyPending: boolean
}

const initialState: GymState = {
  country: null,
  onlyPending: false,
}

export const gymSlice = createSlice({
  name: 'gym',
  initialState,
  reducers: {
    setGymCountry(state, action: PayloadAction<string | null>) {
      state.country = action.payload
    },
    setGymOnlyPending(state, action: PayloadAction<boolean>) {
      state.onlyPending = action.payload
    },
  },
})

export const { setGymCountry, setGymOnlyPending } = gymSlice.actions
