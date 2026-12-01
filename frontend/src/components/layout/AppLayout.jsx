import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'

/**
 * Layout base para a área autenticada da equipe (Garçom / Cozinha / Admin).
 */
export function AppLayout() {
  const { profile, user, signOut } = useAuth()
  const navigate = useNavigate()

  const isAdmin = profile?.role === 'admin'
  const nomeExibicao = profile?.nome || user?.email || 'Equipe'
  const inicial = nomeExibicao.charAt(0).toUpperCase()

  async function handleSair() {
    try {
      await signOut()
      navigate('/login', { replace: true })
    } catch (err) {
      console.error('Erro ao encerrar sessão:', err.message)
    }
  }

  const linkClass = ({ isActive }) =>
    `px-3.5 py-2 min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl text-sm font-semibold transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 ${
      isActive
        ? 'bg-amber-600 text-white shadow-xs'
        : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900'
    }`

  return (
    <div className="min-h-screen bg-[#F8F7F4] flex flex-col">
      <header className="bg-white/90 backdrop-blur-md border-b border-zinc-200/80 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-10 w-10 rounded-xl bg-amber-600 text-white flex items-center justify-center shrink-0 shadow-xs">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
                <path d="M7 2v20" />
                <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
              </svg>
            </div>
            <div className="min-w-0">
              <span className="font-display text-lg sm:text-xl font-bold text-zinc-900 tracking-tight block truncate">
                Bistrô da Casa
              </span>
              <span className="text-xs text-zinc-500 hidden sm:block">
                Painel Operacional
              </span>
            </div>

            <nav
              aria-label="Navegação da equipe"
              className="hidden md:flex items-center gap-1.5 ml-4 pl-4 border-l border-zinc-200"
            >
              <NavLink to="/pedidos" className={linkClass}>
                Fila de Pedidos
              </NavLink>

              {isAdmin && (
                <>
                  <NavLink to="/admin/itens" className={linkClass}>
                    Cardápio (Admin)
                  </NavLink>
                  <NavLink to="/admin/mesas" className={linkClass}>
                    Mesas (Admin)
                  </NavLink>
                </>
              )}

              <Link
                to="/mesa/1"
                className="px-3 py-2 min-h-[44px] inline-flex items-center gap-1.5 rounded-xl text-sm font-medium text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 transition-colors"
              >
                Ver Mesa 1 ↗
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="flex items-center gap-2.5 bg-zinc-100/80 border border-zinc-200/70 rounded-full pl-1.5 pr-3 py-1">
              <div
                aria-hidden="true"
                className="h-8 w-8 rounded-full bg-zinc-900 text-white text-xs font-bold flex items-center justify-center shrink-0"
              >
                {inicial}
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-xs font-semibold text-zinc-900 leading-tight max-w-[140px] truncate">
                  {nomeExibicao}
                </p>
                <p className="text-[11px] font-medium text-amber-700 leading-tight">
                  {isAdmin ? 'Administrador' : 'Equipe'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSair}
              className="min-h-[44px] px-3.5 sm:px-4 py-2 rounded-xl border border-zinc-300 bg-white text-sm font-semibold text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
            >
              Sair
            </button>
          </div>
        </div>

        {/* Navegação móvel e tablet compacta */}
        <nav
          aria-label="Navegação móvel da equipe"
          className="md:hidden border-t border-zinc-200/70 px-4 py-2 flex items-center gap-2 overflow-x-auto no-scrollbar"
        >
          <NavLink to="/pedidos" className={linkClass}>
            Fila de Pedidos
          </NavLink>

          {isAdmin && (
            <>
              <NavLink to="/admin/itens" className={linkClass}>
                Cardápio (Admin)
              </NavLink>
              <NavLink to="/admin/mesas" className={linkClass}>
                Mesas (Admin)
              </NavLink>
            </>
          )}

          <Link
            to="/mesa/1"
            className="px-3 py-2 min-h-[44px] inline-flex items-center rounded-xl text-sm font-medium text-zinc-600 hover:bg-zinc-100 whitespace-nowrap"
          >
            Mesa 1 ↗
          </Link>
        </nav>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <Outlet />
      </main>
    </div>
  )
}
