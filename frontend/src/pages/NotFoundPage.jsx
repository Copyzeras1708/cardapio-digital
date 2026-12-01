import { Link } from 'react-router-dom'

/**
 * Página 404 amigável para rotas inexistentes.
 */
export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-zinc-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white border border-zinc-200 rounded-2xl p-8 text-center shadow-sm">
        <p className="text-5xl font-bold text-amber-600 mb-2">404</p>
        <h1 className="text-xl font-bold text-zinc-900 mb-2">
          Página não encontrada
        </h1>
        <p className="text-sm text-zinc-600 mb-6">
          O endereço que você acessou não existe ou foi movido.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/mesa/1"
            className="min-h-[44px] px-4 py-2 inline-flex items-center justify-center rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-semibold transition-colors"
          >
            Ver Cardápio (Mesa 1)
          </Link>
          <Link
            to="/login"
            className="min-h-[44px] px-4 py-2 inline-flex items-center justify-center rounded-lg border border-zinc-300 bg-white hover:bg-zinc-100 text-zinc-700 font-medium transition-colors"
          >
            Área da Equipe
          </Link>
        </div>
      </div>
    </div>
  )
}
