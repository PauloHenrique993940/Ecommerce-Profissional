import { Navigate, Outlet } from 'react-router-dom'
import { useAppSelector } from '@/store/hooks'

export const ProtectedRoute = ({ adminOnly = false }: { adminOnly?: boolean }) => {
  const { token, user } = useAppSelector((state) => state.auth)

  if (!token) return <Navigate to="/login" replace />
  if (adminOnly && user?.role !== 'admin') return <Navigate to="/" replace />

  return <Outlet />
}
