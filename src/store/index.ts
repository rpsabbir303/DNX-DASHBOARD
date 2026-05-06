import { configureStore } from '@reduxjs/toolkit'

import { dnxApi } from '@/store/api/dnxApi'
import { athleteSlice } from '@/store/slices/athleteSlice'
import { authSlice } from '@/store/slices/authSlice'
import { dashboardSlice } from '@/store/slices/dashboardSlice'
import { deviceSlice } from '@/store/slices/deviceSlice'
import { gymSlice } from '@/store/slices/gymSlice'
import { notificationSlice } from '@/store/slices/notificationSlice'
import { rankingSlice } from '@/store/slices/rankingSlice'
import { sessionSlice } from '@/store/slices/sessionSlice'
import { settingsSlice } from '@/store/slices/settingsSlice'
import { subscriptionSlice } from '@/store/slices/subscriptionSlice'
import { supportSlice } from '@/store/slices/supportSlice'
import { userSlice } from '@/store/slices/userSlice'

export const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    dashboard: dashboardSlice.reducer,
    athlete: athleteSlice.reducer,
    user: userSlice.reducer,
    gym: gymSlice.reducer,
    subscription: subscriptionSlice.reducer,
    support: supportSlice.reducer,
    settings: settingsSlice.reducer,
    session: sessionSlice.reducer,
    ranking: rankingSlice.reducer,
    device: deviceSlice.reducer,
    notification: notificationSlice.reducer,
    [dnxApi.reducerPath]: dnxApi.reducer,
  },
  middleware: (gDM) => gDM().concat(dnxApi.middleware),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
