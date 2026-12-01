import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

/**
 * Guarda de rota que exige usuário autenticado.
 * Exibe tela de carregamento enquanto a sessão é verificada.
 */
export function RotaPrivada() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-50 p-4">
        <div className="w-full max-w-sm space-y-4 text-center">
          <div className="h-8 w-40 mx-auto bg-zinc-200 rounded-lg animate-pulse" />
          <div className="h-24 w-full bg-zinc-200 rounded-xl animate-pulse" />
          <p className="text-sm text-zinc-600">Verificando sessão...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}
