import { Link, useParams } from 'react-router-dom'

/**
 * Página pública do Cardápio do Cliente por mesa (/mesa/:numero).
 * Será implementada completamente na próxima etapa.
 */
export function CardapioClientePage() {
  const { numero } = useParams()

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full bg-white border border-zinc-200 rounded-2xl p-6 text-center shadow-sm">
        <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-semibold mb-3">
          Mesa {numero}
        </span>
        <h1 className="text-xl font-bold text-zinc-900 mb-2">
          Cardápio Digital
        </h1>
        <p className="text-sm text-zinc-600 mb-6">
          Estrutura de rotas configurada. O cardápio interativo e o carrinho serão construídos na próxima etapa.
        </p>
        <Link
          to="/login"
          className="min-h-[44px] px-4 py-2 inline-flex items-center justify-center rounded-lg border border-zinc-300 bg-white hover:bg-zinc-100 text-sm font-medium text-zinc-700 transition-colors"
        >
          Acesso da Equipe
        </Link>
      </div>
    </div>
  )
}
