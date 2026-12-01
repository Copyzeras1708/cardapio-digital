import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

/**
 * Guarda de rota exclusiva para usuários com perfil 'admin'.
 * Usuários comuns são redirecionados para /pedidos.
 */
export function RotaAdmin() {
  const { profile, loading } = useAuth()

  if (loading) {
    return (
      <div className="p-6 space-y-4">
        <div className="h-8 w-48 bg-zinc-200 rounded-lg animate-pulse" />
        <div className="h-32 w-full bg-zinc-200 rounded-xl animate-pulse" />
      </div>
    )
  }

  if (profile?.role !== 'admin') {
    return <Navigate to="/pedidos" replace />
  }

  return <Outlet />
}
