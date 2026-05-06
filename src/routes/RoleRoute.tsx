import { Navigate, Outlet } from 'react-router-dom'

import type { AdminRole } from '@/constants/routes'
import { canAccess } from '@/hooks/useRoleAccess'
import { useAppSelector } from '@/store/hooks'

export function RoleRoute({ allow }: { allow: AdminRole[] }) {
  const user = useAppSelector((s) => s.auth.user)
  if (!canAccess(user, allow)) return <Navigate to="/" replace />
  return <Outlet />
}
