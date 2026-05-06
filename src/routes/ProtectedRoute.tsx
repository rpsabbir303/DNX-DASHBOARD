import { Spin } from 'antd'
import { Navigate, Outlet, useLocation } from 'react-router-dom'

import { ROUTES } from '@/constants/routes'
import { useAppSelector } from '@/store/hooks'

export function ProtectedRoute() {
  const location = useLocation()
  const { accessToken, hydrated } = useAppSelector((s) => s.auth)

  if (!hydrated) return <Spin size="large" fullscreen tip="Hydrating biometric console..." />

  if (!accessToken) return <Navigate to={ROUTES.login} state={{ from: location }} replace />

  return <Outlet />
}
