import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

import type { AthleteSocketPayload, SessionUpdatePayload } from '@/types/socket'
import type { LiveSessionRow } from '@/types/session'

import { mockLiveSessions, mockStations } from '@/utils/mockData'

interface SessionMonitoringState {
  rows: LiveSessionRow[]
  stationsOnline: number
}

const initialState: SessionMonitoringState = {
  rows: mockLiveSessions,
  stationsOnline: mockStations.length,
}

export const sessionSlice = createSlice({
  name: 'session',
  initialState,
  reducers: {
    applySessionSnapshot(state, action: PayloadAction<SessionUpdatePayload>) {
      state.rows = action.payload.sessions
      state.stationsOnline = action.payload.stationsOnline
    },
    applyAthletePatch(state, action: PayloadAction<AthleteSocketPayload>) {
      const idx = state.rows.findIndex((r) => r.athleteId === action.payload.athleteId)
      if (idx === -1) return
      state.rows[idx] = { ...state.rows[idx], ...action.payload.patch }
    },
    resetSessions(state) {
      state.rows = mockLiveSessions
      state.stationsOnline = mockStations.length
    },
  },
})

export const { applySessionSnapshot, applyAthletePatch, resetSessions } = sessionSlice.actions
