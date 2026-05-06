import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

import type { BiometricDevice } from '@/types/device'

import { mockDevices } from '@/utils/mockData'

interface DeviceState {
  items: BiometricDevice[]
}

const initialState: DeviceState = {
  items: mockDevices,
}

export const deviceSlice = createSlice({
  name: 'device',
  initialState,
  reducers: {
    upsertDevices(state, action: PayloadAction<Partial<BiometricDevice> & { id: string }[]>) {
      for (const patch of action.payload) {
        const i = state.items.findIndex((d) => d.id === patch.id)
        if (i === -1) continue
        state.items[i] = { ...state.items[i], ...patch }
      }
    },
  },
})

export const { upsertDevices } = deviceSlice.actions
