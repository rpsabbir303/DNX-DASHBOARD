import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { BaseQueryFn, FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query'

import { authSlice, logout, setCredentials, updateAccessToken } from '@/store/slices/authSlice'

type GlobalStateForApi = { auth: ReturnType<typeof authSlice.reducer> }

import type { AuthTokens, AuthUser } from '@/types/auth'
import type { AthleteDetail, AthleteSummary } from '@/types/athlete'
import type { SubscriptionTier } from '@/types/athlete'
import type { DashboardKpi, DistributionSlice, TimeSeriesPoint } from '@/types/dashboard'
import type { LeaderboardEntry } from '@/types/ranking'
import type { BiometricDevice } from '@/types/device'
import {
  athleteDetail,
  heatmapGrid,
  mockAthletes,
  mockDevices,
  mockKpi,
  mockLeaderboard,
  mockRevenueDistribution,
  buildSeries,
  sessionHistory,
  rankingHistory,
} from '@/utils/mockData'

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms))

const rawBaseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_URL || '/api',
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as GlobalStateForApi).auth.accessToken
    if (token) headers.set('Authorization', `Bearer ${token}`)
    return headers
  },
})

export const baseQueryWithReauth: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (
  args,
  api,
  extraOptions,
) => {
  let result = await rawBaseQuery(args, api, extraOptions)
  if (result.error && result.error.status === 401) {
    const refreshToken = (api.getState() as GlobalStateForApi).auth.refreshToken
    if (!refreshToken) {
      api.dispatch(logout())
      return result
    }
    const refresh = await rawBaseQuery(
      {
        url: '/auth/refresh',
        method: 'POST',
        body: { refreshToken },
      },
      api,
      extraOptions,
    )
    if (refresh.data) {
      const data = refresh.data as { accessToken: string; expiresAt: number }
      api.dispatch(updateAccessToken(data))
      result = await rawBaseQuery(args, api, extraOptions)
    } else {
      api.dispatch(logout())
    }
  }
  return result
}

export const dnxApi = createApi({
  reducerPath: 'dnxApi',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Athlete', 'Dashboard', 'Rankings', 'Devices', 'Subscriptions', 'Sessions'],
  endpoints: (build) => ({
    login: build.mutation<
      { user: AuthUser; tokens: AuthTokens },
      { email: string; password: string }
    >({
      async queryFn(credentials) {
        await delay(450)
        if (credentials.password.length < 4) {
          return { error: { status: 401, data: 'Invalid credentials' } }
        }
        const tokens: AuthTokens = {
          accessToken: `dnx.${btoa(credentials.email)}.${Date.now()}`,
          refreshToken: `dnx.refresh.${btoa(credentials.email)}`,
          expiresAt: Date.now() + 55 * 60 * 1000,
        }
        const user: AuthUser = {
          id: 'op-1',
          email: credentials.email,
          name: 'DNX Control',
          roles: credentials.email.includes('viewer')
            ? ['viewer']
            : credentials.email.includes('operator')
              ? ['operator']
              : ['admin', 'super_admin'],
        }
        return { data: { user, tokens } }
      },
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled
          dispatch(setCredentials(data))
        } catch {
          /* handled by UI */
        }
      },
    }),

    refresh: build.mutation<{ accessToken: string; expiresAt: number }, void>({
      async queryFn(_, api) {
        await delay(220)
        const refreshToken = (api.getState() as GlobalStateForApi).auth.refreshToken
        if (!refreshToken) return { error: { status: 401, data: 'No refresh token' } }
        return {
          data: {
            accessToken: `dnx.rotated.${Date.now()}`,
            expiresAt: Date.now() + 55 * 60 * 1000,
          },
        }
      },
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled
          dispatch(updateAccessToken(data))
        } catch {
          dispatch(logout())
        }
      },
    }),

    requestPasswordReset: build.mutation<{ ok: boolean }, { email: string }>({
      async queryFn(body) {
        await delay(500)
        if (!body.email.includes('@'))
          return { error: { status: 400, data: 'Invalid email' } }
        return { data: { ok: true } }
      },
    }),

    resetPassword: build.mutation<
      { ok: boolean },
      { token: string; password: string; confirm: string }
    >({
      async queryFn(body) {
        await delay(500)
        if (body.password !== body.confirm) {
          return { error: { status: 400, data: 'Passwords must match' } }
        }
        return { data: { ok: true } }
      },
    }),

    getDashboardKpi: build.query<DashboardKpi, void>({
      async queryFn() {
        await delay(280)
        return { data: { ...mockKpi, liveSessions: 40 + Math.floor(Math.random() * 6) } }
      },
      providesTags: ['Dashboard'],
    }),

    getPerformanceSeries: build.query<{ line: TimeSeriesPoint[]; area: TimeSeriesPoint[] }, void>(
      {
        async queryFn() {
          await delay(200)
          return {
            data: {
              line: buildSeries('', 14, 120),
              area: buildSeries('', 14, 86),
            },
          }
        },
        providesTags: ['Dashboard'],
      },
    ),

    getActivityDistribution: build.query<DistributionSlice[], void>({
      async queryFn() {
        await delay(160)
        return { data: mockRevenueDistribution.map((x) => ({ ...x })) }
      },
    }),

    getAthletes: build.query<
      { items: AthleteSummary[]; total: number },
      { search?: string; gym?: string | null; tier?: SubscriptionTier | null; page: number; pageSize: number }
    >({
      async queryFn(filters) {
        await delay(300)
        let list = [...mockAthletes]
        const q = (filters.search || '').toLowerCase()
        if (q)
          list = list.filter((a) => a.displayName.toLowerCase().includes(q) || a.gym.toLowerCase().includes(q))
        if (filters.gym) list = list.filter((a) => a.gym === filters.gym)
        if (filters.tier) list = list.filter((a) => a.subscription === filters.tier)
        const total = list.length
        const start = (filters.page - 1) * filters.pageSize
        return { data: { items: list.slice(start, start + filters.pageSize), total } }
      },
      providesTags: (res) =>
        res
          ? [
              ...res.items.map(({ id }) => ({ type: 'Athlete' as const, id })),
              { type: 'Athlete' as const, id: 'LIST' },
            ]
          : [{ type: 'Athlete', id: 'LIST' }],
    }),

    getAthlete: build.query<AthleteDetail | undefined, string>({
      async queryFn(id) {
        await delay(220)
        return { data: athleteDetail(id) }
      },
      providesTags: (_res, _err, id) => [{ type: 'Athlete', id }],
    }),

    getAthleteSessions: build.query({ queryFn: async (id: string) => ({ data: sessionHistory(id) }) }),

    getAthleteRankings: build.query({
      queryFn: async (id: string) => ({ data: rankingHistory(id) }),
    }),

    getLeaderboard: build.query<
      LeaderboardEntry[],
      { scope: string; search?: string }
    >({
      async queryFn(arg) {
        await delay(260)
        let rows = [...mockLeaderboard].sort((a, b) => a.rank - b.rank)
        if (arg.search) {
          const q = arg.search.toLowerCase()
          rows = rows.filter((r) => r.name.toLowerCase().includes(q) || r.gym.toLowerCase().includes(q))
        }
        return { data: rows }
      },
      providesTags: ['Rankings'],
    }),

    getDevices: build.query<BiometricDevice[], void>({
      async queryFn() {
        await delay(240)
        return {
          data: mockDevices.map((d) => ({
            ...d,
            batteryPct: Math.max(8, d.batteryPct + (Math.random() > 0.5 ? -1 : 1)),
          })),
        }
      },
      providesTags: ['Devices'],
    }),

    getStationHeatmap: build.query<number[][], void>({
      async queryFn() {
        await delay(200)
        return { data: heatmapGrid() }
      },
    }),

    getRevenueAnalytics: build.query<
      { mrr: TimeSeriesPoint[]; churn: TimeSeriesPoint[]; byCountry: DistributionSlice[] },
      void
    >({
      async queryFn() {
        await delay(280)
        return {
          data: {
            mrr: buildSeries('M', 12, 210),
            churn: buildSeries('C', 12, 4.2),
            byCountry: [
              { name: 'US', value: 52 },
              { name: 'EU', value: 28 },
              { name: 'APAC', value: 20 },
            ],
          },
        }
      },
      providesTags: ['Subscriptions'],
    }),

    getSubscriptionBreakdown: build.query<
      { free: number; pro: number; elite: number },
      void
    >({
      async queryFn() {
        await delay(180)
        return { data: { free: 420, pro: 610, elite: 254 } }
      },
    }),
  }),
})

export const {
  useLoginMutation,
  useRefreshMutation,
  useRequestPasswordResetMutation,
  useResetPasswordMutation,
  useGetDashboardKpiQuery,
  useGetPerformanceSeriesQuery,
  useGetActivityDistributionQuery,
  useGetAthletesQuery,
  useGetAthleteQuery,
  useGetAthleteSessionsQuery,
  useGetAthleteRankingsQuery,
  useGetLeaderboardQuery,
  useGetDevicesQuery,
  useGetStationHeatmapQuery,
  useGetRevenueAnalyticsQuery,
  useGetSubscriptionBreakdownQuery,
} = dnxApi
