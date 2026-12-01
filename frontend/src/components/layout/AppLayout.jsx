import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'

/**
 * Layout base para a área autenticada da equipe (Garçom / Cozinha / Admin).
 */
export function AppLayout() {
  const { profile, user, signOut } = useAuth()
  const navigate = useNavigate()

  const isAdmin = profile?.role === 'admin'
  const nomeExibicao = profile?.nome || user?.email || 'Equipe'

  async function handleSair() {
    try {
      await signOut()
      navigate('/login', { replace: true })
    } catch (err) {
      console.error('Erro ao encerrar sessão:', err.message)
    }
  }

  const linkClass = ({ isActive }) =>
    `px-3 py-2 min-h-[44px] inline-flex items-center rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 ${
      isActive
        ? 'bg-amber-600 text-white'
        : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900'
    }`

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col">
      <header className="bg-white border-b border-zinc-200 sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <span className="text-lg font-bold text-zinc-900 tracking-tight">
              Cardápio Digital
            </span>

            <nav aria-label="Navegação da equipe" className="flex items-center gap-2">
              <NavLink to="/pedidos" className={linkClass}>
                Fila de Pedidos
              </NavLink>

              {isAdmin && (
                <NavLink to="/admin/itens" className={linkClass}>
                  Cardápio (Admin)
                </NavLink>
              )}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-zinc-900 leading-tight">
                {nomeExibicao}
              </p>
              <span
                className={`inline-block text-xs font-medium px-2 py-0.5 rounded-full ${
                  isAdmin
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-zinc-100 text-zinc-700'
                }`}
              >
                {isAdmin ? 'Administrador' : 'Equipe'}
              </span>
            </div>

            <button
              type="button"
              onClick={handleSair}
              className="min-h-[44px] px-4 py-2 rounded-lg border border-zinc-300 bg-white text-sm font-medium text-zinc-700 hover:bg-zinc-100 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
            >
              Sair
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6">
        <Outlet />
      </main>
    </div>
  )
}
