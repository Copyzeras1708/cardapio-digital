import { Link } from 'react-router-dom'

/**
 * Página 404 amigável para rotas inexistentes.
 */
export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#F8F7F4] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-white border border-zinc-200/90 rounded-3xl p-8 text-center shadow-sm">
        <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold mb-3">
          Erro 404
        </span>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-zinc-900 mb-2">
          Mesa não encontrada
        </h1>
        <p className="text-sm text-zinc-600 mb-7 leading-relaxed">
          O endereço que você tentou acessar não existe ou foi movido. Escolha abaixo para onde deseja ir.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/mesa/1"
            className="min-h-[46px] px-5 py-2.5 inline-flex items-center justify-center rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold transition-colors"
          >
            Ver Cardápio (Mesa 1)
          </Link>
          <Link
            to="/login"
            className="min-h-[46px] px-5 py-2.5 inline-flex items-center justify-center rounded-xl border border-zinc-300 bg-white hover:bg-zinc-100 text-zinc-700 text-sm font-semibold transition-colors"
          >
            Área da Equipe
          </Link>
        </div>
      </div>
    </div>
  )
}
